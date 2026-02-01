import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add token to requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Auth API
export const authAPI = {
    register: (data: { username: string; email: string; password: string }) =>
        api.post('/auth/register', data),

    login: (data: { email: string; password: string }) =>
        api.post('/auth/login', data),

    getMe: () => api.get('/auth/me')
};

// Video API
export const videoAPI = {
    getAll: () => api.get('/videos'),
    getById: (id: string) => api.get(`/videos/${id}`),
    create: (data: any) => api.post('/videos', data),
    update: (id: string, data: any) => api.put(`/videos/${id}`, data),
    delete: (id: string) => api.delete(`/videos/${id}`),
    like: (id: string) => api.post(`/videos/${id}/like`),
    view: (id: string) => api.post(`/videos/${id}/view`)
};

// Music API
export const musicAPI = {
    getAll: () => api.get('/music'),
    getById: (id: string) => api.get(`/music/${id}`),
    create: (data: any) => api.post('/music', data),
    update: (id: string, data: any) => api.put(`/music/${id}`, data),
    delete: (id: string) => api.delete(`/music/${id}`),
    like: (id: string) => api.post(`/music/${id}/like`),
    play: (id: string) => api.post(`/music/${id}/play`)
};

// Comment API
export const commentAPI = {
    get: (targetType: string, targetId: string) =>
        api.get(`/comments?targetType=${targetType}&targetId=${targetId}`),
    create: (data: any) => api.post('/comments', data),
    delete: (id: string) => api.delete(`/comments/${id}`)
};

// User API
export const userAPI = {
    getAll: () => api.get('/users'),
    getById: (id: string) => api.get(`/users/${id}`),
    update: (id: string, data: any) => api.put(`/users/${id}`, data),
    delete: (id: string) => api.delete(`/users/${id}`)
};

// Chat API
export const chatAPI = {
    getHistory: (room: string) => api.get(`/chat/history/${room}`)
};
