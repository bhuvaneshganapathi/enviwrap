import { Router, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { db } from '../../shared/mockDb.js';
import { EvidenceFile } from '@enviwrap/shared-types';

export const evidenceRouter = Router();

// Ensure upload directories exist
const uploadDirs = [
  path.resolve(process.cwd(), 'uploads'),
  path.resolve(process.cwd(), '../uploads'),
  path.resolve(process.cwd(), '../../apps/web/public/uploads'),
  path.resolve(process.cwd(), 'apps/web/public/uploads')
];

for (const d of uploadDirs) {
  try {
    if (!fs.existsSync(d)) {
      fs.mkdirSync(d, { recursive: true });
    }
  } catch {}
}

// 1. List all evidence files
evidenceRouter.get('/', (req: Request, res: Response) => {
  res.json(db.evidenceFiles);
});

// 2. Upload photo / document evidence
evidenceRouter.post('/upload', (req: Request, res: Response) => {
  try {
    const {
      fileName,
      mimeType = 'image/jpeg',
      base64Data,
      latitude,
      longitude,
      plotId,
      activityId,
      uploaderId = 'usr-field-officer',
      orgId = 'org-kovai-fpo'
    } = req.body;

    if (!fileName) {
      return res.status(400).json({ error: 'fileName is required' });
    }

    const safeName = `${Date.now()}-${fileName.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    let fileHash = crypto.createHash('sha256').update(safeName).digest('hex');

    // If real base64 file data is sent, decode and store to disk
    if (base64Data) {
      const cleanBase64 = base64Data.replace(/^data:([A-Za-z-+/]+);base64,/, '');
      const buffer = Buffer.from(cleanBase64, 'base64');
      fileHash = crypto.createHash('sha256').update(buffer).digest('hex');

      for (const d of uploadDirs) {
        try {
          fs.writeFileSync(path.join(d, safeName), buffer);
        } catch {}
      }
    }

    const newEvidence: EvidenceFile = {
      id: `ev-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      orgId,
      uploaderId,
      fileName: safeName,
      fileUrl: `/uploads/${safeName}`,
      fileHash,
      mimeType,
      latitude: latitude ? Number(latitude) : 10.8214,
      longitude: longitude ? Number(longitude) : 76.9821,
      capturedAt: new Date().toISOString(),
      createdAt: new Date().toISOString()
    };

    db.evidenceFiles.unshift(newEvidence);

    // If linked to an activity, attach to activity
    if (activityId) {
      const act = db.activities.find(a => a.id === activityId);
      if (act) {
        act.evidenceFiles = act.evidenceFiles || [];
        act.evidenceFiles.push(newEvidence);
      }
    }

    db.logAuditEvent({
      userId: uploaderId,
      userEmail: 'field@enviwrap.com',
      userRole: 'FIELD_OFFICER',
      action: 'EVIDENCE_UPLOADED',
      entityType: 'EVIDENCE_FILE',
      entityId: newEvidence.id,
      organisationId: orgId,
      details: {
        fileName: safeName,
        sha256: fileHash,
        mimeType,
        plotId
      }
    });

    db.persist();

    res.status(201).json(newEvidence);
  } catch (err: any) {
    console.error('Evidence upload error:', err);
    res.status(500).json({ error: 'Failed to process evidence upload' });
  }
});

// 3. Verify evidence document
evidenceRouter.post('/:id/verify', (req: Request, res: Response) => {
  const { id } = req.params;
  const { auditorId = 'usr-auditor', notes } = req.body;

  const file = db.evidenceFiles.find(f => f.id === id);
  if (!file) {
    return res.status(404).json({ error: 'Evidence file not found' });
  }

  db.logAuditEvent({
    userId: auditorId,
    userEmail: 'auditor@bureau-veritas.com',
    userRole: 'AUDITOR',
    action: 'EVIDENCE_VERIFIED',
    entityType: 'EVIDENCE_FILE',
    entityId: id,
    organisationId: file.orgId,
    details: { notes: notes || 'Verified against field inspection standards' }
  });

  res.json({ success: true, message: 'Evidence verified and logged in audit trail', file });
});

// 4. Request correction for evidence
evidenceRouter.post('/:id/request-correction', (req: Request, res: Response) => {
  const { id } = req.params;
  const { auditorId = 'usr-auditor', reason } = req.body;

  const file = db.evidenceFiles.find(f => f.id === id);
  if (!file) {
    return res.status(404).json({ error: 'Evidence file not found' });
  }

  db.logAuditEvent({
    userId: auditorId,
    userEmail: 'auditor@bureau-veritas.com',
    userRole: 'AUDITOR',
    action: 'EVIDENCE_CORRECTION_REQUESTED',
    entityType: 'EVIDENCE_FILE',
    entityId: id,
    organisationId: file.orgId,
    details: { reason: reason || 'Incomplete invoice details or missing GPS timestamp' }
  });

  res.json({ success: true, message: 'Correction request transmitted to field officer', file });
});
