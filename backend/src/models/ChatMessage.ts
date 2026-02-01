import mongoose, { Document, Schema } from 'mongoose';

export interface IChatMessage extends Document {
    content: string;
    sender: mongoose.Types.ObjectId;
    room: string;
    createdAt: Date;
}

const chatMessageSchema = new Schema<IChatMessage>({
    content: {
        type: String,
        required: true,
        trim: true
    },
    sender: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    room: {
        type: String,
        required: true,
        default: 'general'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

export const ChatMessage = mongoose.model<IChatMessage>('ChatMessage', chatMessageSchema);
