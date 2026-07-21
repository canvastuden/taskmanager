"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const connection_1 = __importDefault(require("../../database/connection"));
const auth_1 = require("../../middleware/auth");
const router = (0, express_1.Router)();
// Get all users
router.get('/', auth_1.authenticate, async (req, res) => {
    try {
        const [users] = await connection_1.default.execute('SELECT id, email, name, role, avatar, created_at FROM users ORDER BY name');
        res.json(users);
    }
    catch (error) {
        console.error('Get users error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});
// Get user by ID
router.get('/:id', auth_1.authenticate, async (req, res) => {
    try {
        const { id } = req.params;
        const [users] = await connection_1.default.execute('SELECT id, email, name, role, avatar, created_at FROM users WHERE id = ?', [id]);
        const user = users[0];
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(user);
    }
    catch (error) {
        console.error('Get user error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});
// Update user
router.put('/:id', auth_1.authenticate, async (req, res) => {
    try {
        const { id } = req.params;
        const { name, avatar, role } = req.body;
        if (req.user?.role !== 'admin' && req.user?.id !== parseInt(id)) {
            return res.status(403).json({ error: 'Not authorized to update this user' });
        }
        await connection_1.default.execute('UPDATE users SET name = COALESCE(?, name), avatar = COALESCE(?, avatar), role = COALESCE(?, role) WHERE id = ?', [name, avatar, role, id]);
        const [users] = await connection_1.default.execute('SELECT id, email, name, role, avatar, created_at FROM users WHERE id = ?', [id]);
        res.json(users[0]);
    }
    catch (error) {
        console.error('Update user error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});
exports.default = router;
//# sourceMappingURL=users.routes.js.map