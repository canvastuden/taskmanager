import { Router, Response } from 'express';
import { body, validationResult } from 'express-validator';
import pool from '../../database/connection';
import { authenticate, authorize } from '../../middleware/auth';
import { AuthRequest } from '../../common/types';

const router = Router();

// Get all projects
router.get('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const [projects] = await pool.execute(`
      SELECT p.*, u.name as owner_name,
        (SELECT COUNT(*) FROM tasks WHERE project_id = p.id) as task_count,
        (SELECT COUNT(*) FROM tasks WHERE project_id = p.id AND status = 'done') as completed_tasks
      FROM projects p
      LEFT JOIN users u ON p.owner_id = u.id
      LEFT JOIN project_members pm ON p.id = pm.project_id
      WHERE p.owner_id = ? OR pm.user_id = ?
      GROUP BY p.id
      ORDER BY p.created_at DESC
    `, [req.user?.id, req.user?.id]);
    
    res.json(projects);
  } catch (error) {
    console.error('Get projects error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get project by ID
router.get('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const [projects] = await pool.execute(`
      SELECT p.*, u.name as owner_name
      FROM projects p
      LEFT JOIN users u ON p.owner_id = u.id
      WHERE p.id = ?
    `, [id]);
    
    const project = (projects as any[])[0];
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const [members] = await pool.execute(`
      SELECT u.id, u.name, u.email, u.avatar, pm.role
      FROM project_members pm
      JOIN users u ON pm.user_id = u.id
      WHERE pm.project_id = ?
    `, [id]);

    res.json({ ...project, members });
  } catch (error) {
    console.error('Get project error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create project
router.post('/', authenticate, [
  body('name').trim().notEmpty(),
  body('category').optional().isIn(['web', 'mobile', 'api', 'devops', 'desktop', 'other']),
  body('status').optional().isIn(['planning', 'active', 'on_hold', 'completed']),
], async (req: AuthRequest, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { name, description, category, status, start_date, end_date } = req.body;
    const owner_id = req.user?.id;

    const [result] = await pool.execute(
      `INSERT INTO projects (name, description, category, status, owner_id, start_date, end_date)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [name, description, category || 'other', status || 'planning', owner_id, start_date, end_date]
    );

    const projectId = (result as any).insertId;

    await pool.execute(
      'INSERT INTO project_members (project_id, user_id, role) VALUES (?, ?, ?)',
      [projectId, owner_id, 'lead']
    );

    await pool.execute(
      `INSERT INTO activity_log (action, entity_type, entity_id, user_id, details)
       VALUES ('created', 'project', ?, ?, ?)`,
      [projectId, owner_id, JSON.stringify({ name })]
    );

    const [projects] = await pool.execute('SELECT * FROM projects WHERE id = ?', [projectId]);
    res.status(201).json((projects as any[])[0]);
  } catch (error) {
    console.error('Create project error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update project
router.put('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { name, description, category, status, start_date, end_date } = req.body;

    const [existing] = await pool.execute('SELECT owner_id FROM projects WHERE id = ?', [id]);
    const project = (existing as any[])[0];

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    if (project.owner_id !== req.user?.id && req.user?.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized' });
    }

    await pool.execute(
      `UPDATE projects SET 
        name = COALESCE(?, name),
        description = COALESCE(?, description),
        category = COALESCE(?, category),
        status = COALESCE(?, status),
        start_date = COALESCE(?, start_date),
        end_date = COALESCE(?, end_date)
       WHERE id = ?`,
      [name, description, category, status, start_date, end_date, id]
    );

    const [projects] = await pool.execute('SELECT * FROM projects WHERE id = ?', [id]);
    res.json((projects as any[])[0]);
  } catch (error) {
    console.error('Update project error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete project
router.delete('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const [existing] = await pool.execute('SELECT owner_id FROM projects WHERE id = ?', [id]);
    const project = (existing as any[])[0];

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    if (project.owner_id !== req.user?.id && req.user?.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized' });
    }

    await pool.execute('DELETE FROM projects WHERE id = ?', [id]);
    res.json({ message: 'Project deleted' });
  } catch (error) {
    console.error('Delete project error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Add member to project
router.post('/:id/members', authenticate, [
  body('user_id').isInt(),
  body('role').optional().isIn(['lead', 'member', 'viewer']),
], async (req: AuthRequest, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { id } = req.params;
    const { user_id, role } = req.body;

    await pool.execute(
      'INSERT INTO project_members (project_id, user_id, role) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE role = ?',
      [id, user_id, role || 'member', role || 'member']
    );

    res.json({ message: 'Member added' });
  } catch (error) {
    console.error('Add member error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Remove member from project
router.delete('/:id/members/:userId', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id, userId } = req.params;

    await pool.execute(
      'DELETE FROM project_members WHERE project_id = ? AND user_id = ?',
      [id, userId]
    );

    res.json({ message: 'Member removed' });
  } catch (error) {
    console.error('Remove member error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
