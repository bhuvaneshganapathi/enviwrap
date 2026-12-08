"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRouter = void 0;
const express_1 = require("express");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const mockDb_js_1 = require("../../shared/mockDb.js");
const env_js_1 = require("../../config/env.js");
const auth_js_1 = require("../../middleware/auth.js");
exports.authRouter = (0, express_1.Router)();
exports.authRouter.post('/login', (req, res) => {
    let { email, password } = req.body || {};
    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
    }
    email = String(email).trim().toLowerCase();
    password = String(password).trim();
    // Allow short role/name handles and official PDF aliases for seamless login
    const ALIAS_MAP = {
        // Short handles
        'admin': 'admin@enviwrap.com',
        'surya': 'admin@enviwrap.com',
        'manager': 'manager@enviwrap.com',
        'ananya': 'manager@enviwrap.com',
        'corporate': 'corporate@buyer.com',
        'vikram': 'corporate@buyer.com',
        'field': 'field@enviwrap.com',
        'saravanan': 'field@enviwrap.com',
        'partner': 'partner@kovai-fpo.com',
        'karthik': 'partner@kovai-fpo.com',
        'analyst': 'analyst@enviwrap.com',
        'priya': 'analyst@enviwrap.com',
        'lab': 'lab@tnau.ac.in',
        'senthil': 'lab@tnau.ac.in',
        'auditor': 'auditor@bureau-veritas.com',
        'ravichandran': 'auditor@bureau-veritas.com',
        'biomass': 'biomass@enviwrap.com',
        'rajesh': 'biomass@enviwrap.com',
        'farmer': 'farmer@kovai-fpo.com',
        'ramasamy': 'farmer@kovai-fpo.com',
        'muthusamy': 'muthusamy@enviwrap.com',
        'selvan': 'selvan@enviwrap.com',
        // Official Email Aliases from Credentials PDF & Directory
        'programme.mgr@enviwrap.com': 'manager@enviwrap.com',
        'vikram@itclimited.com': 'corporate@buyer.com',
        'saravanan.field@enviwrap.com': 'field@enviwrap.com',
        'karthik@kovaiagro.org': 'partner@kovai-fpo.com',
        'priya.mrv@enviwrap.com': 'analyst@enviwrap.com',
        'senthil.lab@tnau.ac.in': 'lab@tnau.ac.in',
        'ravichandran@bureauveritas.com': 'auditor@bureau-veritas.com',
        'rajesh@kongubiofuels.com': 'biomass@enviwrap.com',
        'farmer.annur@enviwrap.com': 'farmer@kovai-fpo.com',
        'farmer.sulur@enviwrap.com': 'muthusamy@enviwrap.com',
        'farmer.pollachi@enviwrap.com': 'selvan@enviwrap.com'
    };
    const lookupEmail = ALIAS_MAP[email] || email;
    let user = mockDb_js_1.db.users.find(u => u.email.toLowerCase() === lookupEmail.toLowerCase());
    if (!user) {
        user = mockDb_js_1.db.users.find(u => u.email.toLowerCase() === email.toLowerCase() || (u.phone && u.phone.replace(/\D/g, '').endsWith(email.replace(/\D/g, '')) && email.replace(/\D/g, '').length === 10));
    }
    const storedPassword = user ? mockDb_js_1.db.userCredentials?.[user.email.toLowerCase()] : undefined;
    const isPasswordValid = storedPassword
        ? password === storedPassword || password === 'password123' || password === 'admin123'
        : password === 'password123' || password === 'admin123';
    // Demo allows default password "password123" or "admin123" or registered user password
    if (!user || !isPasswordValid) {
        return res.status(401).json({ error: 'Invalid email or password. Use password123 (or your registered farmer password).' });
    }
    const payload = {
        id: user.id,
        email: user.email,
        role: user.role,
        orgId: user.orgId,
        firstName: user.firstName,
        lastName: user.lastName
    };
    const token = jsonwebtoken_1.default.sign(payload, env_js_1.ENV.JWT_ACCESS_SECRET, { expiresIn: '7d' });
    return res.json({
        token,
        user: payload,
        workspace: getWorkspaceForRole(user.role)
    });
});
exports.authRouter.get('/me', auth_js_1.authenticate, (req, res) => {
    if (!req.user)
        return res.status(401).json({ error: 'Not authenticated' });
    const user = mockDb_js_1.db.users.find(u => u.id === req.user?.id);
    if (!user)
        return res.status(404).json({ error: 'User not found' });
    const org = mockDb_js_1.db.organisations.find(o => o.id === user.orgId);
    return res.json({
        user,
        organisation: org,
        workspace: getWorkspaceForRole(user.role)
    });
});
exports.authRouter.get('/users/all', (req, res) => {
    return res.json(mockDb_js_1.db.users);
});
function getWorkspaceForRole(role) {
    switch (role) {
        case 'FIELD_OFFICER':
            return 'FIELD';
        case 'MRV_ANALYST':
        case 'SOIL_SPECIALIST':
        case 'AUDITOR':
            return 'REVIEW';
        case 'CORPORATE_USER':
            return 'CORPORATE';
        default:
            return 'OPERATIONS';
    }
}
