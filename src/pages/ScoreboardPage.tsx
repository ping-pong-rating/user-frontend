import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './ScoreboardPage.css';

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

interface SetRecord {
  setNumber: number;
  myScore: number;
  opponentScore: number;
  winner: 'me' | 'opponent';
}

function ScoreboardPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const settings = location.state?.settings as MatchSettings | undefined;

  const getInitialScore = (player: 'me' | 'opponent') => {
    if (!settings?.handicap || settings.handicap.receiver === 'none') return 0;
    return settings.handicap.receiver === player ? settings.handicap.points : 0;
  };

  const [myScore, setMyScore] = useState(getInitialScore('me'));
  const [opponentScore, setOpponentScore] = useState(getInitialScore('opponent'));
  const [mySets, setMySets] = useState(0);
  const [opponentSets, setOpponentSets] = useState(0);
  const [currentSet, setCurrentSet] = useState(1);
  const [isLeftSide, setIsLeftSide] = useState(settings?.courtPosition === 'left');
  const [setRecords, setSetRecords] = useState<SetRecord[]>([]);
  const [currentServer, setCurrentServer] = useState<'me' | 'opponent'>(
    settings?.firstServer || 'me'
  );
  const [confirmedSetWinner, setConfirmedSetWinner] = useState<'me' | 'opponent' | null>(null);

  const totalSets = settings?.totalSets || 3;
  const pointsToWin = 11;
  const setsToWin = Math.ceil(totalSets / 2);

  const calculateServer = (newMyScore: number, newOpponentScore: number): 'me' | 'opponent' => {
    const totalPoints = newMyScore + newOpponentScore;
    const isDeuce = newMyScore >= 10 && newOpponentScore >= 10;

    const initialHandicapPoints = getInitialScore('me') + getInitialScore('opponent');
    const actualPoints = totalPoints - initialHandicapPoints;
    const initialServer = settings?.firstServer || 'me';

    if (isDeuce) {
      const deucePoints = (newMyScore - 10) + (newOpponentScore - 10);
      const preDeuceChanges = Math.floor((20 - initialHandicapPoints) / 2);
      const totalChanges = preDeuceChanges + deucePoints;
      return totalChanges % 2 === 0 ? initialServer : (initialServer === 'me' ? 'opponent' : 'me');
    } else {
      const serverChanges = Math.floor(actualPoints / 2);
      return serverChanges % 2 === 0 ? initialServer : (initialServer === 'me' ? 'opponent' : 'me');
    }
  };

  const updateServer = (newMyScore: number, newOpponentScore: number) => {
    const newServer = calculateServer(newMyScore, newOpponentScore);
    if (newServer !== currentServer) {
      setCurrentServer(newServer);
    }
  };

  const handleScoreChange = (player: 'me' | 'opponent', delta: number) => {
    // 세트 완료 시 점수 증가 불가 (감소는 허용)
    if (isSetComplete && delta > 0) return;

    let newMyScore = myScore;
    let newOpponentScore = opponentScore;

    if (player === 'me') {
      newMyScore = Math.max(getInitialScore('me'), myScore + delta);
      setMyScore(newMyScore);
    } else {
      newOpponentScore = Math.max(getInitialScore('opponent'), opponentScore + delta);
      setOpponentScore(newOpponentScore);
    }

    updateServer(newMyScore, newOpponentScore);
  };

  const checkSetWin = () => {
    const minScore = Math.min(myScore, opponentScore);
    const maxScore = Math.max(myScore, opponentScore);

    if (maxScore >= pointsToWin && maxScore - minScore >= 2) {
      return myScore > opponentScore ? 'me' : 'opponent';
    }
    return null;
  };

  const setWinner = checkSetWin();
  const isSetComplete = setWinner !== null;
  const isDeuce = myScore >= 10 && opponentScore >= 10;

  // 세트 완료 시 첫 번째 승자를 기록, 미완료 시 초기화
  useEffect(() => {
    if (isSetComplete && confirmedSetWinner === null) {
      setConfirmedSetWinner(setWinner);
    } else if (!isSetComplete && confirmedSetWinner !== null) {
      setConfirmedSetWinner(null);
    }
  }, [isSetComplete, setWinner, confirmedSetWinner]);

  // 버튼 활성화: 세트 완료 + 승자가 처음 승자와 동일
  const canProceed = isSetComplete && (confirmedSetWinner === null || confirmedSetWinner === setWinner);

  // 이번 세트 승자가 경기를 이기는지 확인
  const isMatchEnd = canProceed && (
    (setWinner === 'me' && mySets + 1 >= setsToWin) ||
    (setWinner === 'opponent' && opponentSets + 1 >= setsToWin)
  );

  const handleNextSet = () => {
    const winner = checkSetWin();
    if (!winner) return;

    // 마지막 세트일 경우 확인 다이얼로그
    if (isMatchEnd) {
      if (!confirm('경기를 종료하시겠습니까?')) return;
    }

    const record: SetRecord = {
      setNumber: currentSet,
      myScore,
      opponentScore,
      winner,
    };
    const updatedRecords = [...setRecords, record];

    if (winner === 'me') {
      const newMySets = mySets + 1;
      if (newMySets >= setsToWin) {
        navigate('/match-complete', {
          state: {
            result: {
              myName: '나',
              opponentName: settings?.opponent.nickname || '상대방',
              mySets: newMySets,
              opponentSets,
              setRecords: updatedRecords,
              totalSets,
              matchWinner: 'me',
            },
            settings,
          },
        });
        return;
      }
      setMySets(newMySets);
    } else {
      const newOpponentSets = opponentSets + 1;
      if (newOpponentSets >= setsToWin) {
        navigate('/match-complete', {
          state: {
            result: {
              myName: '나',
              opponentName: settings?.opponent.nickname || '상대방',
              mySets,
              opponentSets: newOpponentSets,
              setRecords: updatedRecords,
              totalSets,
              matchWinner: 'opponent',
            },
            settings,
          },
        });
        return;
      }
      setOpponentSets(newOpponentSets);
    }

    setSetRecords(updatedRecords);
    setIsLeftSide((prev) => !prev);
    setCurrentSet((prev) => prev + 1);
    setMyScore(getInitialScore('me'));
    setOpponentScore(getInitialScore('opponent'));
    setCurrentServer(winner === 'me' ? 'opponent' : 'me');
    setConfirmedSetWinner(null);
  };

  const handleQuit = () => {
    if (confirm('경기를 포기하시겠습니까?')) {
      navigate('/');
    }
  };

  if (!settings) {
    return (
      <div className="scoreboard-page">
        <p>경기 정보가 없습니다.</p>
        <button onClick={() => navigate('/')}>홈으로 돌아가기</button>
      </div>
    );
  }

  const leftPlayer = isLeftSide
    ? { name: '나', score: myScore, sets: mySets, isMe: true }
    : { name: settings.opponent.nickname, score: opponentScore, sets: opponentSets, isMe: false };
  const rightPlayer = isLeftSide
    ? { name: settings.opponent.nickname, score: opponentScore, sets: opponentSets, isMe: false }
    : { name: '나', score: myScore, sets: mySets, isMe: true };

  const leftHasServe = (isLeftSide && currentServer === 'me') || (!isLeftSide && currentServer === 'opponent');
  const rightHasServe = !leftHasServe;

  const handleLeftScore = (delta: number) => {
    handleScoreChange(isLeftSide ? 'me' : 'opponent', delta);
  };

  const handleRightScore = (delta: number) => {
    handleScoreChange(isLeftSide ? 'opponent' : 'me', delta);
  };

  // 전체 세트 리스트 생성
  const allSets = Array.from({ length: totalSets }, (_, i) => {
    const setNumber = i + 1;
    const record = setRecords.find((r) => r.setNumber === setNumber);
    return { setNumber, record };
  });

  return (
    <div className="scoreboard-page">
      <header className="scoreboard-header">
        <button className="quit-button" onClick={handleQuit}>
          포기
        </button>
        <div className="set-info">
          <span className="current-set">{currentSet}세트</span>
          <span className="sets-score">{mySets} : {opponentSets}</span>
        </div>
        <div className="header-spacer" />
      </header>

      <div className="set-records">
        {allSets.map(({ setNumber, record }) => (
          <div
            key={setNumber}
            className={`record-item ${
              record ? (record.winner === 'me' ? 'win' : 'lose') :
              setNumber === currentSet ? 'current' : 'pending'
            }`}
          >
            <span className="record-set-number">{setNumber}</span>
            {record && (
              <span className="record-score">{record.myScore}:{record.opponentScore}</span>
            )}
          </div>
        ))}
      </div>

      {isDeuce && <div className="deuce-indicator">DEUCE</div>}

      <div className={`scoreboard ${isDeuce ? 'deuce' : ''}`}>
        <div className={`player-section left ${isSetComplete && (leftPlayer.isMe ? setWinner === 'me' : setWinner === 'opponent') ? 'winner' : ''}`} onClick={() => handleLeftScore(1)}>
          {leftHasServe && !isSetComplete && <span className="serve-indicator">SERVE</span>}
          {isSetComplete && (leftPlayer.isMe ? setWinner === 'me' : setWinner === 'opponent') && <span className="win-indicator">WIN</span>}
          <span className="player-name">{leftPlayer.name}</span>
          <span className="player-score">{leftPlayer.score}</span>
          <button
            className="minus-button"
            onClick={(e) => {
              e.stopPropagation();
              handleLeftScore(-1);
            }}
          >
            -1
          </button>
        </div>

        <div className="divider" />

        <div className={`player-section right ${isSetComplete && (rightPlayer.isMe ? setWinner === 'me' : setWinner === 'opponent') ? 'winner' : ''}`} onClick={() => handleRightScore(1)}>
          {rightHasServe && !isSetComplete && <span className="serve-indicator">SERVE</span>}
          {isSetComplete && (rightPlayer.isMe ? setWinner === 'me' : setWinner === 'opponent') && <span className="win-indicator">WIN</span>}
          <span className="player-name">{rightPlayer.name}</span>
          <span className="player-score">{rightPlayer.score}</span>
          <button
            className="minus-button"
            onClick={(e) => {
              e.stopPropagation();
              handleRightScore(-1);
            }}
          >
            -1
          </button>
        </div>
      </div>

      <button
        className={`next-set-button ${!canProceed ? 'disabled' : ''}`}
        onClick={handleNextSet}
        disabled={!canProceed}
      >
        {isMatchEnd ? '경기 종료' : '다음 세트'}
      </button>
    </div>
  );
}

export default ScoreboardPage;
