import { useState, useEffect, useRef } from 'react';
import { musicAPI } from '../services/api';
import { Music } from '../types';

const MusicPage = () => {
    const [musicList, setMusicList] = useState<Music[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentMusic, setCurrentMusic] = useState<Music | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement>(null);

    useEffect(() => {
        loadMusic();
    }, []);

    const loadMusic = async () => {
        try {
            const response = await musicAPI.getAll();
            setMusicList(response.data);
        } catch (error) {
            console.error('加载音乐失败:', error);
        } finally {
            setLoading(false);
        }
    };

    const handlePlayMusic = async (music: Music) => {
        if (currentMusic?._id === music._id) {
            togglePlayPause();
        } else {
            setCurrentMusic(music);
            setIsPlaying(true);
            try {
                await musicAPI.play(music._id);
            } catch (error) {
                console.error('记录播放失败:', error);
            }
        }
    };

    const togglePlayPause = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const handleLike = async (musicId: string) => {
        try {
            await musicAPI.like(musicId);
            loadMusic();
        } catch (error) {
            console.error('点赞失败:', error);
        }
    };

    useEffect(() => {
        if (currentMusic && audioRef.current) {
            audioRef.current.play();
        }
    }, [currentMusic]);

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
        <div className="page" style={{ paddingBottom: currentMusic ? '120px' : '40px' }}>
            <div className="container">
                <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '24px' }}>
                    🎵 音乐中心
                </h1>

                <div className="grid">
                    {musicList.map((music) => (
                        <div key={music._id} className="card">
                            <img src={music.cover} alt={music.title} className="card-image" style={{ aspectRatio: '1' }} />
                            <div className="card-content">
                                <h3 className="card-title">{music.title}</h3>
                                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                                    {music.artist}
                                </p>
                                <div className="flex-between">
                                    <div className="card-meta">
                                        <span>▶️ {music.plays}</span>
                                        <span>👍 {music.likes.length}</span>
                                    </div>
                                    <div className="flex gap-1">
                                        <button
                                            onClick={() => handlePlayMusic(music)}
                                            className="btn btn-primary"
                                            style={{ padding: '6px 12px', fontSize: '12px' }}
                                        >
                                            {currentMusic?._id === music._id && isPlaying ? '⏸️' : '▶️'}
                                        </button>
                                        <button
                                            onClick={() => handleLike(music._id)}
                                            className="btn btn-outline"
                                            style={{ padding: '6px 12px', fontSize: '12px' }}
                                        >
                                            👍
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {currentMusic && (
                <div className="music-player">
                    <img src={currentMusic.cover} alt={currentMusic.title} className="music-player-image" />
                    <div className="music-player-info">
                        <div className="music-player-title">{currentMusic.title}</div>
                        <div className="music-player-artist">{currentMusic.artist}</div>
                    </div>
                    <div className="music-player-controls">
                        <button onClick={togglePlayPause} className="music-player-btn">
                            {isPlaying ? '⏸️' : '▶️'}
                        </button>
                    </div>
                    <audio
                        ref={audioRef}
                        src={currentMusic.url}
                        onEnded={() => setIsPlaying(false)}
                        onPlay={() => setIsPlaying(true)}
                        onPause={() => setIsPlaying(false)}
                    />
                </div>
            )}
        </div>
    );
};

export default MusicPage;
