import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LoginPage from './pages/LoginPage';
import VideoPage from './pages/VideoPage';
import MusicPage from './pages/MusicPage';
import ChatPage from './pages/ChatPage';
import './index.css';

type Page = 'videos' | 'music' | 'chat';

const AppContent = () => {
  const { user, logout } = useAuth();
  const [currentPage, setCurrentPage] = useState<Page>('videos');

  if (!user) {
    return <LoginPage />;
  }

  return (
    <>
      <nav className="navbar">
        <div className="navbar-content">
          <div className="navbar-brand">🎬 媒体平台</div>

          <div className="navbar-links">
            <button
              onClick={() => setCurrentPage('videos')}
              className={`navbar-link ${currentPage === 'videos' ? 'active' : ''}`}
            >
              📺 视频
            </button>
            <button
              onClick={() => setCurrentPage('music')}
              className={`navbar-link ${currentPage === 'music' ? 'active' : ''}`}
            >
              🎵 音乐
            </button>
            <button
              onClick={() => setCurrentPage('chat')}
              className={`navbar-link ${currentPage === 'chat' ? 'active' : ''}`}
            >
              💬 聊天
            </button>
          </div>

          <div className="flex gap-2" style={{ alignItems: 'center' }}>
            <img
              src={user.avatar}
              alt={user.username}
              style={{ width: '32px', height: '32px', borderRadius: '50%' }}
            />
            <span style={{ fontWeight: '500' }}>{user.username}</span>
            {user.role === 'admin' && (
              <span style={{
                background: 'var(--warning)',
                color: 'white',
                padding: '2px 8px',
                borderRadius: '4px',
                fontSize: '12px',
                fontWeight: 'bold'
              }}>
                管理员
              </span>
            )}
            <button onClick={logout} className="btn btn-outline" style={{ padding: '6px 16px' }}>
              退出
            </button>
          </div>
        </div>
      </nav>

      {currentPage === 'videos' && <VideoPage />}
      {currentPage === 'music' && <MusicPage />}
      {currentPage === 'chat' && <ChatPage />}
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
