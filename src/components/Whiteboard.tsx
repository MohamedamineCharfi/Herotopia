import React, { useRef, useState, useEffect } from 'react';
import styles from '../styles/whiteboard.module.css';
import { FiDownload, FiTrash2, FiCopy, FiShare2 } from 'react-icons/fi';

interface DrawPoint {
  x: number;
  y: number;
}

export const Whiteboard: React.FC<{ projectId: string; isTeamboard?: boolean }> = ({ projectId, isTeamboard = false }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#000000');
  const [brushSize, setBrushSize] = useState(3);
  const [lastPoint, setLastPoint] = useState<DrawPoint>({ x: 0, y: 0 });
  const [useWBO, setUseWBO] = useState(isTeamboard);
  const [wboRoomId, setWboRoomId] = useState('');
  const [showRoomLink, setShowRoomLink] = useState(false);
  const [copied, setCopied] = useState(false);

  // Generate or retrieve WBO room ID for this project
  useEffect(() => {
    if (isTeamboard && !wboRoomId) {
      // Generate a room ID based on projectId
      const roomId = `impact-${projectId}-${Date.now().toString(36)}`;
      setWboRoomId(roomId);
      // Store in localStorage for consistency
      const storedRoomId = localStorage.getItem(`wbo-room-${projectId}`);
      if (storedRoomId) {
        setWboRoomId(storedRoomId);
      } else {
        localStorage.setItem(`wbo-room-${projectId}`, roomId);
      }
    }
  }, [projectId, isTeamboard, wboRoomId]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setIsDrawing(true);
    setLastPoint({ x, y });
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.strokeStyle = color;
    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.beginPath();
    ctx.moveTo(lastPoint.x, lastPoint.y);
    ctx.lineTo(x, y);
    ctx.stroke();

    setLastPoint({ x, y });
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const downloadWhiteboard = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.href = canvas.toDataURL();
    link.download = `whiteboard-${projectId}.png`;
    link.click();
  };

  const copyRoomLink = () => {
    if (!wboRoomId) return;
    const roomUrl = `https://wbo.ophir.dev/?lang=en#${wboRoomId}`;
    navigator.clipboard.writeText(roomUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const wboUrl = wboRoomId ? `https://wbo.ophir.dev/?lang=en#${wboRoomId}` : '';

  return (
    <div className={styles.whiteboardContainer}>
      {/* Mode Toggle */}
      {isTeamboard && (
        <div className={styles.modeToggle}>
          <button 
            className={`${styles.modeBtn} ${useWBO ? styles.active : ''}`}
            onClick={() => setUseWBO(true)}
          >
            🤝 Team Whiteboard (WBO)
          </button>
          <button 
            className={`${styles.modeBtn} ${!useWBO ? styles.active : ''}`}
            onClick={() => setUseWBO(false)}
          >
            ✏️ Local Drawing
          </button>
        </div>
      )}

      {/* Team Whiteboard (WBO) Mode */}
      {useWBO && wboRoomId && (
        <div className={styles.wboSection}>
          <div className={styles.wboHeader}>
            <h3>🤝 Team Whiteboard - Real-time Collaboration</h3>
            <button 
              className={styles.shareBtn}
              onClick={() => setShowRoomLink(!showRoomLink)}
            >
              <FiShare2 /> Share Link
            </button>
          </div>

          {showRoomLink && (
            <div className={styles.roomLinkBox}>
              <p className={styles.roomLinkLabel}>Share this link with teammates:</p>
              <div className={styles.roomLinkContainer}>
                <input 
                  type="text" 
                  value={wboUrl}
                  readOnly 
                  className={styles.roomLink}
                />
                <button 
                  className={styles.copyBtn}
                  onClick={copyRoomLink}
                  title={copied ? 'Copied!' : 'Copy to clipboard'}
                >
                  <FiCopy /> {copied ? 'Copied!' : 'Copy'}
                </button>
                <a 
                  href={wboUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.openBtn}
                >
                  Open Whiteboard →
                </a>
              </div>
              <p className={styles.roomHint}>
                💡 Teammates can join and draw together in real-time. No login required!
              </p>
            </div>
          )}

          <iframe
            ref={iframeRef}
            src={wboUrl}
            className={styles.wboIframe}
            title={`Whiteboard for Project ${projectId}`}
            allowFullScreen
          />
        </div>
      )}

      {/* Local Drawing Mode */}
      {!useWBO && (
        <>
          <div className={styles.toolbar}>
            <div className={styles.toolGroup}>
              <label>Brush Color:</label>
              <input 
                type="color" 
                value={color} 
                onChange={(e) => setColor(e.target.value)}
                className={styles.colorPicker}
              />
            </div>

            <div className={styles.toolGroup}>
              <label>Brush Size: {brushSize}px</label>
              <input 
                type="range" 
                min="1" 
                max="20" 
                value={brushSize}
                onChange={(e) => setBrushSize(parseInt(e.target.value))}
                className={styles.slider}
              />
            </div>

            {isTeamboard && (
              <button 
                onClick={() => setUseWBO(true)} 
                className={styles.toolBtn}
                title="Switch to team whiteboard"
              >
                🤝 Use Team Mode
              </button>
            )}

            <button onClick={downloadWhiteboard} className={styles.toolBtn} title="Download">
              <FiDownload /> Download
            </button>

            <button onClick={clearCanvas} className={styles.toolBtn} title="Clear">
              <FiTrash2 /> Clear
            </button>
          </div>

          <canvas
            ref={canvasRef}
            width={1000}
            height={600}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            className={styles.canvas}
          />

          <div className={styles.info}>
            <p>✏️ {isTeamboard ? 'Draw locally or switch to Team Mode for real-time collaboration' : 'Draw on your whiteboard'}</p>
          </div>
        </>
      )}
    </div>
  );
};
