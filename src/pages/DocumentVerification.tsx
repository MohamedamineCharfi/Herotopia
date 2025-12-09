import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from '../styles/auth.module.css';

export const DocumentVerification: React.FC = () => {
  const { role } = useParams<{ role: string }>();
  const [file, setFile] = useState<File | null>(null);
  const navigate = useNavigate();
  const { uploadDocument, isLoading } = useAuth();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await uploadDocument();
      navigate('/dashboard');
    } catch (error) {
      console.error('Document upload failed:', error);
    }
  };

  const documentType = role === 'user' ? 'National ID or Passport' : 'Business License or Registration Certificate';

  return (
    <div className={styles.container}>
      <div className={styles.formWrapper}>
        <h1>Verify Your Identity</h1>
        <p>Please upload your {documentType} for verification</p>
        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label>Upload Document</label>
            <input
              type="file"
              onChange={handleFileChange}
              required
              disabled={isLoading}
              accept="image/*,application/pdf"
            />
          </div>
          {file && <p className={styles.fileName}>Selected: {file.name}</p>}
          <button type="submit" disabled={isLoading || !file}>
            {isLoading ? 'Uploading...' : 'Upload & Verify'}
          </button>
        </form>
        <button 
          onClick={() => navigate('/dashboard')} 
          className={styles.skipButton}
          disabled={isLoading}
        >
          Skip for Now
        </button>
      </div>
    </div>
  );
};
