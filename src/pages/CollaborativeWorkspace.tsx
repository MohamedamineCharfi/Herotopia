import React, { useState } from 'react';
import { Whiteboard } from '../components/Whiteboard';
import styles from '../styles/workspace.module.css';
import { FiUsers, FiMessageSquare, FiVideo } from 'react-icons/fi';

interface WorkspaceParticipant {
  id: string;
  name: string;
  role: 'instructor' | 'participant' | 'ai-assistant';
  isActive: boolean;
}

const mockParticipants: WorkspaceParticipant[] = [
  { id: '1', name: 'You', role: 'participant', isActive: true },
  { id: '2', name: 'Sarah Johnson', role: 'participant', isActive: true },
  { id: '3', name: 'Dr. Smith', role: 'instructor', isActive: true },
  { id: '4', name: 'AI Assistant', role: 'ai-assistant', isActive: true },
];

export const CollaborativeWorkspace: React.FC<{ projectId?: string }> = ({ projectId = '1' }) => {
  const [activeTab, setActiveTab] = useState<'whiteboard' | 'chat' | 'participants'>('whiteboard');
  const [messages, setMessages] = useState<Array<{ id: string; author: string; content: string; timestamp: string }>>([
    { id: '1', author: 'Dr. Smith', content: 'Welcome to the collaborative workspace! Let\'s start working on this project together.', timestamp: '10:30 AM' },
    { id: '2', author: 'Sarah Johnson', content: 'Great! I\'ve reviewed the project brief and have some initial ideas.', timestamp: '10:32 AM' },
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      setMessages([
        ...messages,
        {
          id: Math.random().toString(),
          author: 'You',
          content: inputMessage,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      setInputMessage('');
    }
  };

  return (
    <div className={styles.workspace}>
      <div className={styles.header}>
        <h1>Project Collaboration Lobby</h1>
        <div className={styles.headerActions}>
          <button className={styles.actionBtn}>
            <FiVideo /> Start Video Call
          </button>
          <button className={styles.actionBtn}>
            <FiMessageSquare /> Chat
          </button>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.mainContent}>
          <div className={styles.tabs}>
            <button 
              className={`${styles.tab} ${activeTab === 'whiteboard' ? styles.active : ''}`}
              onClick={() => setActiveTab('whiteboard')}
            >
              📋 Whiteboard
            </button>
            <button 
              className={`${styles.tab} ${activeTab === 'chat' ? styles.active : ''}`}
              onClick={() => setActiveTab('chat')}
            >
              💬 Chat
            </button>
            <button 
              className={`${styles.tab} ${activeTab === 'participants' ? styles.active : ''}`}
              onClick={() => setActiveTab('participants')}
            >
              <FiUsers /> Participants
            </button>
          </div>

          {activeTab === 'whiteboard' && (
            <div className={styles.tabContent}>
              <Whiteboard projectId={projectId} isTeamboard={true} />
            </div>
          )}

          {activeTab === 'chat' && (
            <div className={styles.chatPanel}>
              <div className={styles.messages}>
                {messages.map(msg => (
                  <div key={msg.id} className={styles.message}>
                    <div className={styles.messageMeta}>
                      <strong>{msg.author}</strong>
                      <span className={styles.timestamp}>{msg.timestamp}</span>
                    </div>
                    <p>{msg.content}</p>
                  </div>
                ))}
              </div>
              <div className={styles.inputArea}>
                <input
                  type="text"
                  placeholder="Type your message..."
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <button onClick={handleSendMessage}>Send</button>
              </div>
            </div>
          )}

          {activeTab === 'participants' && (
            <div className={styles.participantsList}>
              {mockParticipants.map(participant => (
                <div key={participant.id} className={styles.participantItem}>
                  <div className={styles.participantInfo}>
                    <div className={`${styles.avatar} ${participant.isActive ? styles.active : ''}`}>
                      {participant.name.charAt(0)}
                    </div>
                    <div>
                      <h4>{participant.name}</h4>
                      <p>{participant.role === 'ai-assistant' ? '🤖 AI Assistant' : participant.role === 'instructor' ? '👨‍🏫 Instructor' : '👤 Participant'}</p>
                    </div>
                  </div>
                  {participant.isActive && <span className={styles.activeBadge}>Online</span>}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className={styles.sidebar}>
          <h3>📌 Project Info</h3>
          <div className={styles.infoCard}>
            <h4>Ocean Cleanup Initiative</h4>
            <p>Join us in cleaning coastal areas and protecting marine life.</p>
            <div className={styles.badges}>
              <span>🌍 Environment</span>
              <span>👥 23/50 joined</span>
            </div>
          </div>

          <h3>📚 Resources</h3>
          <div className={styles.resourceList}>
            <div className={styles.resource}>
              <span>📄 Project Brief</span>
              <span className={styles.badge}>PDF</span>
            </div>
            <div className={styles.resource}>
              <span>🎯 Objectives</span>
              <span className={styles.badge}>Doc</span>
            </div>
            <div className={styles.resource}>
              <span>📊 Timeline</span>
              <span className={styles.badge}>Sheet</span>
            </div>
          </div>

          <h3>🤖 AI Assistance</h3>
          <div className={styles.aiPanel}>
            <p>AI Instructor available to help with:</p>
            <ul>
              <li>Answering project questions</li>
              <li>Providing resources</li>
              <li>Facilitating discussions</li>
              <li>Generating ideas</li>
            </ul>
            <button className={styles.aiBtn}>Ask AI Instructor</button>
          </div>
        </div>
      </div>
    </div>
  );
};
