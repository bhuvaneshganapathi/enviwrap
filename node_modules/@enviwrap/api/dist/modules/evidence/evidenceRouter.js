"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.evidenceRouter = void 0;
const express_1 = require("express");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const crypto_1 = __importDefault(require("crypto"));
const mockDb_js_1 = require("../../shared/mockDb.js");
exports.evidenceRouter = (0, express_1.Router)();
// Ensure upload directories exist
const uploadDirs = [
    path_1.default.resolve(process.cwd(), 'uploads'),
    path_1.default.resolve(process.cwd(), '../uploads'),
    path_1.default.resolve(process.cwd(), '../../apps/web/public/uploads'),
    path_1.default.resolve(process.cwd(), 'apps/web/public/uploads')
];
for (const d of uploadDirs) {
    try {
        if (!fs_1.default.existsSync(d)) {
            fs_1.default.mkdirSync(d, { recursive: true });
        }
    }
    catch { }
}
// 1. List all evidence files
exports.evidenceRouter.get('/', (req, res) => {
    res.json(mockDb_js_1.db.evidenceFiles);
});
// 2. Upload photo / document evidence
exports.evidenceRouter.post('/upload', (req, res) => {
    try {
        const { fileName, mimeType = 'image/jpeg', base64Data, latitude, longitude, plotId, activityId, uploaderId = 'usr-field-officer', orgId = 'org-kovai-fpo' } = req.body;
        if (!fileName) {
            return res.status(400).json({ error: 'fileName is required' });
        }
        const safeName = `${Date.now()}-${fileName.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
        let fileHash = crypto_1.default.createHash('sha256').update(safeName).digest('hex');
        // If real base64 file data is sent, decode and store to disk
        if (base64Data) {
            const cleanBase64 = base64Data.replace(/^data:([A-Za-z-+/]+);base64,/, '');
            const buffer = Buffer.from(cleanBase64, 'base64');
            fileHash = crypto_1.default.createHash('sha256').update(buffer).digest('hex');
            for (const d of uploadDirs) {
                try {
                    fs_1.default.writeFileSync(path_1.default.join(d, safeName), buffer);
                }
                catch { }
            }
        }
        const newEvidence = {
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
        mockDb_js_1.db.evidenceFiles.unshift(newEvidence);
        // If linked to an activity, attach to activity
        if (activityId) {
            const act = mockDb_js_1.db.activities.find(a => a.id === activityId);
            if (act) {
                act.evidenceFiles = act.evidenceFiles || [];
                act.evidenceFiles.push(newEvidence);
            }
        }
        mockDb_js_1.db.logAuditEvent({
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
        mockDb_js_1.db.persist();
        res.status(201).json(newEvidence);
    }
    catch (err) {
        console.error('Evidence upload error:', err);
        res.status(500).json({ error: 'Failed to process evidence upload' });
    }
});
// 3. Verify evidence document
exports.evidenceRouter.post('/:id/verify', (req, res) => {
    const { id } = req.params;
    const { auditorId = 'usr-auditor', notes } = req.body;
    const file = mockDb_js_1.db.evidenceFiles.find(f => f.id === id);
    if (!file) {
        return res.status(404).json({ error: 'Evidence file not found' });
    }
    mockDb_js_1.db.logAuditEvent({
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
exports.evidenceRouter.post('/:id/request-correction', (req, res) => {
    const { id } = req.params;
    const { auditorId = 'usr-auditor', reason } = req.body;
    const file = mockDb_js_1.db.evidenceFiles.find(f => f.id === id);
    if (!file) {
        return res.status(404).json({ error: 'Evidence file not found' });
    }
    mockDb_js_1.db.logAuditEvent({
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
