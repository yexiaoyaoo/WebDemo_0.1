import { Response } from 'express';
import { ChatMessage } from '../models/ChatMessage';
import { AuthRequest } from '../middleware/auth';

export const getChatHistory = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { room } = req.params;
        const limit = parseInt(req.query.limit as string) || 50;

        const messages = await ChatMessage.find({ room })
            .populate('sender', 'username avatar')
            .sort({ createdAt: -1 })
            .limit(limit);

        res.json(messages.reverse());
    } catch (error: any) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
