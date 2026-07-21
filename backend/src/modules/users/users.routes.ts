import { Router, Response } from 'express';
import pool from '../../database/connection';
import { authenticate, authorize } from '../../middleware/auth';
import { AuthRequest } from '../../common/types';

const router = Router();

// Get all users
router.get('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const [users] = await pool.execute(
      'SELECT id, email, name, role, avatar, created_at FROM users ORDER BY name'
    );
    res.json(users);
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get user by ID
router.get('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const [users] = await pool.execute(
      'SELECT id, email, name, role, avatar, created_at FROM users WHERE id = ?',
      [id]
    );
    const user = (users as any[])[0];

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update user
router.put('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { name, avatar, role } = req.body;

    if (req.user?.role !== 'admin' && req.user?.id !== parseInt(id)) {
      return res.status(403).json({ error: 'Not authorized to update this user' });
    }

    await pool.execute(
      'UPDATE users SET name = COALESCE(?, name), avatar = COALESCE(?, avatar), role = COALESCE(?, role) WHERE id = ?',
      [name, avatar, role, id]
    );

    const [users] = await pool.execute(
      'SELECT id, email, name, role, avatar, created_at FROM users WHERE id = ?',
      [id]
    );

    res.json((users as any[])[0]);
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
