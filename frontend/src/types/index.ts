export interface User {
    id: string;
    username: string;
    email: string;
    role: 'admin' | 'user';
    avatar: string;
    bio: string;
}

export interface Video {
    _id: string;
    title: string;
    description: string;
    url: string;
    thumbnail: string;
    uploader: {
        _id: string;
        username: string;
        avatar: string;
    };
    duration: number;
    views: number;
    likes: string[];
    createdAt: string;
}

export interface Music {
    _id: string;
    title: string;
    artist: string;
    album: string;
    url: string;
    cover: string;
    uploader: {
        _id: string;
        username: string;
        avatar: string;
    };
    duration: number;
    plays: number;
    likes: string[];
    createdAt: string;
}

export interface Comment {
    _id: string;
    content: string;
    author: {
        _id: string;
        username: string;
        avatar: string;
    };
    targetType: 'video' | 'music';
    targetId: string;
    createdAt: string;
}

export interface ChatMessage {
    _id: string;
    content: string;
    sender: {
        _id: string;
        username: string;
        avatar: string;
    };
    room: string;
    createdAt: string;
}

export interface AuthResponse {
    token: string;
    user: User;
}
