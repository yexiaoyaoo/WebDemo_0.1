import mongoose, { Document, Schema } from 'mongoose';

export interface IComment extends Document {
    content: string;
    author: mongoose.Types.ObjectId;
    targetType: 'video' | 'music';
    targetId: mongoose.Types.ObjectId;
    createdAt: Date;
}

const commentSchema = new Schema<IComment>({
    content: {
        type: String,
        required: true,
        trim: true
    },
    author: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    targetType: {
        type: String,
        enum: ['video', 'music'],
        required: true
    },
    targetId: {
        type: Schema.Types.ObjectId,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

export const Comment = mongoose.model<IComment>('Comment', commentSchema);
