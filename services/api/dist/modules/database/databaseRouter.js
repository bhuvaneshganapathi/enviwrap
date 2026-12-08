"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.databaseRouter = void 0;
const express_1 = require("express");
const postgresDb_js_1 = require("../../shared/postgresDb.js");
exports.databaseRouter = (0, express_1.Router)();
// Get Live PostgreSQL Connection Status & Telemetry
exports.databaseRouter.get('/status', async (req, res) => {
    const status = await (0, postgresDb_js_1.checkPostgresStatus)();
    return res.json(status);
});
// Configure / Update PostgreSQL Connection String dynamically
exports.databaseRouter.post('/configure', async (req, res) => {
    const { connectionString } = req.body;
    if (!connectionString) {
        return res.status(400).json({ error: 'Connection string is required.' });
    }
    const updatedStatus = await (0, postgresDb_js_1.configurePostgresConnection)(connectionString);
    if (updatedStatus.isConnected) {
        await (0, postgresDb_js_1.initializePostgresDdl)();
    }
    return res.json(updatedStatus);
});
// Explicit DDL Schema initialization
exports.databaseRouter.post('/init-schema', async (req, res) => {
    const success = await (0, postgresDb_js_1.initializePostgresDdl)();
    return res.json({ success, message: success ? 'PostgreSQL schema initialized successfully' : 'PostgreSQL standby active' });
});
