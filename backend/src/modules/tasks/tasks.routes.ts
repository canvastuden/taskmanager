import { Router, Response } from 'express';
import { body, validationResult, query } from 'express-validator';
import pool from '../../database/connection';
import { authenticate } from '../../middleware/auth';
import { AuthRequest } from '../../common/types';

const router = Router();

// Get all tasks (with filters)
router.get('/', authenticate, async (req: AuthRequest, res: Response) => {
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
    const params: any[] = [];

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

    const [tasks] = await pool.execute(sql, params);
    res.json(tasks);
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get task by ID
router.get('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    
    const [tasks] = await pool.execute(`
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
    
    const task = (tasks as any[])[0];
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const [comments] = await pool.execute(`
      SELECT c.*, u.name as user_name, u.avatar
      FROM comments c
      LEFT JOIN users u ON c.user_id = u.id
      WHERE c.task_id = ?
      ORDER BY c.created_at DESC
    `, [id]);

    const [attachments] = await pool.execute(
      'SELECT * FROM attachments WHERE task_id = ?',
      [id]
    );

    const [subtasks] = await pool.execute(
      'SELECT * FROM tasks WHERE parent_task_id = ?',
      [id]
    );

    res.json({ ...task, comments, attachments, subtasks });
  } catch (error) {
    console.error('Get task error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create task
router.post('/', authenticate, [
  body('title').trim().notEmpty(),
  body('project_id').isInt(),
  body('status').optional().isIn(['todo', 'in_progress', 'in_review', 'done']),
  body('priority').optional().isIn(['critical', 'high', 'medium', 'low']),
], async (req: AuthRequest, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { title, description, status, priority, project_id, assignee_id, due_date, estimated_hours, parent_task_id } = req.body;
    const reporter_id = req.user?.id;

    const [result] = await pool.execute(
      `INSERT INTO tasks (title, description, status, priority, project_id, assignee_id, reporter_id, due_date, estimated_hours, parent_task_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, description, status || 'todo', priority || 'medium', project_id, assignee_id || null, reporter_id, due_date, estimated_hours, parent_task_id || null]
    );

    const taskId = (result as any).insertId;

    await pool.execute(
      `INSERT INTO activity_log (action, entity_type, entity_id, user_id, details)
       VALUES ('created', 'task', ?, ?, ?)`,
      [taskId, reporter_id, JSON.stringify({ title, project_id })]
    );

    const [tasks] = await pool.execute('SELECT * FROM tasks WHERE id = ?', [taskId]);
    res.status(201).json((tasks as any[])[0]);
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update task
router.put('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { title, description, status, priority, assignee_id, due_date, estimated_hours, actual_hours } = req.body;

    await pool.execute(
      `UPDATE tasks SET 
        title = COALESCE(?, title),
        description = COALESCE(?, description),
        status = COALESCE(?, status),
        priority = COALESCE(?, priority),
        assignee_id = COALESCE(?, assignee_id),
        due_date = COALESCE(?, due_date),
        estimated_hours = COALESCE(?, estimated_hours),
        actual_hours = COALESCE(?, actual_hours)
       WHERE id = ?`,
      [title, description, status, priority, assignee_id, due_date, estimated_hours, actual_hours, id]
    );

    await pool.execute(
      `INSERT INTO activity_log (action, entity_type, entity_id, user_id, details)
       VALUES ('updated', 'task', ?, ?, ?)`,
      [id, req.user?.id, JSON.stringify(req.body)]
    );

    const [tasks] = await pool.execute('SELECT * FROM tasks WHERE id = ?', [id]);
    res.json((tasks as any[])[0]);
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete task
router.delete('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    await pool.execute('DELETE FROM tasks WHERE id = ?', [id]);
    res.json({ message: 'Task deleted' });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Add comment to task
router.post('/:id/comments', authenticate, [
  body('content').trim().notEmpty(),
], async (req: AuthRequest, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { id } = req.params;
    const { content } = req.body;
    const user_id = req.user?.id;

    const [result] = await pool.execute(
      'INSERT INTO comments (content, task_id, user_id) VALUES (?, ?, ?)',
      [content, id, user_id]
    );

    const commentId = (result as any).insertId;
    const [comments] = await pool.execute(`
      SELECT c.*, u.name as user_name, u.avatar
      FROM comments c
      LEFT JOIN users u ON c.user_id = u.id
      WHERE c.id = ?
    `, [commentId]);

    res.status(201).json((comments as any[])[0]);
  } catch (error) {
    console.error('Add comment error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
