import { useNavigate } from 'react-router-dom';
import './OpponentSelectPage.css';

function OpponentSelectPage() {
  const navigate = useNavigate();

  const handleQRScan = () => {
    // TODO: QR 스캔 기능 구현
    alert('QR 스캔 기능은 준비 중입니다.');
  };

  const handleSearch = () => {
    navigate('/search');
  };

  const handleGuestAdd = () => {
    // TODO: 비회원 추가 페이지로 이동
    alert('비회원 추가 기능은 준비 중입니다.');
  };

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className="opponent-select-page">
      <header className="page-header">
        <button className="back-button" onClick={handleBack}>
          &larr;
        </button>
        <h1>상대방 선택</h1>
      </header>

      <div className="opponent-options">
        <button className="option-button qr-button" onClick={handleQRScan}>
          <span className="option-icon">📷</span>
          <span className="option-text">QR 스캔</span>
          <span className="option-desc">상대방의 QR 코드를 스캔하세요</span>
        </button>

        <button className="option-button search-button" onClick={handleSearch}>
          <span className="option-icon">🔍</span>
          <span className="option-text">닉네임 검색</span>
          <span className="option-desc">닉네임으로 상대방을 찾으세요</span>
        </button>

        <button className="option-button guest-button" onClick={handleGuestAdd}>
          <span className="option-icon">👤</span>
          <span className="option-text">비회원 추가</span>
          <span className="option-desc">회원이 아닌 상대방과 경기</span>
        </button>
      </div>
    </div>
  );
}

export default OpponentSelectPage;
