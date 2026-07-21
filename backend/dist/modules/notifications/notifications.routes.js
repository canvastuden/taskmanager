"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const connection_1 = __importDefault(require("../../database/connection"));
const auth_1 = require("../../middleware/auth");
const router = (0, express_1.Router)();
// Get notifications for current user
router.get('/', auth_1.authenticate, async (req, res) => {
    try {
        const [notifications] = await connection_1.default.execute('SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 50', [req.user?.id]);
        res.json(notifications);
    }
    catch (error) {
        console.error('Get notifications error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});
// Get unread count
router.get('/unread-count', auth_1.authenticate, async (req, res) => {
    try {
        const [result] = await connection_1.default.execute('SELECT COUNT(*) as count FROM notifications WHERE user_id = ? AND is_read = FALSE', [req.user?.id]);
        res.json({ count: result[0].count });
    }
    catch (error) {
        console.error('Get unread count error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});
// Mark notification as read
router.put('/:id/read', auth_1.authenticate, async (req, res) => {
    try {
        const { id } = req.params;
        await connection_1.default.execute('UPDATE notifications SET is_read = TRUE WHERE id = ? AND user_id = ?', [id, req.user?.id]);
        res.json({ message: 'Marked as read' });
    }
    catch (error) {
        console.error('Mark read error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});
// Mark all as read
router.put('/mark-all-read', auth_1.authenticate, async (req, res) => {
    try {
        await connection_1.default.execute('UPDATE notifications SET is_read = TRUE WHERE user_id = ?', [req.user?.id]);
        res.json({ message: 'All marked as read' });
    }
    catch (error) {
        console.error('Mark all read error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});
exports.default = router;
//# sourceMappingURL=notifications.routes.js.map