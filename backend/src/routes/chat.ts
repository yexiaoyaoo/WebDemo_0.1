import express from 'express';
import * as chatController from '../controllers/chatController';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();

router.get('/history/:room', authMiddleware, chatController.getChatHistory);

export default router;
