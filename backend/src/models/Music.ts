import mongoose, { Document, Schema } from 'mongoose';

export interface IMusic extends Document {
    title: string;
    artist: string;
    album: string;
    url: string;
    cover: string;
    uploader: mongoose.Types.ObjectId;
    duration: number;
    plays: number;
    likes: mongoose.Types.ObjectId[];
    createdAt: Date;
}

const musicSchema = new Schema<IMusic>({
    title: {
        type: String,
        required: true,
        trim: true
    },
    artist: {
        type: String,
        required: true,
        trim: true
    },
    album: {
        type: String,
        default: 'Unknown Album'
    },
    url: {
        type: String,
        required: true
    },
    cover: {
        type: String,
        default: '/uploads/default-music-cover.jpg'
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
    plays: {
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

export const Music = mongoose.model<IMusic>('Music', musicSchema);
