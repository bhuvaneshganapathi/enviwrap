import { Router } from 'express';
import {
  checkPostgresStatus,
  configurePostgresConnection,
  initializePostgresDdl
} from '../../shared/postgresDb.js';

export const databaseRouter = Router();

// Get Live PostgreSQL Connection Status & Telemetry
databaseRouter.get('/status', async (req, res) => {
  const status = await checkPostgresStatus();
  return res.json(status);
});

// Configure / Update PostgreSQL Connection String dynamically
databaseRouter.post('/configure', async (req, res) => {
  const { connectionString } = req.body;
  if (!connectionString) {
    return res.status(400).json({ error: 'Connection string is required.' });
  }

  const updatedStatus = await configurePostgresConnection(connectionString);
  if (updatedStatus.isConnected) {
    await initializePostgresDdl();
  }

  return res.json(updatedStatus);
});

// Explicit DDL Schema initialization
databaseRouter.post('/init-schema', async (req, res) => {
  const success = await initializePostgresDdl();
  return res.json({ success, message: success ? 'PostgreSQL schema initialized successfully' : 'PostgreSQL standby active' });
});
