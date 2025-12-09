import React, { useState } from 'react';
import type { Project } from '../types';
import styles from '../styles/projects.module.css';
import { FiHeart, FiX, FiChevronLeft, FiChevronRight, FiExternalLink } from 'react-icons/fi';

// Mock projects data with images
const mockProjects: Project[] = [
  {
    id: '1',
    title: 'Zero Waste in the Caribbean Initiative',
    description: 'Support strengthening national legislative frameworks for integrated solid waste management across Caribbean nations. The "New Ways, New Waves" initiative focuses on establishing sustainable waste management policies and practices.',
    category: 'waste-management',
    createdBy: 'unep-caribbean',
    createdByRole: 'ngo',
    maxParticipants: 75,
    currentParticipants: 42,
    tags: ['waste-management', 'zero-waste', 'caribbean', 'legislation', 'sustainability'],
    status: 'open',
    createdAt: new Date().toISOString(),
    images: [
      '/images/projects/UNEP Zero Waste Project Field Visit Kingston 140325 (83).jpg',
      '/images/projects/UNEP EU Zero  Project Waste World Wetlands Day 2025 Card 2.jpg',
      '/images/projects/3-UNEP-Zero-Waste-ICCD-1day-v2-Final.png',
    ],
  },
  {
    id: '2',
    title: 'Smart Garbage Disposal System - EPICS IEEE Project',
    description: 'Develop and implement credit-based smart garbage disposal bins featuring IoT sensors and AI integration. This innovative project combines hardware development, embedded systems, and data analytics to incentivize proper waste segregation and recycling.',
    category: 'technology',
    createdBy: 'ieee-tech4good',
    createdByRole: 'company',
    maxParticipants: 50,
    currentParticipants: 28,
    tags: ['smart-technology', 'iot', 'waste-management', 'ai', 'incentive-based'],
    status: 'open',
    createdAt: new Date().toISOString(),
    images: [
      '/images/projects/smart-bin_2023-12-17_18-10-50.jpg',
      '/images/projects/ENVACAB1-28978-Fig.-1-Envac_City-how-it-works.jpg',
      '/images/projects/d8f96.jpg',
    ],
  },
  {
    id: '3',
    title: 'Electics ITS Waste Management Transformation',
    description: 'Advanced waste management solution developed by Institut Teknologi Sepuluh Nopember team. Integrates digital monitoring systems, community engagement, and technical innovation to transform waste handling in urban and industrial settings.',
    category: 'waste-management',
    createdBy: 'its-electics',
    createdByRole: 'company',
    maxParticipants: 60,
    currentParticipants: 35,
    tags: ['waste-transformation', 'technology', 'monitoring', 'industrial', 'urban-waste'],
    status: 'open',
    createdAt: new Date().toISOString(),
    images: [
      '/images/projects/Ressourcenpark-Graz_c_Helmut-Seusek-600x600.jpg',
      '/images/projects/fig-2-full.png',
      '/images/projects/smart-bin_2023-12-17_18-10-50.jpg',
    ],
  },
  {
    id: '4',
    title: 'Reverse Vending Machine for Plastic Waste',
    description: 'Revolutionary AI-powered solution using image processing and deep learning to incentivize plastic waste collection. The smart system automatically identifies and rewards proper plastic segregation, creating a sustainable ecosystem for plastic recovery.',
    category: 'technology',
    createdBy: 'rvm-innovation',
    createdByRole: 'company',
    maxParticipants: 40,
    currentParticipants: 19,
    tags: ['plastic-waste', 'ai', 'image-processing', 'automation', 'circular-economy'],
    status: 'open',
    createdAt: new Date().toISOString(),
    images: [
      '/images/projects/ENVACAB1-28978-Fig.-1-Envac_City-how-it-works.jpg',
      '/images/projects/smart-bin_2023-12-17_18-10-50.jpg',
      '/images/projects/d8f96.jpg',
    ],
  },
  {
    id: '5',
    title: 'Youth Education on Zero Waste - UNEP Initiative',
    description: 'Empower young people to take action on zero-waste through innovative education platforms and community engagement. Create spaces for youth to develop environmental leadership skills and drive behavioral change in their communities.',
    category: 'education',
    createdBy: 'unep-youth',
    createdByRole: 'ngo',
    maxParticipants: 100,
    currentParticipants: 58,
    tags: ['youth-education', 'zero-waste', 'behavioral-change', 'environmental-leadership', 'community'],
    status: 'open',
    createdAt: new Date().toISOString(),
    images: [
      '/images/projects/with-kid.jpg',
      '/images/projects/Community-Waste-Project-Bali-Adrian-Morris.jpg',
      '/images/projects/composting.jpg',
    ],
  },
  {
    id: '6',
    title: 'Circular Economy & Sustainable Textiles',
    description: 'Address textile waste through circular economy principles. Develop solutions for textile reuse, recycling, and sustainable production. Partner with communities to create economic opportunities while reducing environmental impact of the fashion industry.',
    category: 'waste-management',
    createdBy: 'unep-circular',
    createdByRole: 'ngo',
    maxParticipants: 55,
    currentParticipants: 31,
    tags: ['circular-economy', 'textiles', 'waste-reduction', 'sustainable-fashion', 'upcycling'],
    status: 'open',
    createdAt: new Date().toISOString(),
    images: [
      '/images/projects/composting.jpg',
      '/images/projects/Ressourcenpark-Graz_c_Helmut-Seusek-600x600.jpg',
      '/images/projects/Community-Waste-Project-Bali-Adrian-Morris.jpg',
    ],
  },
];

