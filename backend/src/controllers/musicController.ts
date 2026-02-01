import { Response } from 'express';
import { Music } from '../models/Music';
import { AuthRequest } from '../middleware/auth';

export const getAllMusic = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const music = await Music.find()
            .populate('uploader', 'username avatar')
            .sort({ createdAt: -1 });

        res.json(music);
    } catch (error: any) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

export const getMusicById = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const music = await Music.findById(req.params.id)
            .populate('uploader', 'username avatar');

        if (!music) {
            res.status(404).json({ message: 'Music not found' });
            return;
        }

        res.json(music);
    } catch (error: any) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

export const createMusic = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authenticated' });
            return;
        }

        const { title, artist, album, url, cover, duration } = req.body;

        const music = new Music({
            title,
            artist,
            album,
            url,
            cover,
            duration,
            uploader: req.user._id
        });

        await music.save();
        await music.populate('uploader', 'username avatar');

        res.status(201).json(music);
    } catch (error: any) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

export const updateMusic = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const music = await Music.findById(req.params.id);

        if (!music) {
            res.status(404).json({ message: 'Music not found' });
            return;
        }

        // Check ownership or admin
        if (music.uploader.toString() !== req.user?._id.toString() && req.user?.role !== 'admin') {
            res.status(403).json({ message: 'Not authorized' });
            return;
        }

        const { title, artist, album, cover } = req.body;
        if (title) music.title = title;
        if (artist) music.artist = artist;
        if (album) music.album = album;
        if (cover) music.cover = cover;

        await music.save();
        res.json(music);
    } catch (error: any) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

export const deleteMusic = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const music = await Music.findById(req.params.id);

        if (!music) {
            res.status(404).json({ message: 'Music not found' });
            return;
        }

        // Check ownership or admin
        if (music.uploader.toString() !== req.user?._id.toString() && req.user?.role !== 'admin') {
            res.status(403).json({ message: 'Not authorized' });
            return;
        }

        await music.deleteOne();
        res.json({ message: 'Music deleted' });
    } catch (error: any) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

export const likeMusic = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authenticated' });
            return;
        }

        const music = await Music.findById(req.params.id);

        if (!music) {
            res.status(404).json({ message: 'Music not found' });
            return;
        }

        const userId = req.user._id;
        const likeIndex = music.likes.indexOf(userId);

        if (likeIndex > -1) {
            // Unlike
            music.likes.splice(likeIndex, 1);
        } else {
            // Like
            music.likes.push(userId);
        }

        await music.save();
        res.json({ likes: music.likes.length, isLiked: likeIndex === -1 });
    } catch (error: any) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

export const incrementPlays = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const music = await Music.findByIdAndUpdate(
            req.params.id,
            { $inc: { plays: 1 } },
            { new: true }
        );

        if (!music) {
            res.status(404).json({ message: 'Music not found' });
            return;
        }

        res.json({ plays: music.plays });
    } catch (error: any) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
