import express from 'express';
import * as musicController from '../controllers/musicController';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();

router.get('/', musicController.getAllMusic);
router.get('/:id', musicController.getMusicById);
router.post('/', authMiddleware, musicController.createMusic);
router.put('/:id', authMiddleware, musicController.updateMusic);
router.delete('/:id', authMiddleware, musicController.deleteMusic);
router.post('/:id/like', authMiddleware, musicController.likeMusic);
router.post('/:id/play', musicController.incrementPlays);

export default router;
