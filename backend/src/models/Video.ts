import mongoose, { Document, Schema } from 'mongoose';

export interface IVideo extends Document {
    title: string;
    description: string;
    url: string;
    thumbnail: string;
    uploader: mongoose.Types.ObjectId;
    duration: number;
    views: number;
    likes: mongoose.Types.ObjectId[];
    createdAt: Date;
}

const videoSchema = new Schema<IVideo>({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        default: ''
    },
    url: {
        type: String,
        required: true
    },
    thumbnail: {
        type: String,
        default: '/uploads/default-video-thumbnail.jpg'
    },
    uploader: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    duration: {
        type: Number,
        default: 0
    },
    views: {
        type: Number,
        default: 0
    },
    likes: [{
        type: Schema.Types.ObjectId,
        ref: 'User'
    }],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

export const Video = mongoose.model<IVideo>('Video', videoSchema);
