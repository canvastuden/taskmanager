import { Router, Response } from 'express';
import pool from '../../database/connection';
import { authenticate } from '../../middleware/auth';
import { AuthRequest } from '../../common/types';

const router = Router();

// Get comments for a task
router.get('/task/:taskId', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { taskId } = req.params;
    const [comments] = await pool.execute(`
      SELECT c.*, u.name as user_name, u.avatar
      FROM comments c
      LEFT JOIN users u ON c.user_id = u.id
      WHERE c.task_id = ?
      ORDER BY c.created_at DESC
    `, [taskId]);
    
    res.json(comments);
  } catch (error) {
    console.error('Get comments error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete comment
router.delete('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    
    const [existing] = await pool.execute('SELECT user_id FROM comments WHERE id = ?', [id]);
    const comment = (existing as any[])[0];
    
    if (!comment) {
      return res.status(404).json({ error: 'Comment not found' });
    }
    
    if (comment.user_id !== req.user?.id && req.user?.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized' });
    }

    await pool.execute('DELETE FROM comments WHERE id = ?', [id]);
    res.json({ message: 'Comment deleted' });
  } catch (error) {
    console.error('Delete comment error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
