import { useState, useEffect } from 'react';
import { videoAPI } from '../services/api';
import { Video } from '../types';

const VideoPage = () => {
    const [videos, setVideos] = useState<Video[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

    useEffect(() => {
        loadVideos();
    }, []);

    const loadVideos = async () => {
        try {
            const response = await videoAPI.getAll();
            setVideos(response.data);
        } catch (error) {
            console.error('加载视频失败:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleVideoClick = async (video: Video) => {
        setSelectedVideo(video);
        try {
            await videoAPI.view(video._id);
        } catch (error) {
            console.error('记录播放失败:', error);
        }
    };

    const handleLike = async (videoId: string) => {
        try {
            await videoAPI.like(videoId);
            loadVideos();
        } catch (error) {
            console.error('点赞失败:', error);
        }
    };

    if (loading) {
        return (
            <div className="page">
                <div className="container">
                    <div className="loading">
                        <div className="spinner"></div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="page">
            <div className="container">
                <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '24px' }}>
                    📺 视频中心
                </h1>

                {selectedVideo && (
                    <div className="mb-4">
                        <div className="video-player">
                            <video controls autoPlay>
                                <source src={selectedVideo.url} type="video/mp4" />
                            </video>
                        </div>
                        <div className="card mt-3" style={{ padding: '20px' }}>
                            <h2 style={{ fontSize: '24px', marginBottom: '12px' }}>{selectedVideo.title}</h2>
                            <div className="flex-between mb-2">
                                <div className="flex gap-2" style={{ alignItems: 'center' }}>
                                    <img src={selectedVideo.uploader.avatar} alt="" style={{ width: '40px', height: '40px', borderRadius: '50%' }} />
                                    <span style={{ fontWeight: '500' }}>{selectedVideo.uploader.username}</span>
                                </div>
                                <button onClick={() => handleLike(selectedVideo._id)} className="btn btn-primary">
                                    👍 {selectedVideo.likes.length}
                                </button>
                            </div>
                            <p style={{ color: 'var(--text-secondary)' }}>{selectedVideo.description}</p>
                            <div className="card-meta mt-2">
                                <span>▶️ {selectedVideo.views} 次播放</span>
                                <span>📅 {new Date(selectedVideo.createdAt).toLocaleDateString()}</span>
                            </div>
                        </div>
                    </div>
                )}

                <h2 className="mt-4 mb-3" style={{ fontSize: '20px', fontWeight: '600' }}>
                    {selectedVideo ? '更多视频' : '所有视频'}
                </h2>
                <div className="grid">
                    {videos.map((video) => (
                        <div key={video._id} className="card" onClick={() => handleVideoClick(video)} style={{ cursor: 'pointer' }}>
                            <img src={video.thumbnail} alt={video.title} className="card-image" />
                            <div className="card-content">
                                <h3 className="card-title">{video.title}</h3>
                                <div className="flex gap-2 mt-2" style={{ alignItems: 'center' }}>
                                    <img src={video.uploader.avatar} alt="" style={{ width: '24px', height: '24px', borderRadius: '50%' }} />
                                    <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{video.uploader.username}</span>
                                </div>
                                <div className="card-meta mt-2">
                                    <span>▶️ {video.views}</span>
                                    <span>👍 {video.likes.length}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default VideoPage;
