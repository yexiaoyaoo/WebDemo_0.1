import { Response } from 'express';
import { Comment } from '../models/Comment';
import { AuthRequest } from '../middleware/auth';

export const getComments = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { targetType, targetId } = req.query;

        if (!targetType || !targetId) {
            res.status(400).json({ message: 'Target type and ID are required' });
            return;
        }

        const comments = await Comment.find({ targetType, targetId })
            .populate('author', 'username avatar')
            .sort({ createdAt: -1 });

        res.json(comments);
    } catch (error: any) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

export const createComment = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authenticated' });
            return;
        }

        const { content, targetType, targetId } = req.body;

        const comment = new Comment({
            content,
            targetType,
            targetId,
            author: req.user._id
        });

        await comment.save();
        await comment.populate('author', 'username avatar');

        res.status(201).json(comment);
    } catch (error: any) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

export const deleteComment = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const comment = await Comment.findById(req.params.id);

        if (!comment) {
            res.status(404).json({ message: 'Comment not found' });
            return;
        }

        // Check ownership or admin
        if (comment.author.toString() !== req.user?._id.toString() && req.user?.role !== 'admin') {
            res.status(403).json({ message: 'Not authorized' });
            return;
        }

        await comment.deleteOne();
        res.json({ message: 'Comment deleted' });
    } catch (error: any) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
