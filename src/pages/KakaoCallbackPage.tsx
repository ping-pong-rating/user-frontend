import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { authApi } from '../api';
import './KakaoCallbackPage.css';

function KakaoCallbackPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const code = searchParams.get('code');
    const kakaoError = searchParams.get('error');

    if (kakaoError) {
      setError('카카오 로그인이 취소되었습니다.');
      setTimeout(() => navigate('/login', { replace: true }), 2000);
      return;
    }

    if (!code) {
      setError('인증 코드를 받지 못했습니다.');
      setTimeout(() => navigate('/login', { replace: true }), 2000);
      return;
    }

    const loginWithKakao = async () => {
      try {
        const response = await authApi.kakaoLogin(code);
        localStorage.setItem('accessToken', response.accessToken);
        localStorage.setItem('refreshToken', response.refreshToken);
        navigate('/', { replace: true });
      } catch {
        setError('카카오 로그인에 실패했습니다.');
        setTimeout(() => navigate('/login', { replace: true }), 2000);
      }
    };

    loginWithKakao();
  }, [searchParams, navigate]);

  if (error) {
    return (
      <div className="kakao-callback-page">
        <p className="callback-error">{error}</p>
        <p className="callback-redirect">로그인 페이지로 이동합니다...</p>
      </div>
    );
  }

  return (
    <div className="kakao-callback-page">
      <div className="callback-loading">
        <div className="spinner" />
        <p>카카오 로그인 중...</p>
      </div>
    </div>
  );
}

export default KakaoCallbackPage;
