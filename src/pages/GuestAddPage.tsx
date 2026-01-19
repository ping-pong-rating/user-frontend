import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './GuestAddPage.css';

function GuestAddPage() {
  const navigate = useNavigate();
  const [nickname, setNickname] = useState('');
  const [tier, setTier] = useState<number | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nickname.trim()) return;

    const opponent = {
      id: null,
      nickname: nickname.trim(),
      tier,
      isGuest: true,
    };

    navigate('/match-settings', { state: { opponent } });
  };

  const handleBack = () => {
    navigate('/opponent-select');
  };

  return (
    <div className="guest-add-page">
      <header className="page-header">
        <button className="back-button" onClick={handleBack}>
          &larr;
        </button>
        <h1>비회원 추가</h1>
      </header>

      <p className="page-description">
        앱이 없는 친구와도 경기를 기록할 수 있어요!
      </p>

      <form className="guest-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="nickname">닉네임</label>
          <input
            type="text"
            id="nickname"
            placeholder="상대방 닉네임을 입력하세요"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            className="form-input"
            autoFocus
          />
        </div>

        <div className="form-group">
          <label>부수 (선택사항)</label>
          <div className="custom-dropdown" ref={dropdownRef}>
            <button
              type="button"
              className="dropdown-toggle"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <span>{tier === null ? '미설정' : `${tier}부`}</span>
              <span className={`dropdown-arrow ${isDropdownOpen ? 'open' : ''}`}>▼</span>
            </button>
            {isDropdownOpen && (
              <ul className="dropdown-menu">
                <li
                  className={tier === null ? 'selected' : ''}
                  onClick={() => { setTier(null); setIsDropdownOpen(false); }}
                >
                  미설정
                </li>
                {[...Array(9)].map((_, i) => {
                  const tierValue = i + 1;
                  return (
                    <li
                      key={tierValue}
                      className={tier === tierValue ? 'selected' : ''}
                      onClick={() => { setTier(tierValue); setIsDropdownOpen(false); }}
                    >
                      {tierValue}부
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </form>

      <div className="notice-box">
        <p>
          비회원으로 추가된 상대는 경기 기록만 저장되며, 상대방은 이 기록을 볼 수 없습니다.
        </p>
      </div>

      <button
        type="button"
        className="submit-button"
        disabled={!nickname.trim()}
        onClick={handleSubmit}
      >
        확인
      </button>
    </div>
  );
}

export default GuestAddPage;
