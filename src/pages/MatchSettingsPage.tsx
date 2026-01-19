import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './MatchSettingsPage.css';

interface Opponent {
  id: number;
  nickname: string;
  tier: number | null;
}

interface Handicap {
  receiver: 'none' | 'me' | 'opponent';
  points: number;
}

type CourtPosition = 'left' | 'right';
type FirstServer = 'me' | 'opponent';

function MatchSettingsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const opponent = location.state?.opponent as Opponent | undefined;
  const initialTotalSets = location.state?.totalSets as number | undefined;
  const initialCourtPosition = location.state?.courtPosition as CourtPosition | undefined;
  const initialFirstServer = location.state?.firstServer as FirstServer | undefined;
  const initialHandicap = location.state?.handicap as Handicap | undefined;

  const [totalSets, setTotalSets] = useState(initialTotalSets || 3);
  const [courtPosition, setCourtPosition] = useState<CourtPosition>(initialCourtPosition || 'left');
  const [firstServer, setFirstServer] = useState<FirstServer>(initialFirstServer || 'me');
  const [myHandicap, setMyHandicap] = useState(
    initialHandicap?.receiver === 'me' ? initialHandicap.points : 0
  );
  const [opponentHandicap, setOpponentHandicap] = useState(
    initialHandicap?.receiver === 'opponent' ? initialHandicap.points : 0
  );

  const handleStartMatch = () => {
    let handicap: Handicap = { receiver: 'none', points: 0 };
    if (myHandicap > 0) {
      handicap = { receiver: 'me', points: myHandicap };
    } else if (opponentHandicap > 0) {
      handicap = { receiver: 'opponent', points: opponentHandicap };
    }
    const settings = {
      opponent,
      totalSets,
      courtPosition,
      firstServer,
      handicap,
    };
    navigate('/scoreboard', { state: { settings } });
  };

  const isFromRematch = initialTotalSets !== undefined;

  const handleBack = () => {
    if (isFromRematch) {
      navigate('/opponent-select');
    } else {
      navigate(-1);
    }
  };

  const handleMyHandicapChange = (delta: number) => {
    const newValue = Math.max(0, Math.min(10, myHandicap + delta));
    setMyHandicap(newValue);
    if (newValue > 0) setOpponentHandicap(0);
  };

  const handleOpponentHandicapChange = (delta: number) => {
    const newValue = Math.max(0, Math.min(10, opponentHandicap + delta));
    setOpponentHandicap(newValue);
    if (newValue > 0) setMyHandicap(0);
  };

  const getTierLabel = (tier: number | null) => {
    if (tier === null) return '미설정';
    return `${tier}부`;
  };

  if (!opponent) {
    return (
      <div className="match-settings-page">
        <p>상대방 정보가 없습니다.</p>
        <button onClick={() => navigate('/opponent-select')}>
          상대방 선택으로 돌아가기
        </button>
      </div>
    );
  }

  return (
    <div className="match-settings-page">
      <header className="page-header">
        <button className="back-button" onClick={handleBack}>
          &larr;
        </button>
        <h1>경기 설정</h1>
      </header>

      <section className="opponent-info">
        <h2>상대방</h2>
        <div className="opponent-card">
          <span className="opponent-nickname">{opponent.nickname}</span>
          <span className="opponent-tier">{getTierLabel(opponent.tier)}</span>
        </div>
      </section>

      <section className="setting-section">
        <h2>세트 수</h2>
        <div className="option-group">
          {[1, 3, 5, 7].map((sets) => (
            <button
              key={sets}
              className={`option-button ${totalSets === sets ? 'selected' : ''}`}
              onClick={() => setTotalSets(sets)}
            >
              {sets}세트
            </button>
          ))}
        </div>
      </section>

      <section className="setting-section">
        <h2>내 코트 위치</h2>
        <div className="option-group">
          <button
            className={`option-button ${courtPosition === 'left' ? 'selected' : ''}`}
            onClick={() => setCourtPosition('left')}
          >
            왼쪽
          </button>
          <button
            className={`option-button ${courtPosition === 'right' ? 'selected' : ''}`}
            onClick={() => setCourtPosition('right')}
          >
            오른쪽
          </button>
        </div>
      </section>

      <section className="setting-section">
        <h2>첫 서브</h2>
        <div className="option-group">
          <button
            className={`option-button ${firstServer === 'me' ? 'selected' : ''}`}
            onClick={() => setFirstServer('me')}
          >
            나
          </button>
          <button
            className={`option-button ${firstServer === 'opponent' ? 'selected' : ''}`}
            onClick={() => setFirstServer('opponent')}
          >
            {opponent.nickname}
          </button>
        </div>
      </section>

      <section className="setting-section">
        <h2>핸디캡</h2>
        <div className="handicap-board">
          <div
            className={`handicap-player left ${myHandicap > 0 ? 'active' : ''}`}
            onClick={() => handleMyHandicapChange(1)}
          >
            <span className="handicap-player-name">나</span>
            <span className="handicap-player-score">{myHandicap}</span>
            <button
              className="handicap-minus-button"
              onClick={(e) => {
                e.stopPropagation();
                handleMyHandicapChange(-1);
              }}
              disabled={myHandicap <= 0}
            >
              -1
            </button>
          </div>
          <div className="handicap-divider" />
          <div
            className={`handicap-player right ${opponentHandicap > 0 ? 'active' : ''}`}
            onClick={() => handleOpponentHandicapChange(1)}
          >
            <span className="handicap-player-name">{opponent.nickname}</span>
            <span className="handicap-player-score">{opponentHandicap}</span>
            <button
              className="handicap-minus-button"
              onClick={(e) => {
                e.stopPropagation();
                handleOpponentHandicapChange(-1);
              }}
              disabled={opponentHandicap <= 0}
            >
              -1
            </button>
          </div>
        </div>
      </section>

      <button className="start-button" onClick={handleStartMatch}>
        경기 시작
      </button>
    </div>
  );
}

export default MatchSettingsPage;
