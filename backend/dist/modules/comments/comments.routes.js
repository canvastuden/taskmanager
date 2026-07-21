"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const connection_1 = __importDefault(require("../../database/connection"));
const auth_1 = require("../../middleware/auth");
const router = (0, express_1.Router)();
// Get comments for a task
router.get('/task/:taskId', auth_1.authenticate, async (req, res) => {
    try {
        const { taskId } = req.params;
        const [comments] = await connection_1.default.execute(`
      SELECT c.*, u.name as user_name, u.avatar
      FROM comments c
      LEFT JOIN users u ON c.user_id = u.id
      WHERE c.task_id = ?
      ORDER BY c.created_at DESC
    `, [taskId]);
        res.json(comments);
    }
    catch (error) {
        console.error('Get comments error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});
// Delete comment
router.delete('/:id', auth_1.authenticate, async (req, res) => {
    try {
        const { id } = req.params;
        const [existing] = await connection_1.default.execute('SELECT user_id FROM comments WHERE id = ?', [id]);
        const comment = existing[0];
        if (!comment) {
            return res.status(404).json({ error: 'Comment not found' });
        }
        if (comment.user_id !== req.user?.id && req.user?.role !== 'admin') {
            return res.status(403).json({ error: 'Not authorized' });
        }
        await connection_1.default.execute('DELETE FROM comments WHERE id = ?', [id]);
        res.json({ message: 'Comment deleted' });
    }
    catch (error) {
        console.error('Delete comment error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});
exports.default = router;
//# sourceMappingURL=comments.routes.js.map