"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const path_1 = __importDefault(require("path"));
const env_js_1 = require("./config/env.js");
const mockDb_js_1 = require("./shared/mockDb.js");
const authRouter_js_1 = require("./modules/auth/authRouter.js");
const programmeRouter_js_1 = require("./modules/programmes/programmeRouter.js");
const farmerRouter_js_1 = require("./modules/farmers/farmerRouter.js");
const plotRouter_js_1 = require("./modules/plots/plotRouter.js");
const agricultureRouter_js_1 = require("./modules/agriculture/agricultureRouter.js");
const socRouter_js_1 = require("./modules/soc/socRouter.js");
const dairyRouter_js_1 = require("./modules/dairy/dairyRouter.js");
const biomassRouter_js_1 = require("./modules/biomass/biomassRouter.js");
const reviewRouter_js_1 = require("./modules/review/reviewRouter.js");
const reportRouter_js_1 = require("./modules/reports/reportRouter.js");
const evidenceRouter_js_1 = require("./modules/evidence/evidenceRouter.js");
const databaseRouter_js_1 = require("./modules/database/databaseRouter.js");
const geofenceAiRouter_js_1 = require("./modules/verification/geofenceAiRouter.js");
const remoteSensingRouter_js_1 = require("./modules/remoteSensing/remoteSensingRouter.js");
const pattaChittaRouter_js_1 = require("./modules/pattaChitta/pattaChittaRouter.js");
const app = (0, express_1.default)();
exports.app = app;
app.use((0, cors_1.default)());
app.use(express_1.default.json({ limit: '50mb' }));
app.use(express_1.default.urlencoded({ extended: true, limit: '50mb' }));
// Static uploads directory for photos and document reports
const uploadsPath = path_1.default.resolve(process.cwd(), 'uploads');
app.use('/uploads', express_1.default.static(uploadsPath));
// Request logger
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});
// Health check
app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        service: 'enviwrap-api',
        version: '1.0.0',
        database: {
            type: 'Persistent File-Backed Relational Engine',
            path: 'database/enviwrap-enterprise.db.json',
            status: 'CONNECTED',
            organisationsCount: mockDb_js_1.db.organisations.length,
            usersCount: mockDb_js_1.db.users.length,
            farmersCount: mockDb_js_1.db.farmers.length,
            plotsCount: mockDb_js_1.db.plots.length
        }
    });
});
// Modular Routes
app.use('/api/auth', authRouter_js_1.authRouter);
app.use('/api/programmes', programmeRouter_js_1.programmeRouter);
app.use('/api/farmers', farmerRouter_js_1.farmerRouter);
app.use('/api/plots', plotRouter_js_1.plotRouter);
app.use('/api/agriculture', agricultureRouter_js_1.agricultureRouter);
app.use('/api/soil-carbon', socRouter_js_1.socRouter);
app.use('/api/dairy', dairyRouter_js_1.dairyRouter);
app.use('/api/biomass', biomassRouter_js_1.biomassRouter);
app.use('/api/review', reviewRouter_js_1.reviewRouter);
app.use('/api/reports', reportRouter_js_1.reportRouter);
app.use('/api/evidence', evidenceRouter_js_1.evidenceRouter);
app.use('/api/database', databaseRouter_js_1.databaseRouter);
app.use('/api/verification', geofenceAiRouter_js_1.geofenceAiRouter);
app.use('/api/remote-sensing', remoteSensingRouter_js_1.remoteSensingRouter);
app.use('/api/patta-chitta', pattaChittaRouter_js_1.pattaChittaRouter);
// Audit Trail & Platform Settings Endpoints
app.get('/api/audit-events', (req, res) => {
    res.json(mockDb_js_1.db.auditEvents);
});
app.get('/api/users', (req, res) => {
    res.json(mockDb_js_1.db.users);
});
app.post('/api/users', (req, res) => {
    const { email, firstName, lastName, role, orgId = 'org-heritage-foods' } = req.body;
    if (!email || !firstName || !role) {
        return res.status(400).json({ error: 'email, firstName, and role are required' });
    }
    const newUser = {
        id: `usr-${Date.now()}`,
        orgId,
        email,
        firstName,
        lastName: lastName || '',
        role,
        status: 'ACTIVE',
        createdAt: new Date().toISOString()
    };
    mockDb_js_1.db.users.push(newUser);
    mockDb_js_1.db.logAuditEvent({
        userId: 'usr-admin',
        userEmail: 'admin@enviwrap.com',
        userRole: 'SUPER_ADMIN',
        action: 'USER_CREATED',
        entityType: 'USER',
        entityId: newUser.id,
        organisationId: orgId,
        details: { email, role }
    });
    mockDb_js_1.db.persist();
    res.status(201).json(newUser);
});
app.get('/api/organisations', (req, res) => {
    res.json(mockDb_js_1.db.organisations);
});
app.get('/api/permissions', (req, res) => {
    res.json(mockDb_js_1.db.permissions);
});
// Global Error Handler
app.use((err, req, res, next) => {
    console.error('Unhandled Server Error:', err);
    res.status(500).json({ error: 'Internal server error occurred' });
});
if (!process.env.VERCEL && process.env.NODE_ENV?.trim() !== 'test') {
    app.listen(env_js_1.ENV.PORT, () => {
        console.log(`🚀 ENVIWRAP API Service running on http://localhost:${env_js_1.ENV.PORT}`);
    });
}
