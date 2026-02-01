import express from 'express';
import * as commentController from '../controllers/commentController';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();

router.get('/', commentController.getComments);
router.post('/', authMiddleware, commentController.createComment);
router.delete('/:id', authMiddleware, commentController.deleteComment);

export default router;
