import { useNavigate } from 'react-router-dom';
import './HomePage.css';

function HomePage() {
  const navigate = useNavigate();

  const handleStartMatch = () => {
    navigate('/opponent-select');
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
      <button className="start-button" onClick={handleStartMatch}>
        경기 시작
      </button>
    </div>
  );
}

export default HomePage;
