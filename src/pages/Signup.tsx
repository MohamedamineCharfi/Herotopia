import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { UserRole } from '../types';
import styles from '../styles/auth.module.css';

export const Signup: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>('user');
  const navigate = useNavigate();
  const { signup, isLoading } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signup(email, name, role);
      navigate(`/document-verification/${role}`);
    } catch (error) {
      console.error('Signup failed:', error);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.formWrapper}>
        <img
  src="logos/logo.png"
  alt="Impact Platform"
  className={styles.logo}
  width={180}
  style={{ display: "block", margin: "0 auto" }}
/>
        <h2>Create Account</h2>
        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label>Account Type</label>
            <select value={role} onChange={(e) => setRole(e.target.value as UserRole)} disabled={isLoading}>
              <option value="user">Individual User</option>
              <option value="ngo">NGO</option>
              <option value="company">Company</option>
            </select>
          </div>
          <div className={styles.formGroup}>
            <label>Name / Organization Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>
          <div className={styles.formGroup}>
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>
          <div className={styles.formGroup}>
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>
          <button type="submit" disabled={isLoading}>
            {isLoading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>
        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};
