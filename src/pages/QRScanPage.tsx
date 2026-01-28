import { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import './QRScanPage.css';

type CameraStatus = 'loading' | 'granted' | 'denied' | 'blocked';

function QRScanPage() {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [cameraStatus, setCameraStatus] = useState<CameraStatus>('loading');
  const [showMyQR, setShowMyQR] = useState(false);

  const startCamera = useCallback(async () => {
    setCameraStatus('loading');

    // 기존 스트림 정리
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      streamRef.current = stream;
      setCameraStatus('granted');
    } catch (err) {
      console.error('카메라 접근 오류:', err);

      // 권한이 영구 거부되었는지 확인
      if (err instanceof DOMException) {
        if (err.name === 'NotAllowedError') {
          // 권한 상태 확인
          try {
            const permission = await navigator.permissions.query({ name: 'camera' as PermissionName });
            if (permission.state === 'denied') {
              setCameraStatus('blocked');
            } else {
              setCameraStatus('denied');
            }
          } catch {
            setCameraStatus('denied');
          }
        } else {
          setCameraStatus('denied');
        }
      } else {
        setCameraStatus('denied');
      }
    }
  }, []);

  useEffect(() => {
    if (!showMyQR) {
      startCamera();
    }

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, [showMyQR, startCamera]);

  // video 요소가 렌더링된 후 스트림 연결
  useEffect(() => {
    if (cameraStatus === 'granted' && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [cameraStatus]);

  const handleBack = () => {
    navigate(-1);
  };

  const handleShowMyQR = () => {
    setShowMyQR(true);
  };

  const handleBackToScan = () => {
    setShowMyQR(false);
  };

  if (showMyQR) {
    return (
      <div className="qr-scan-page">
        <header className="page-header">
          <button className="back-button" onClick={handleBackToScan}>
            &larr;
          </button>
          <h1>내 QR 코드</h1>
        </header>

        <div className="my-qr-container">
          <div className="my-qr-box">
            <div className="qr-placeholder">
              {/* TODO: 실제 QR 코드 생성 */}
              <span>QR</span>
            </div>
          </div>
          <p className="my-qr-desc">상대방이 이 QR 코드를 스캔하면<br />경기를 시작할 수 있습니다</p>
        </div>
      </div>
    );
  }

  return (
    <div className="qr-scan-page">
      <header className="page-header">
        <button className="back-button" onClick={handleBack}>
          &larr;
        </button>
        <h1>QR 코드 스캔</h1>
      </header>

      <div className="camera-container">
        {cameraStatus === 'granted' && (
          <>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="camera-view"
            />
            <div className="scan-frame">
              <div className="corner top-left" />
              <div className="corner top-right" />
              <div className="corner bottom-left" />
              <div className="corner bottom-right" />
            </div>
          </>
        )}
        {cameraStatus === 'loading' && (
          <div className="camera-loading">
            <p>카메라 연결 중...</p>
          </div>
        )}
        {cameraStatus === 'denied' && (
          <div className="camera-error">
            <p className="error-title">카메라 권한이 필요합니다</p>
            <p className="error-desc">
              QR 코드를 스캔하려면<br />
              카메라 접근을 허용해주세요.
            </p>
          </div>
        )}
        {cameraStatus === 'blocked' && (
          <div className="camera-error">
            <p className="error-title">카메라 접근이 차단되었습니다</p>
            <p className="error-desc">
              브라우저 설정에서 카메라 권한을<br />
              허용으로 변경해주세요.
            </p>
            <div className="setting-guide">
              <p>설정 방법:</p>
              <p>주소창 왼쪽 자물쇠 아이콘 클릭<br />→ 카메라 → 허용</p>
            </div>
          </div>
        )}
      </div>

      <p className="scan-guide">
        상대의 <span className="highlight">QR 코드</span>를<br />
        카메라에 비춰주세요
      </p>

      <button className="my-qr-button" onClick={handleShowMyQR}>
        내 <span className="highlight">QR</span> 보기
      </button>
    </div>
  );
}

export default QRScanPage;
