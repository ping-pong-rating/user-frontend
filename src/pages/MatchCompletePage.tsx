import { useNavigate, useLocation } from 'react-router-dom';
import './MatchCompletePage.css';

interface SetRecord {
  setNumber: number;
  myScore: number;
  opponentScore: number;
  winner: 'me' | 'opponent';
}

interface MatchResult {
  myName: string;
  opponentName: string;
  mySets: number;
  opponentSets: number;
  setRecords: SetRecord[];
  totalSets: number;
  matchWinner: 'me' | 'opponent';
}

interface Opponent {
  id: number;
  nickname: string;
  tier: number | null;
}

interface Handicap {
  receiver: 'none' | 'me' | 'opponent';
  points: number;
}

interface MatchSettings {
  opponent: Opponent;
  totalSets: number;
  courtPosition: 'left' | 'right';
  firstServer: 'me' | 'opponent';
  handicap: Handicap;
}

function MatchCompletePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const result = location.state?.result as MatchResult | undefined;
  const settings = location.state?.settings as MatchSettings | undefined;

  if (!result) {
    return (
      <div className="match-complete-page">
        <p>경기 결과가 없습니다.</p>
        <button onClick={() => navigate('/')}>홈으로 돌아가기</button>
      </div>
    );
  }

  const winnerName = result.matchWinner === 'me' ? result.myName : result.opponentName;
  const isVictory = result.matchWinner === 'me';

  const allSets = Array.from({ length: result.totalSets }, (_, i) => {
    const setNumber = i + 1;
    const record = result.setRecords.find((r) => r.setNumber === setNumber);
    return { setNumber, record };
  });

  const handleShare = () => {
    // TODO: 결과 공유 기능 구현
    alert('결과 공유 기능은 준비 중입니다.');
  };

  const handleRematch = () => {
    if (settings) {
      navigate('/match-settings', {
        state: {
          opponent: settings.opponent,
          totalSets: settings.totalSets,
          courtPosition: settings.courtPosition,
          firstServer: settings.firstServer,
          handicap: settings.handicap,
        },
      });
    } else {
      navigate('/opponent-select');
    }
  };

  const handleHome = () => {
    navigate('/');
  };

  return (
    <div className="match-complete-page">
      <h1 className="complete-title">경기 완료!</h1>

      <div className={`winner-box ${isVictory ? 'victory' : 'defeat'}`}>
        <p className="winner-name">{winnerName} 승리!</p>
        <p className="final-score">
          {result.mySets} : {result.opponentSets}
        </p>
      </div>

      <div className="divider" />

      <div className="set-results">
        <h2 className="section-title">세트별 결과:</h2>
        <div className="set-list">
          {allSets.map(({ setNumber, record }) => (
            <div key={setNumber} className="set-row">
              <span className="set-label">{setNumber}세트:</span>
              <span className="set-score">
                {record ? `${record.myScore}-${record.opponentScore}` : '-'}
              </span>
              <span className={`set-result ${record ? (record.winner === 'me' ? 'win' : 'lose') : ''}`}>
                {record ? (record.winner === 'me' ? '✓' : '✗') : '-'}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="action-buttons">
        <button className="action-button share-button" onClick={handleShare}>
          결과 공유
        </button>
        <button className="action-button rematch-button" onClick={handleRematch}>
          다시 하기
        </button>
        <button className="action-button home-button" onClick={handleHome}>
          홈으로
        </button>
      </div>
    </div>
  );
}

export default MatchCompletePage;
