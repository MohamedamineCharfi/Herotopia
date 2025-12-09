import React, { useState } from 'react';
import type { Course } from '../types';
import styles from '../styles/courses.module.css';
import { FiPlay, FiFileText, FiChevronDown } from 'react-icons/fi';
import appConfig from '../config/content.config';
import { getImageUrl, getVideoEmbedUrl, getPdfUrl } from '../utils/mediaUtils';

// Mock courses data
const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Sustainable Development Fundamentals',
    description: 'Learn the basics of sustainable development and SDGs',
    category: 'fundamentals',
    isCritical: true,
    duration: 240,
    createdBy: 'admin',
    lessons: [
      { id: '1-1', title: 'What are the SDGs?', content: 'Introduction to Sustainable Development Goals', order: 1 },
      { id: '1-2', title: 'Climate Action', content: 'Understanding climate change and mitigation', order: 2 },
    ],
  },
  {
    id: '2',
    title: 'Environmental Justice',
    description: 'Understand environmental justice principles and practices',
    category: 'advanced',
    isCritical: false,
    duration: 180,
    createdBy: 'admin',
    lessons: [
      { id: '2-1', title: 'Justice Principles', content: 'Core concepts of environmental justice', order: 1 },
    ],
  },
  {
    id: '3',
    title: 'Community Organizing',
    description: 'Master community organizing techniques',
    category: 'skills',
    isCritical: true,
    duration: 300,
    createdBy: 'admin',
    lessons: [
      { id: '3-1', title: 'Building Relationships', content: 'How to build strong community relationships', order: 1 },
    ],
  },
];

export const Courses: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'critical' | 'optional'>('all');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const filteredCourses = mockCourses.filter(course => {
    if (filter === 'critical') return course.isCritical;
    if (filter === 'optional') return !course.isCritical;
    return true;
  });

  if (selectedCourse) {
    return <CourseDetail course={selectedCourse} onBack={() => setSelectedCourse(null)} />;
  }

  return (
    <div className={styles.coursesContainer}>
      <h1>Online Courses</h1>
      <p className={styles.subtitle}>Develop your skills through our curated courses</p>

      <div className={styles.filterButtons}>
        <button 
          className={filter === 'all' ? styles.active : ''} 
          onClick={() => setFilter('all')}
        >
          All Courses
        </button>
        <button 
          className={filter === 'critical' ? styles.active : ''} 
          onClick={() => setFilter('critical')}
        >
          Critical (Required)
        </button>
        <button 
          className={filter === 'optional' ? styles.active : ''} 
          onClick={() => setFilter('optional')}
        >
          Optional
        </button>
      </div>

      <div className={styles.courseGrid}>
        {filteredCourses.map(course => (
          <CourseCard 
            key={course.id} 
            course={course}
            onClick={() => setSelectedCourse(course)}
          />
        ))}
      </div>
    </div>
  );
};

const CourseCard: React.FC<{ course: Course; onClick: () => void }> = ({ course, onClick }) => {
  const courseConfig = (appConfig.courses.courseContent as Record<string, any>)[course.id];
  const thumbnail = courseConfig?.thumbnail || '/images/default-course.jpg';

  return (
    <div className={styles.courseCard} onClick={onClick} style={{ cursor: 'pointer' }}>
      <div className={styles.thumbnail}>
        <img src={getImageUrl(thumbnail)} alt={course.title} />
      </div>
      <div className={styles.courseHeader}>
        <h3>{course.title}</h3>
        {course.isCritical && <span className={styles.criticalBadge}>Required</span>}
      </div>
      <p className={styles.description}>{course.description}</p>
      <div className={styles.meta}>
        <span>📚 {course.lessons.length} lessons</span>
        <span>⏱️ {course.duration} mins</span>
      </div>
      <button className={styles.enrollBtn} onClick={(e) => { e.stopPropagation(); }}>
        View Course
      </button>
    </div>
  );
};

interface LessonWithMedia {
  id: string;
  title: string;
  content: string;
  videoUrl?: string;
  videoPlatform?: 'youtube' | 'vimeo' | 'custom';
  videoId?: string;
  pdfUrl?: string;
  duration?: number;
  order?: number;
}

const CourseDetail: React.FC<{ course: Course; onBack: () => void }> = ({ course, onBack }) => {
  const [expandedLesson, setExpandedLesson] = useState<string | null>(null);
  const courseConfig = (appConfig.courses.courseContent as Record<string, any>)[course.id];
  const thumbnail = courseConfig?.thumbnail || '/images/default-course.jpg';

  return (
    <div className={styles.courseDetailContainer}>
      <button className={styles.backBtn} onClick={onBack}>← Back to Courses</button>
      
      <div className={styles.courseDetailHeader}>
        <img src={getImageUrl(thumbnail)} alt={course.title} className={styles.headerImage} />
        <div className={styles.headerContent}>
          <h1>{course.title}</h1>
          <p>{course.description}</p>
          <div className={styles.headerMeta}>
            {course.isCritical && <span className={styles.badge}>Required Course</span>}
            <span className={styles.badge}>📚 {course.lessons.length} Lessons</span>
            <span className={styles.badge}>⏱️ {course.duration} minutes</span>
          </div>
        </div>
      </div>

      <div className={styles.lessonsContainer}>
        <h2>Course Lessons</h2>
        <div className={styles.lessonsList}>
          {course.lessons.map((lesson, index) => {
            const lessonData = courseConfig?.lessons[index] as LessonWithMedia;
            const isExpanded = expandedLesson === lesson.id;
            
            return (
              <div key={lesson.id} className={`${styles.lessonItem} ${isExpanded ? styles.expanded : ''}`}>
                <div 
                  className={styles.lessonHeader}
                  onClick={() => setExpandedLesson(isExpanded ? null : lesson.id)}
                >
                  <div className={styles.lessonInfo}>
                    <span className={styles.lessonNumber}>Lesson {index + 1}</span>
                    <h3>{lesson.title}</h3>
                  </div>
                  <div className={styles.lessonMeta}>
                    {lessonData?.duration && <span>⏱️ {lessonData.duration} min</span>}
                    <FiChevronDown className={styles.chevron} />
                  </div>
                </div>

                {isExpanded && (
                  <div className={styles.lessonContent}>
                    <p>{lesson.content}</p>

                    {lessonData?.videoId && (
                      <div className={styles.videoSection}>
                        <h4><FiPlay /> Video Lesson</h4>
                        <div className={styles.videoContainer}>
                          <iframe
                            src={getVideoEmbedUrl(lessonData.videoId, lessonData.videoPlatform || 'youtube')}
                            title={lesson.title}
                            allowFullScreen
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          />
                        </div>
                      </div>
                    )}

                    {lessonData?.pdfUrl && (
                      <div className={styles.resourceSection}>
                        <h4><FiFileText /> Resources</h4>
                        <a 
                          href={getPdfUrl(lessonData.pdfUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.resourceLink}
                        >
                          <FiFileText /> Download Course Material (PDF)
                        </a>
                      </div>
                    )}

                    <button className={styles.completeBtn}>Mark as Complete</button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
