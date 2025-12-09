// Media handling utilities for images, videos, and documents

import appConfig from '../config/content.config';

/**
 * Validates media file format
 */
export const isValidMediaFormat = (
  fileName: string,
  mediaType: 'image' | 'video' | 'document'
): boolean => {
  const extension = fileName.split('.').pop()?.toLowerCase();
  const validFormats = appConfig.media[`${mediaType}Formats`] || [];
  return extension ? validFormats.includes(extension) : false;
};

/**
 * Validates file size
 */
export const isValidFileSize = (
  fileSize: number,
  mediaType: 'image' | 'video' | 'document' | 'logo'
): boolean => {
  const maxSizeMB = appConfig.media.maxSizes[mediaType] || 5;
  const maxSizeBytes = maxSizeMB * 1024 * 1024;
  return fileSize <= maxSizeBytes;
};

/**
 * Generates image URL from config
 */
export const getImageUrl = (imagePath: string): string => {
  if (imagePath.startsWith('http')) {
    return imagePath; // External URL
  }
  return imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
};

/**
 * Generates video embed URL for different platforms
 */
export const getVideoEmbedUrl = (
  videoId: string,
  platform: 'youtube' | 'vimeo' | 'custom' = 'youtube'
): string => {
  switch (platform) {
    case 'youtube':
      return `https://www.youtube.com/embed/${videoId}`;
    case 'vimeo':
      return `https://player.vimeo.com/video/${videoId}`;
    case 'custom':
      return videoId;
    default:
      return '';
  }
};

/**
 * Gets video URL from configuration
 */
export const getVideoUrl = (videoPath: string): string => {
  if (videoPath.startsWith('http')) {
    return videoPath;
  }
  if (appConfig.media.cdnUrl) {
    return `${appConfig.media.cdnUrl}/${videoPath}`;
  }
  return `${appConfig.courses.videoBaseUrl}/${videoPath}`;
};

/**
 * Gets PDF URL from configuration
 */
export const getPdfUrl = (pdfPath: string): string => {
  if (pdfPath.startsWith('http')) {
    return pdfPath;
  }
  if (appConfig.media.cdnUrl) {
    return `${appConfig.media.cdnUrl}/${pdfPath}`;
  }
  return `${appConfig.courses.pdfBaseUrl}/${pdfPath}`;
};

/**
 * Uploads file to Cloudinary (if configured)
 */
export const uploadToCloudinary = async (file: File): Promise<string> => {
  if (!appConfig.media.useCloudinary) {
    throw new Error('Cloudinary is not configured');
  }

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', appConfig.media.cloudinaryConfig.uploadPreset);

  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${appConfig.media.cloudinaryConfig.cloudName}/auto/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );

    if (!response.ok) throw new Error('Upload failed');

    const data = await response.json();
    return data.secure_url;
  } catch (error) {
    console.error('Cloudinary upload error:', error);
    throw error;
  }
};

/**
 * Gets API endpoint URL
 */
export const getApiUrl = (endpoint: keyof typeof appConfig.api.endpoints): string => {
  return `${appConfig.api.baseUrl}${appConfig.api.endpoints[endpoint]}`;
};

/**
 * Formats file size for display
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
};

/**
 * Gets logo URL
 */
export const getLogoUrl = (logoPath: string): string => {
  if (logoPath.startsWith('http')) {
    return logoPath;
  }
  return logoPath.startsWith('/') ? logoPath : `/logos/${logoPath}`;
};

/**
 * Validates organization data
 */
export const validateOrganizationData = (org: any): {
  valid: boolean;
  errors: string[];
} => {
  const errors: string[] = [];

  if (!org.name || org.name.trim().length === 0) {
    errors.push('Organization name is required');
  }

  if (!org.type || !['ngo', 'company'].includes(org.type)) {
    errors.push('Invalid organization type');
  }

  if (!org.description || org.description.trim().length < 10) {
    errors.push('Description must be at least 10 characters');
  }

  if (org.website && !isValidUrl(org.website)) {
    errors.push('Invalid website URL');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

/**
 * Validates URL format
 */
export const isValidUrl = (urlString: string): boolean => {
  try {
    new URL(urlString);
    return true;
  } catch {
    return false;
  }
};

/**
 * Gets organization logo with fallback
 */
export const getOrgLogoUrl = (org: any): string => {
  if (org.logo) {
    return getLogoUrl(org.logo);
  }
  // Return default logo or placeholder
  return '/logos/default-org-logo.svg';
};

export default {
  isValidMediaFormat,
  isValidFileSize,
  getImageUrl,
  getVideoEmbedUrl,
  getVideoUrl,
  getPdfUrl,
  uploadToCloudinary,
  getApiUrl,
  formatFileSize,
  getLogoUrl,
  validateOrganizationData,
  isValidUrl,
  getOrgLogoUrl,
};
