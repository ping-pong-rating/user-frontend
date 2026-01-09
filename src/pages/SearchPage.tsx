import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SearchPage.css';

interface SearchResult {
  id: number;
  nickname: string;
  tier: number | null;
}

function SearchPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setHasSearched(true);

    // TODO: 실제 API 호출로 대체
    // 임시 mock 데이터
    setTimeout(() => {
      const mockResults: SearchResult[] = [
        { id: 1, nickname: '김탁구', tier: 7 },
        { id: 2, nickname: '이핑퐁', tier: 5 },
        { id: 3, nickname: '박스매시', tier: 9 },
      ].filter((user) =>
        user.nickname.toLowerCase().includes(query.toLowerCase())
      );
      setResults(mockResults);
      setIsLoading(false);
    }, 500);
  };

  const handleSelectOpponent = (opponent: SearchResult) => {
    // TODO: 선택한 상대방 정보를 다음 페이지로 전달
    alert(`${opponent.nickname}님을 상대방으로 선택했습니다.`);
  };

  const handleBack = () => {
    navigate('/opponent-select');
  };

  const getTierLabel = (tier: number | null) => {
    if (tier === null) return '미설정';
    return `${tier}부`;
  };

  return (
    <div className="search-page">
      <header className="page-header">
        <button className="back-button" onClick={handleBack}>
          &larr;
        </button>
        <h1>닉네임 검색</h1>
      </header>

      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="닉네임을 입력하세요"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-input"
          autoFocus
        />
        <button type="submit" className="submit-button" disabled={isLoading}>
          {isLoading ? '검색 중...' : '검색'}
        </button>
      </form>

      <div className="search-results">
        {isLoading && <p className="loading">검색 중...</p>}

        {!isLoading && hasSearched && results.length === 0 && (
          <p className="no-results">검색 결과가 없습니다.</p>
        )}

        {!isLoading &&
          results.map((user) => (
            <button
              key={user.id}
              className="result-item"
              onClick={() => handleSelectOpponent(user)}
            >
              <span className="result-nickname">{user.nickname}</span>
              <span className="result-tier">{getTierLabel(user.tier)}</span>
            </button>
          ))}
      </div>
    </div>
  );
}

export default SearchPage;
