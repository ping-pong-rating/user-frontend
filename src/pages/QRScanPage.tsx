import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './QRScanPage.css';

function QRScanPage() {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCamera, setHasCamera] = useState(true);
  const [showMyQR, setShowMyQR] = useState(false);

  useEffect(() => {
    let stream: MediaStream | null = null;

    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' },
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error('카메라 접근 오류:', err);
        setHasCamera(false);
      }
    };

    if (!showMyQR) {
      startCamera();
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [showMyQR]);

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
        {hasCamera ? (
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
        ) : (
          <div className="camera-error">
            <p>카메라에 접근할 수 없습니다</p>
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
