import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import styles from '../styles/layout.module.css';
import { FiLogOut, FiHome, FiBook, FiTarget, FiUsers, FiPenTool } from 'react-icons/fi';
import appConfig from '../config/content.config';
import { getLogoUrl } from '../utils/mediaUtils';
import { Chatbot } from './Chatbot';

export const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <img src={getLogoUrl(appConfig.branding.logo)} alt={appConfig.branding.appName} className={styles.logoImage} />
      </div>
      <nav className={styles.nav}>
        <Link to="/dashboard" className={styles.navItem}>
          <FiHome /> Dashboard
        </Link>
        <Link to="/solution-board" className={styles.navItem}>
          <FiPenTool /> Solution Board
        </Link>
        {user.role === 'user' && (
          <>
            <Link to="/courses" className={styles.navItem}>
              <FiBook /> Courses
            </Link>
            <Link to="/projects" className={styles.navItem}>
              <FiTarget /> Projects
            </Link>
          </>
        )}
        {(user.role === 'ngo' || user.role === 'company') && (
          <>
            <Link to="/org-dashboard" className={styles.navItem}>
              <FiUsers /> My Organization
            </Link>
            <Link to="/create-project" className={styles.navItem}>
              <FiTarget /> Create Project
            </Link>
          </>
        )}
      </nav>
      <div className={styles.userSection}>
        <span>{user.name}</span>
        <button onClick={handleLogout} className={styles.logoutBtn}>
          <FiLogOut /> Logout
        </button>
      </div>
    </header>
  );
};

export const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.main}>
        {children}
      </main>
      <Chatbot />
    </div>
  );
};
