import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { matchesApi } from '../api';
import './HomePage.css';

function HomePage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleStartMatch = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const match = await matchesApi.create({
        totalSets: 3,
        pointsPerSet: 11,
      });
      console.log('Match created:', match);
      alert(`경기가 생성되었습니다! (ID: ${match.id})`);
    } catch (err) {
      console.error('Failed to create match:', err);
      setError('경기 생성에 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    navigate('/login');
  };

  return (
    <div className="home">
      <button className="logout-button" onClick={handleLogout}>
        로그아웃
      </button>
      <h1>탁구 스코어보드</h1>
      <button
        className="start-button"
        onClick={handleStartMatch}
        disabled={isLoading}
      >
        {isLoading ? '생성 중...' : '경기 시작'}
      </button>
      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default HomePage;
