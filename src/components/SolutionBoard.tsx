import React, { useRef, useState } from 'react';
import styles from '../styles/solutionboard.module.css';
import { FiUsers, FiCopy, FiExternalLink, FiInfo } from 'react-icons/fi';
import { appConfig } from '../config/content.config';

export const SolutionBoard: React.FC = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [showInfo, setShowInfo] = useState(true);
  const [copied, setCopied] = useState(false);
  const [expandedInfo, setExpandedInfo] = useState<string | null>(null);

  const solutionBoardId = appConfig.collaboration.solutionBoardId;
  const wboUrl = `${appConfig.collaboration.wboServerUrl}/?lang=en#${solutionBoardId}`;

  const copyBoardLink = () => {
    navigator.clipboard.writeText(wboUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={styles.solutionBoardContainer}>
      {/* Header Section */}
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1>🎯 Platform Solution Board</h1>
          <p>Collaborate with the entire Impact Platform community</p>
        </div>

        <div className={styles.headerActions}>
          <button 
            className={styles.infoBtn}
            onClick={() => setShowInfo(!showInfo)}
            title="Show/hide information"
          >
            <FiInfo /> {showInfo ? 'Hide' : 'Show'} Info
          </button>
          <button 
            className={styles.shareBtn}
            onClick={copyBoardLink}
            title={copied ? 'Link copied!' : 'Copy board link'}
          >
            <FiCopy /> {copied ? 'Copied!' : 'Share Link'}
          </button>
          <a 
            href={wboUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.openBtn}
          >
            <FiExternalLink /> Open Fullscreen
          </a>
        </div>
      </div>

      {/* Info Section */}
      {showInfo && (
        <div className={styles.infoSection}>
          <div className={styles.infoGrid}>
            <div 
              className={styles.infoCard}
              onMouseEnter={() => setExpandedInfo('about')}
              onMouseLeave={() => setExpandedInfo(null)}
            >
              <h3>📋 About This Board</h3>
              <p>A shared whiteboard where the entire Impact Platform community can collaborate, brainstorm, and solve problems together.</p>
              {expandedInfo === 'about' && (
                <div className={styles.details}>
                  <ul>
                    <li>Real-time collaboration</li>
                    <li>No registration required</li>
                    <li>Permanent until cleared</li>
                    <li>Accessible 24/7</li>
                  </ul>
                </div>
              )}
            </div>

            <div 
              className={styles.infoCard}
              onMouseEnter={() => setExpandedInfo('how')}
              onMouseLeave={() => setExpandedInfo(null)}
            >
              <h3>🤝 How to Use</h3>
              <p>Use the drawing tools to sketch ideas, diagrams, and solutions collaboratively.</p>
              {expandedInfo === 'how' && (
                <div className={styles.details}>
                  <ul>
                    <li>Share the link with others</li>
                    <li>Draw, erase, and collaborate</li>
                    <li>Use different colors</li>
                    <li>Multiple users can draw simultaneously</li>
                  </ul>
                </div>
              )}
            </div>

            <div 
              className={styles.infoCard}
              onMouseEnter={() => setExpandedInfo('tips')}
              onMouseLeave={() => setExpandedInfo(null)}
            >
              <h3>💡 Tips & Best Practices</h3>
              <p>Make the most of collaborative whiteboarding for better teamwork.</p>
              {expandedInfo === 'tips' && (
                <div className={styles.details}>
                  <ul>
                    <li>Use clear, simple diagrams</li>
                    <li>Label your drawings</li>
                    <li>Organize content spatially</li>
                    <li>Take screenshots for sharing</li>
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div className={styles.boardLink}>
            <label>📌 Board URL (Share this link with teammates):</label>
            <div className={styles.linkContainer}>
              <input 
                type="text" 
                value={wboUrl}
                readOnly 
                className={styles.linkInput}
              />
              <button 
                className={`${styles.copyLinkBtn} ${copied ? styles.copied : ''}`}
                onClick={copyBoardLink}
              >
                {copied ? '✓ Copied!' : 'Copy'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Whiteboard Iframe */}
      <div className={styles.boardContainer}>
        <div className={styles.boardHeader}>
          <div className={styles.boardTitle}>
            <span className={styles.boardIcon}>🎨</span>
            <div>
              <h2>Collaborative Whiteboard</h2>
              <p>Everyone can draw and edit simultaneously</p>
            </div>
          </div>
          <div className={styles.boardStats}>
            <span className={styles.stat}>
              <FiUsers /> Open to all
            </span>
            <span className={styles.stat}>
              ⚡ Real-time sync
            </span>
          </div>
        </div>

        <iframe
          ref={iframeRef}
          src={wboUrl}
          className={styles.wboIframe}
          title="Impact Platform Solution Board"
          allowFullScreen
        />
      </div>

      {/* Project Boards Quick Access */}
      <div className={styles.projectBoards}>
        <h3>📊 Project Whiteboards</h3>
        <p>Each project has its own dedicated whiteboard. Access them from your project's collaboration space.</p>
        <div className={styles.projectBoardsTip}>
          💡 Navigate to any project → Collaboration Tab → Switch to "Team Whiteboard (WBO)" mode
        </div>
      </div>
    </div>
  );
};
