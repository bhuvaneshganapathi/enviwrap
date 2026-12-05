import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { app } = require('../services/api/dist/server.js');

export default app;
