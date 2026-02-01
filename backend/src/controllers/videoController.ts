import { Response } from 'express';
import { Video } from '../models/Video';
import { AuthRequest } from '../middleware/auth';

export const getAllVideos = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const videos = await Video.find()
            .populate('uploader', 'username avatar')
            .sort({ createdAt: -1 });

        res.json(videos);
    } catch (error: any) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

export const getVideoById = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const video = await Video.findById(req.params.id)
            .populate('uploader', 'username avatar');

        if (!video) {
            res.status(404).json({ message: 'Video not found' });
            return;
        }

        res.json(video);
    } catch (error: any) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

export const createVideo = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authenticated' });
            return;
        }

        const { title, description, url, thumbnail, duration } = req.body;

        const video = new Video({
            title,
            description,
            url,
            thumbnail,
            duration,
            uploader: req.user._id
        });

        await video.save();
        await video.populate('uploader', 'username avatar');

        res.status(201).json(video);
    } catch (error: any) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

export const updateVideo = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const video = await Video.findById(req.params.id);

        if (!video) {
            res.status(404).json({ message: 'Video not found' });
            return;
        }

        // Check ownership or admin
        if (video.uploader.toString() !== req.user?._id.toString() && req.user?.role !== 'admin') {
            res.status(403).json({ message: 'Not authorized' });
            return;
        }

        const { title, description, thumbnail } = req.body;
        if (title) video.title = title;
        if (description) video.description = description;
        if (thumbnail) video.thumbnail = thumbnail;

        await video.save();
        res.json(video);
    } catch (error: any) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

export const deleteVideo = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const video = await Video.findById(req.params.id);

        if (!video) {
            res.status(404).json({ message: 'Video not found' });
            return;
        }

        // Check ownership or admin
        if (video.uploader.toString() !== req.user?._id.toString() && req.user?.role !== 'admin') {
            res.status(403).json({ message: 'Not authorized' });
            return;
        }

        await video.deleteOne();
        res.json({ message: 'Video deleted' });
    } catch (error: any) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

export const likeVideo = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authenticated' });
            return;
        }

        const video = await Video.findById(req.params.id);

        if (!video) {
            res.status(404).json({ message: 'Video not found' });
            return;
        }

        const userId = req.user._id;
        const likeIndex = video.likes.indexOf(userId);

        if (likeIndex > -1) {
            // Unlike
            video.likes.splice(likeIndex, 1);
        } else {
            // Like
            video.likes.push(userId);
        }

        await video.save();
        res.json({ likes: video.likes.length, isLiked: likeIndex === -1 });
    } catch (error: any) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

export const incrementViews = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const video = await Video.findByIdAndUpdate(
            req.params.id,
            { $inc: { views: 1 } },
            { new: true }
        );

        if (!video) {
            res.status(404).json({ message: 'Video not found' });
            return;
        }

        res.json({ views: video.views });
    } catch (error: any) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
