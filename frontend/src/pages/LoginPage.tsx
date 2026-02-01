import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import '../index.css';

const LoginPage = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState('');
    const [error, setError] = useState('');
    const { login, register } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        try {
            if (isLogin) {
                await login(email, password);
            } else {
                await register(username, email, password);
            }
        } catch (err: any) {
            setError(err.response?.data?.message || '操作失败，请重试');
        }
    };

    return (
        <div className="page flex-center" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
            <div className="form">
                <h1 className="text-center mb-4" style={{ fontSize: '32px', fontWeight: 'bold' }}>
                    🎬 媒体平台
                </h1>
                <p className="text-center mb-4" style={{ color: 'var(--text-secondary)' }}>
                    {isLogin ? '登录你的账号' : '创建新账号'}
                </p>

                <form onSubmit={handleSubmit}>
                    {!isLogin && (
                        <div className="form-group">
                            <label className="form-label">用户名</label>
                            <input
                                type="text"
                                className="form-input"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>
                    )}

                    <div className="form-group">
                        <label className="form-label">邮箱</label>
                        <input
                            type="email"
                            className="form-input"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">密码</label>
                        <input
                            type="password"
                            className="form-input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            minLength={6}
                        />
                    </div>

                    {error && <p className="form-error mb-2">{error}</p>}

                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                        {isLogin ? '登录' : '注册'}
                    </button>
                </form>

                <p className="text-center mt-3" style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                    {isLogin ? '还没有账号？' : '已有账号？'}
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--primary)',
                            cursor: 'pointer',
                            marginLeft: '5px',
                            textDecoration: 'underline'
                        }}
                    >
                        {isLogin ? '注册' : '登录'}
                    </button>
                </p>

                <div className="mt-4" style={{ padding: '16px', background: 'var(--bg-hover)', borderRadius: '8px', fontSize: '13px' }}>
                    <p style={{ marginBottom: '8px', fontWeight: 'bold' }}>测试账号：</p>
                    <p>管理员: admin@mediademo.com / Admin@123</p>
                    <p>用户: user1@mediademo.com / User@123</p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
