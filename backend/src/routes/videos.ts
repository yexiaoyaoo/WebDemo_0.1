import express from 'express';
import * as videoController from '../controllers/videoController';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();

router.get('/', videoController.getAllVideos);
router.get('/:id', videoController.getVideoById);
router.post('/', authMiddleware, videoController.createVideo);
router.put('/:id', authMiddleware, videoController.updateVideo);
router.delete('/:id', authMiddleware, videoController.deleteVideo);
router.post('/:id/like', authMiddleware, videoController.likeVideo);
router.post('/:id/view', videoController.incrementViews);

export default router;
