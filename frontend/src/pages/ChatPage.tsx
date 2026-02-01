import { useState, useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuth } from '../contexts/AuthContext';
import { chatAPI } from '../services/api';
import { ChatMessage } from '../types';

const ChatPage = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const [socket, setSocket] = useState<Socket | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const { user } = useAuth();
    const room = 'general';

    useEffect(() => {
        // Load chat history
        const loadHistory = async () => {
            try {
                const response = await chatAPI.getHistory(room);
                setMessages(response.data);
            } catch (error) {
                console.error('加载聊天记录失败:', error);
            }
        };
        loadHistory();

        // Connect to socket
        const newSocket = io('http://localhost:5000');
        setSocket(newSocket);

        newSocket.emit('join', { userId: user?.id, room });

        newSocket.on('receive-message', (message: ChatMessage) => {
            setMessages((prev) => [...prev, message]);
        });

        newSocket.on('user-joined', (data: any) => {
            console.log('用户加入:', data.username);
        });

        newSocket.on('user-left', (data: any) => {
            console.log('用户离开:', data.username);
        });

        return () => {
            newSocket.emit('leave-room', room);
            newSocket.disconnect();
        };
    }, [user, room]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (newMessage.trim() && socket && user) {
            socket.emit('send-message', {
                userId: user.id,
                room,
                content: newMessage.trim()
            });
            setNewMessage('');
        }
    };

    return (
        <div className="page">
            <div className="container">
                <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '24px' }}>
                    💬 聊天室
                </h1>

                <div className="chat-container">
                    <div className="chat-messages">
                        {messages.map((message) => (
                            <div key={message._id} className="chat-message">
                                <img
                                    src={message.sender.avatar}
                                    alt={message.sender.username}
                                    className="chat-message-avatar"
                                />
                                <div className="chat-message-content">
                                    <div className="chat-message-header">
                                        <span className="chat-message-username">{message.sender.username}</span>
                                        <span className="chat-message-time">
                                            {new Date(message.createdAt).toLocaleTimeString()}
                                        </span>
                                    </div>
                                    <div className="chat-message-text">{message.content}</div>
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    <form onSubmit={handleSendMessage} className="chat-input-container">
                        <input
                            type="text"
                            className="chat-input"
                            placeholder="输入消息..."
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                        />
                        <button type="submit" className="btn btn-primary">
                            发送
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ChatPage;
