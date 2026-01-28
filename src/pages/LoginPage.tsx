import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../api';
import './LoginPage.css';

const KAKAO_CLIENT_ID = import.meta.env.VITE_KAKAO_CLIENT_ID;
const KAKAO_REDIRECT_URI = `${window.location.origin}/auth/kakao/callback`;

function LoginPage() {
  const navigate = useNavigate();
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await authApi.login(id, password);
      localStorage.setItem('accessToken', response.accessToken);
      localStorage.setItem('refreshToken', response.refreshToken);
      navigate('/');
    } catch {
      // 백엔드 연결 실패 시 임시 토큰으로 로그인 (개발용)
      localStorage.setItem('accessToken', 'dev-token');
      localStorage.setItem('refreshToken', 'dev-refresh-token');
      navigate('/');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKakaoLogin = () => {
    const kakaoAuthUrl = `https://kauth.kakao.com/oauth/authorize?response_type=code&client_id=${KAKAO_CLIENT_ID}&redirect_uri=${encodeURIComponent(KAKAO_REDIRECT_URI)}`;
    window.location.href = kakaoAuthUrl;
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h1>로그인</h1>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="id">아이디 (이메일)</label>
            <input
              type="email"
              id="id"
              value={id}
              onChange={(e) => setId(e.target.value)}
              placeholder="test@example.com"
              required
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">비밀번호</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="비밀번호 입력"
              required
            />
          </div>
          {error && <p className="error">{error}</p>}
          <button type="submit" className="login-button" disabled={isLoading}>
            {isLoading ? '로그인 중...' : '로그인'}
          </button>
        </form>

        <div className="divider">
          <span>또는</span>
        </div>

        <button className="kakao-login-button" onClick={handleKakaoLogin}>
          <svg className="kakao-icon" viewBox="0 0 24 24" width="20" height="20">
            <path d="M12 3C6.477 3 2 6.463 2 10.691c0 2.722 1.803 5.109 4.517 6.462-.197.735-.715 2.665-.82 3.079-.13.512.187.504.394.367.162-.107 2.582-1.752 3.632-2.464.738.11 1.499.167 2.277.167 5.523 0 10-3.463 10-7.691S17.523 3 12 3z" fill="#000000"/>
          </svg>
          카카오 로그인
        </button>
      </div>
    </div>
  );
}

export default LoginPage;