export const ProjectMatching: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const [showDetails, setShowDetails] = useState(false);
  const [matches, setMatches] = useState<string[]>([]);
  const [rejects, setRejects] = useState<string[]>([]);

  const currentProject = mockProjects[currentIndex];
  const projectImages = currentProject?.images ?? [];

  const handleLike = () => {
    setMatches([...matches, currentProject.id]);
    nextProject();
  };

  const handleReject = () => {
    setRejects([...rejects, currentProject.id]);
    nextProject();
  };

  const nextProject = () => {
    if (currentIndex < mockProjects.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setImageIndex(0);
    } else {
      // Show completion screen
      setCurrentIndex(mockProjects.length);
    }
  };

  if (currentIndex >= mockProjects.length) {
    return (
      <div className={styles.completionScreen}>
        <div className={styles.completionContent}>
          <h1>Great job! 🎉</h1>
          <p>You've reviewed all available projects</p>
          <div className={styles.stats}>
            <div>
              <h3>{matches.length}</h3>
              <p>Projects Liked</p>
            </div>
            <div>
              <h3>{rejects.length}</h3>
              <p>Projects Passed</p>
            </div>
          </div>
          <button onClick={() => setCurrentIndex(0)} className={styles.restartBtn}>
            Review Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.matchingContainer}>
      <h1>Discover Projects</h1>
      <p className={styles.subtitle}>Swipe through projects and find ones that match your interests</p>

      {currentProject && (
        <div className={styles.cardContainer}>
          <div className={styles.projectCard}>
            {/* Image Carousel */}
            <div className={styles.carouselContainer}>
              <img 
                src={projectImages[imageIndex] || 'https://via.placeholder.com/600x400'} 
                alt={currentProject.title}
                className={styles.carouselImage}
              />
              {projectImages.length > 1 && (
                <>
                  <button 
                    className={styles.carouselBtn + ' ' + styles.prevBtn}
                    onClick={() => setImageIndex((imageIndex - 1 + projectImages.length) % projectImages.length)}
                  >
                    <FiChevronLeft size={24} />
                  </button>
                  <button 
                    className={styles.carouselBtn + ' ' + styles.nextBtn}
                    onClick={() => setImageIndex((imageIndex + 1) % projectImages.length)}
                  >
                    <FiChevronRight size={24} />
                  </button>
                  <div className={styles.imageDots}>
                    {projectImages.map((_, idx) => (
                      <div 
                        key={idx}
                        className={styles.dot + (idx === imageIndex ? ' ' + styles.activeDot : '')}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className={styles.cardContent}>
              <div className={styles.header}>
                <h2>{currentProject.title}</h2>
                <span className={styles.badge}>{currentProject.category}</span>
              </div>
              
              <p className={styles.description}>{currentProject.description}</p>

              <div className={styles.organizer}>
                <span className={styles.label}>Created by:</span>
                <span>{currentProject.createdByRole === 'ngo' ? '🏢 NGO' : '🏭 Company'}</span>
              </div>

              <div className={styles.stats}>
                <div>
                  <span className={styles.label}>Participants</span>
                  <span>{currentProject.currentParticipants}/{currentProject.maxParticipants}</span>
                </div>
                <div>
                  <span className={styles.label}>Status</span>
                  <span className={styles.status}>{currentProject.status}</span>
                </div>
              </div>

              <div className={styles.tags}>
                {currentProject.tags.map(tag => (
                  <span key={tag} className={styles.tag}>{tag}</span>
                ))}
              </div>

              <button 
                className={styles.detailsBtn}
                onClick={() => setShowDetails(true)}
              >
                <FiExternalLink size={18} /> View More Details
              </button>
            </div>
          </div>

          <div className={styles.actions}>
            <button 
              className={styles.rejectBtn}
              onClick={handleReject}
              title="Not interested"
            >
              <FiX size={24} />
            </button>
            <span className={styles.counter}>{currentIndex + 1} / {mockProjects.length}</span>
            <button 
              className={styles.likeBtn}
              onClick={handleLike}
              title="Interested"
            >
              <FiHeart size={24} />
            </button>
          </div>
        </div>
      )}

      {/* Details Modal */}
      {showDetails && currentProject && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <button 
              className={styles.closeBtn}
              onClick={() => setShowDetails(false)}
            >
              <FiX size={28} />
            </button>
            <h2>{currentProject.title}</h2>
            <div className={styles.modalBody}>
              <section>
                <h3>About This Project</h3>
                <p>{currentProject.description}</p>
              </section>
              <section>
                <h3>Project Details</h3>
                <dl>
                  <dt>Category</dt>
                  <dd>{currentProject.category}</dd>
                  <dt>Created By</dt>
                  <dd>{currentProject.createdByRole === 'ngo' ? '🏢 NGO' : '🏭 Company'}</dd>
                  <dt>Participants</dt>
                  <dd>{currentProject.currentParticipants} / {currentProject.maxParticipants}</dd>
                  <dt>Status</dt>
                  <dd><span className={styles.status}>{currentProject.status}</span></dd>
                </dl>
              </section>
              <section>
                <h3>Topics</h3>
                <div className={styles.tagsGrid}>
                  {currentProject.tags.map(tag => (
                    <span key={tag} className={styles.tag}>{tag}</span>
                  ))}
                </div>
              </section>
            </div>
            <div className={styles.modalActions}>
              <button 
                className={styles.rejectBtn}
                onClick={() => {
                  handleReject();
                  setShowDetails(false);
                }}
              >
                <FiX size={20} /> Not Interested
              </button>
              <button 
                className={styles.likeBtn}
                onClick={() => {
                  handleLike();
                  setShowDetails(false);
                }}
              >
                <FiHeart size={20} /> Interested
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
