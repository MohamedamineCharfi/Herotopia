import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from '../styles/createproject.module.css';
import { FiUpload, FiX, FiCheck } from 'react-icons/fi';

interface ProjectFormData {
  title: string;
  description: string;
  category: string;
  image: File | null;
  maxParticipants: number;
  tags: string[];
  status: 'open' | 'closed';
}

export const CreateProject: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<ProjectFormData>({
    title: '',
    description: '',
    category: '',
    image: null,
    maxParticipants: 10,
    tags: [],
    status: 'open',
  });

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [tagInput, setTagInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const categories = [
    'waste-management',
    'climate-action',
    'renewable-energy',
    'water-conservation',
    'biodiversity',
    'education',
    'health',
    'poverty-reduction',
    'technology',
    'other',
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Project title is required';
    } else if (formData.title.length < 5) {
      newErrors.title = 'Title must be at least 5 characters';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.length < 20) {
      newErrors.description = 'Description must be at least 20 characters';
    }

    if (!formData.category) {
      newErrors.category = 'Please select a category';
    }

    if (!formData.image) {
      newErrors.image = 'Project image is required';
    }

    if (formData.maxParticipants < 1) {
      newErrors.maxParticipants = 'Participants must be at least 1';
    }

    if (formData.tags.length === 0) {
      newErrors.tags = 'Add at least one tag';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'maxParticipants' ? parseInt(value) : value,
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        image: file,
      }));

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddTag = () => {
    if (tagInput.trim() && formData.tags.length < 10) {
      setFormData((prev) => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()],
      }));
      setTagInput('');
    }
  };

  const handleRemoveTag = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      setSubmitted(true);
      console.log('Project Data:', {
        ...formData,
        createdBy: user?.id,
        createdByRole: user?.role,
        createdAt: new Date().toISOString(),
      });

      setTimeout(() => {
        navigate('/org-dashboard');
      }, 2000);
    }
  };

  if (!user || (user.role !== 'ngo' && user.role !== 'company')) {
    return (
      <div className={styles.unauthorized}>
        <h2>Access Denied</h2>
        <p>Only NGOs and Companies can create projects.</p>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className={styles.successContainer}>
        <div className={styles.successContent}>
          <div className={styles.successIcon}>
            <FiCheck size={48} />
          </div>
          <h2>Project Created Successfully! 🎉</h2>
          <p>Your project "{formData.title}" has been created and is now live.</p>
          <p className={styles.redirectText}>Redirecting to dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.createProjectContainer}>
      <div className={styles.header}>
        <h1>Create a New Project</h1>
        <p>
          {user?.role === 'ngo' ? 'Launch your NGO initiative' : 'Launch your company project'} and
          find passionate collaborators
        </p>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        {/* Project Title */}
        <div className={styles.formGroup}>
          <label htmlFor="title">Project Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            placeholder="e.g., Zero Waste Initiative in Urban Areas"
            value={formData.title}
            onChange={handleInputChange}
            className={errors.title ? styles.inputError : ''}
          />
          {errors.title && <span className={styles.errorMessage}>{errors.title}</span>}
        </div>

        {/* Project Description */}
        <div className={styles.formGroup}>
          <label htmlFor="description">Project Description *</label>
          <textarea
            id="description"
            name="description"
            placeholder="Describe your project, its goals, impact, and how participants will contribute..."
            value={formData.description}
            onChange={handleInputChange}
            rows={6}
            className={errors.description ? styles.inputError : ''}
          />
          <span className={styles.charCount}>
            {formData.description.length}/1000 characters
          </span>
          {errors.description && <span className={styles.errorMessage}>{errors.description}</span>}
        </div>

        <div className={styles.formRow}>
          {/* Category */}
          <div className={styles.formGroup}>
            <label htmlFor="category">Category *</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className={errors.category ? styles.inputError : ''}
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.replace('-', ' ').toUpperCase()}
                </option>
              ))}
            </select>
            {errors.category && <span className={styles.errorMessage}>{errors.category}</span>}
          </div>

          {/* Max Participants */}
          <div className={styles.formGroup}>
            <label htmlFor="maxParticipants">Max Participants *</label>
            <input
              type="number"
              id="maxParticipants"
              name="maxParticipants"
              min="1"
              max="1000"
              value={formData.maxParticipants}
              onChange={handleInputChange}
              className={errors.maxParticipants ? styles.inputError : ''}
            />
            {errors.maxParticipants && (
              <span className={styles.errorMessage}>{errors.maxParticipants}</span>
            )}
          </div>
        </div>

        {/* Project Image */}
        <div className={styles.formGroup}>
          <label htmlFor="image">Project Image *</label>
          <div className={styles.imageUploadArea}>
            {imagePreview ? (
              <div className={styles.imagePreview}>
                <img src={imagePreview} alt="Preview" />
                <button
                  type="button"
                  className={styles.removeImageBtn}
                  onClick={() => {
                    setFormData((prev) => ({ ...prev, image: null }));
                    setImagePreview(null);
                  }}
                >
                  <FiX size={20} />
                </button>
              </div>
            ) : (
              <label className={styles.uploadLabel}>
                <FiUpload size={32} />
                <span>Click to upload or drag and drop</span>
                <p>PNG, JPG, GIF up to 5MB</p>
                <input
                  type="file"
                  id="image"
                  accept="image/*"
                  onChange={handleImageChange}
                  hidden
                />
              </label>
            )}
          </div>
          {errors.image && <span className={styles.errorMessage}>{errors.image}</span>}
        </div>

        {/* Tags */}
        <div className={styles.formGroup}>
          <label htmlFor="tags">Project Tags *</label>
          <div className={styles.tagInput}>
            <input
              type="text"
              id="tags"
              placeholder="Add tags (e.g., sustainability, community, innovation)"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddTag();
                }
              }}
              disabled={formData.tags.length >= 10}
            />
            <button
              type="button"
              className={styles.addTagBtn}
              onClick={handleAddTag}
              disabled={!tagInput.trim() || formData.tags.length >= 10}
            >
              Add Tag
            </button>
          </div>
          <div className={styles.tagsList}>
            {formData.tags.map((tag, index) => (
              <div key={index} className={styles.tag}>
                <span>{tag}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveTag(index)}
                  className={styles.removeTagBtn}
                >
                  <FiX size={16} />
                </button>
              </div>
            ))}
          </div>
          {errors.tags && <span className={styles.errorMessage}>{errors.tags}</span>}
        </div>

        {/* Status */}
        <div className={styles.formGroup}>
          <label htmlFor="status">Project Status *</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleInputChange}
          >
            <option value="open">Open for Applications</option>
            <option value="closed">Closed</option>
          </select>
        </div>

        {/* Submit Button */}
        <div className={styles.formActions}>
          <button type="submit" className={styles.submitBtn}>
            Create Project
          </button>
          <button
            type="button"
            className={styles.cancelBtn}
            onClick={() => navigate('/org-dashboard')}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};
