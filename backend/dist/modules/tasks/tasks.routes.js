"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const express_validator_1 = require("express-validator");
const connection_1 = __importDefault(require("../../database/connection"));
const auth_1 = require("../../middleware/auth");
const router = (0, express_1.Router)();
// Get all tasks (with filters)
router.get('/', auth_1.authenticate, async (req, res) => {
    try {
        const { projectId, status, priority, assignee, search } = req.query;
        let sql = `
      SELECT t.*, 
        u.name as assignee_name, 
        r.name as reporter_name,
        p.name as project_name
      FROM tasks t
      LEFT JOIN users u ON t.assignee_id = u.id
      LEFT JOIN users r ON t.reporter_id = r.id
      LEFT JOIN projects p ON t.project_id = p.id
      WHERE 1=1
    `;
        const params = [];
        if (projectId) {
            sql += ' AND t.project_id = ?';
            params.push(projectId);
        }
        if (status) {
            sql += ' AND t.status = ?';
            params.push(status);
        }
        if (priority) {
            sql += ' AND t.priority = ?';
            params.push(priority);
        }
        if (assignee) {
            sql += ' AND t.assignee_id = ?';
            params.push(assignee);
        }
        if (search) {
            sql += ' AND (t.title LIKE ? OR t.description LIKE ?)';
            params.push(`%${search}%`, `%${search}%`);
        }
        sql += ' ORDER BY t.created_at DESC';
        const [tasks] = await connection_1.default.execute(sql, params);
        res.json(tasks);
    }
    catch (error) {
        console.error('Get tasks error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});
// Get task by ID
router.get('/:id', auth_1.authenticate, async (req, res) => {
    try {
        const { id } = req.params;
        const [tasks] = await connection_1.default.execute(`
      SELECT t.*, 
        u.name as assignee_name, 
        r.name as reporter_name,
        p.name as project_name
      FROM tasks t
      LEFT JOIN users u ON t.assignee_id = u.id
      LEFT JOIN users r ON t.reporter_id = r.id
      LEFT JOIN projects p ON t.project_id = p.id
      WHERE t.id = ?
    `, [id]);
        const task = tasks[0];
        if (!task) {
            return res.status(404).json({ error: 'Task not found' });
        }
        const [comments] = await connection_1.default.execute(`
      SELECT c.*, u.name as user_name, u.avatar
      FROM comments c
      LEFT JOIN users u ON c.user_id = u.id
      WHERE c.task_id = ?
      ORDER BY c.created_at DESC
    `, [id]);
        const [attachments] = await connection_1.default.execute('SELECT * FROM attachments WHERE task_id = ?', [id]);
        const [subtasks] = await connection_1.default.execute('SELECT * FROM tasks WHERE parent_task_id = ?', [id]);
        res.json({ ...task, comments, attachments, subtasks });
    }
    catch (error) {
        console.error('Get task error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});
// Create task
router.post('/', auth_1.authenticate, [
    (0, express_validator_1.body)('title').trim().notEmpty(),
    (0, express_validator_1.body)('project_id').isInt(),
    (0, express_validator_1.body)('status').optional().isIn(['todo', 'in_progress', 'in_review', 'done']),
    (0, express_validator_1.body)('priority').optional().isIn(['critical', 'high', 'medium', 'low']),
], async (req, res) => {
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    try {
        const { title, description, status, priority, project_id, assignee_id, due_date, estimated_hours, parent_task_id } = req.body;
        const reporter_id = req.user?.id;
        const [result] = await connection_1.default.execute(`INSERT INTO tasks (title, description, status, priority, project_id, assignee_id, reporter_id, due_date, estimated_hours, parent_task_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [title, description, status || 'todo', priority || 'medium', project_id, assignee_id || null, reporter_id, due_date, estimated_hours, parent_task_id || null]);
        const taskId = result.insertId;
        await connection_1.default.execute(`INSERT INTO activity_log (action, entity_type, entity_id, user_id, details)
       VALUES ('created', 'task', ?, ?, ?)`, [taskId, reporter_id, JSON.stringify({ title, project_id })]);
        const [tasks] = await connection_1.default.execute('SELECT * FROM tasks WHERE id = ?', [taskId]);
        res.status(201).json(tasks[0]);
    }
    catch (error) {
        console.error('Create task error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});
// Update task
router.put('/:id', auth_1.authenticate, async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, status, priority, assignee_id, due_date, estimated_hours, actual_hours } = req.body;
        await connection_1.default.execute(`UPDATE tasks SET 
        title = COALESCE(?, title),
        description = COALESCE(?, description),
        status = COALESCE(?, status),
        priority = COALESCE(?, priority),
        assignee_id = COALESCE(?, assignee_id),
        due_date = COALESCE(?, due_date),
        estimated_hours = COALESCE(?, estimated_hours),
        actual_hours = COALESCE(?, actual_hours)
       WHERE id = ?`, [title, description, status, priority, assignee_id, due_date, estimated_hours, actual_hours, id]);
        await connection_1.default.execute(`INSERT INTO activity_log (action, entity_type, entity_id, user_id, details)
       VALUES ('updated', 'task', ?, ?, ?)`, [id, req.user?.id, JSON.stringify(req.body)]);
        const [tasks] = await connection_1.default.execute('SELECT * FROM tasks WHERE id = ?', [id]);
        res.json(tasks[0]);
    }
    catch (error) {
        console.error('Update task error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});
// Delete task
router.delete('/:id', auth_1.authenticate, async (req, res) => {
    try {
        const { id } = req.params;
        await connection_1.default.execute('DELETE FROM tasks WHERE id = ?', [id]);
        res.json({ message: 'Task deleted' });
    }
    catch (error) {
        console.error('Delete task error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});
// Add comment to task
router.post('/:id/comments', auth_1.authenticate, [
    (0, express_validator_1.body)('content').trim().notEmpty(),
], async (req, res) => {
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    try {
        const { id } = req.params;
        const { content } = req.body;
        const user_id = req.user?.id;
        const [result] = await connection_1.default.execute('INSERT INTO comments (content, task_id, user_id) VALUES (?, ?, ?)', [content, id, user_id]);
        const commentId = result.insertId;
        const [comments] = await connection_1.default.execute(`
      SELECT c.*, u.name as user_name, u.avatar
      FROM comments c
      LEFT JOIN users u ON c.user_id = u.id
      WHERE c.id = ?
    `, [commentId]);
        res.status(201).json(comments[0]);
    }
    catch (error) {
        console.error('Add comment error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});
exports.default = router;
//# sourceMappingURL=tasks.routes.js.map