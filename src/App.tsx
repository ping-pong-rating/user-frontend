import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import KakaoCallbackPage from './pages/KakaoCallbackPage';
import HomePage from './pages/HomePage';
import OpponentSelectPage from './pages/OpponentSelectPage';
import QRScanPage from './pages/QRScanPage';
import SearchPage from './pages/SearchPage';
import GuestAddPage from './pages/GuestAddPage';
import MatchSettingsPage from './pages/MatchSettingsPage';
import ScoreboardPage from './pages/ScoreboardPage';
import MatchCompletePage from './pages/MatchCompletePage';
import './App.css';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem('accessToken');
  return token ? <>{children}</> : <Navigate to="/login" replace />;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem('accessToken');
  return token ? <Navigate to="/" replace /> : <>{children}</>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          }
        />
        <Route
          path="/auth/kakao/callback"
          element={
            <PublicRoute>
              <KakaoCallbackPage />
            </PublicRoute>
          }
        />
        <Route
          path="/"
          element={
            <PrivateRoute>
              <HomePage />
            </PrivateRoute>
          }
        />
        <Route
          path="/opponent-select"
          element={
            <PrivateRoute>
              <OpponentSelectPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/qr-scan"
          element={
            <PrivateRoute>
              <QRScanPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/search"
          element={
            <PrivateRoute>
              <SearchPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/guest-add"
          element={
            <PrivateRoute>
              <GuestAddPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/match-settings"
          element={
            <PrivateRoute>
              <MatchSettingsPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/scoreboard"
          element={
            <PrivateRoute>
              <ScoreboardPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/match-complete"
          element={
            <PrivateRoute>
              <MatchCompletePage />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
