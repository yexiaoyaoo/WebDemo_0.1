import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { connectDB } from './config/database';
import { ChatMessage } from './models/ChatMessage';
import { User } from './models/User';

// Import routes
import authRoutes from './routes/auth';
import videoRoutes from './routes/videos';
import musicRoutes from './routes/music';
import commentRoutes from './routes/comments';
import userRoutes from './routes/users';
import chatRoutes from './routes/chat';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST']
    }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/videos', videoRoutes);
app.use('/api/music', musicRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/users', userRoutes);
app.use('/api/chat', chatRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Server is running' });
});

// Socket.io for real-time chat
const onlineUsers = new Map<string, { userId: string; username: string; avatar: string }>();

io.on('connection', (socket) => {
    console.log('🔌 User connected:', socket.id);

    // User joins
    socket.on('join', async (data: { userId: string; room: string }) => {
        try {
            const user = await User.findById(data.userId);
            if (!user) return;

            socket.join(data.room);
            onlineUsers.set(socket.id, {
                userId: user._id.toString(),
                username: user.username,
                avatar: user.avatar
            });

            // Notify room
            io.to(data.room).emit('user-joined', {
                username: user.username,
                avatar: user.avatar,
                onlineUsers: Array.from(onlineUsers.values())
            });

            console.log(`✅ ${user.username} joined room: ${data.room}`);
        } catch (error) {
            console.error('Error joining room:', error);
        }
    });

    // Send message
    socket.on('send-message', async (data: { userId: string; room: string; content: string }) => {
        try {
            const user = await User.findById(data.userId);
            if (!user) return;

            // Save message to database
            const message = new ChatMessage({
                content: data.content,
                sender: user._id,
                room: data.room
            });
            await message.save();

            // Broadcast message
            const messageData = {
                _id: message._id,
                content: message.content,
                sender: {
                    _id: user._id,
                    username: user.username,
                    avatar: user.avatar
                },
                room: message.room,
                createdAt: message.createdAt
            };

            io.to(data.room).emit('receive-message', messageData);
        } catch (error) {
            console.error('Error sending message:', error);
        }
    });

    // Leave room
    socket.on('leave-room', (room: string) => {
        socket.leave(room);
        const userInfo = onlineUsers.get(socket.id);
        if (userInfo) {
            io.to(room).emit('user-left', {
                username: userInfo.username,
                onlineUsers: Array.from(onlineUsers.values())
            });
        }
    });

    // Disconnect
    socket.on('disconnect', () => {
        const userInfo = onlineUsers.get(socket.id);
        onlineUsers.delete(socket.id);

        if (userInfo) {
            io.emit('user-left', {
                username: userInfo.username,
                onlineUsers: Array.from(onlineUsers.values())
            });
        }

        console.log('🔌 User disconnected:', socket.id);
    });
});

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();
        httpServer.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`);
            console.log(`📡 API: http://localhost:${PORT}/api`);
            console.log(`💬 WebSocket ready for chat`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();
