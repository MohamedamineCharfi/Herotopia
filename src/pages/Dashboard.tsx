import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import styles from '../styles/dashboard.module.css';
import { FiTrendingUp, FiGlobe, FiAward, FiAlertCircle } from 'react-icons/fi';

// SDG Facts and Environmental News
const sdgFacts = [
  {
    id: 1,
    icon: '🚫',
    title: 'SDG 1: No Poverty',
    fact: 'Eradicate extreme poverty and reduce inequality globally',
    color: '#E5243B',
  },
  {
    id: 2,
    icon: '🍎',
    title: 'SDG 2: Zero Hunger',
    fact: 'End hunger and achieve food security for all',
    color: '#DDD100',
  },
  {
    id: 3,
    icon: '🏥',
    title: 'SDG 3: Good Health',
    fact: 'Universal health coverage and mental health support by 2030',
    color: '#4C9F38',
  },
  {
    id: 4,
    icon: '📚',
    title: 'SDG 4: Quality Education',
    fact: 'Ensure inclusive and equitable quality education for all',
    color: '#C6192B',
  },
  {
    id: 5,
    icon: '👩',
    title: 'SDG 5: Gender Equality',
    fact: 'Achieve gender equality and empower all women and girls',
    color: '#DD3E39',
  },
  {
    id: 6,
    icon: '💧',
    title: 'SDG 6: Clean Water',
    fact: '2 billion people lack safe drinking water access',
    color: '#26BDE2',
  },
  {
    id: 7,
    icon: '⚡',
    title: 'SDG 7: Affordable Energy',
    fact: 'Renewable energy now accounts for 29% of global electricity generation',
    color: '#FCCC0A',
  },
  {
    id: 8,
    icon: '💼',
    title: 'SDG 8: Decent Work',
    fact: 'Promote sustained, inclusive economic growth and decent work',
    color: '#A21942',
  },
  {
    id: 9,
    icon: '🏭',
    title: 'SDG 9: Industry Innovation',
    fact: 'Build resilient infrastructure and foster innovation',
    color: '#DD1C3B',
  },
  {
    id: 10,
    icon: '⚖️',
    title: 'SDG 10: Reduced Inequality',
    fact: 'Reduce inequality within and among countries',
    color: '#DD1C3B',
  },
  {
    id: 11,
    icon: '🏙️',
    title: 'SDG 11: Sustainable Cities',
    fact: 'Make cities inclusive, safe, resilient and sustainable',
    color: '#FD6925',
  },
  {
    id: 12,
    icon: '♻️',
    title: 'SDG 12: Responsible Consumption',
    fact: 'Ensure sustainable consumption and production patterns',
    color: '#BF8B2E',
  },
  {
    id: 13,
    icon: '🌍',
    title: 'SDG 13: Climate Action',
    fact: 'By 2030, we need to reduce global emissions by 45% to limit warming to 1.5°C',
    color: '#407D52',
  },
  {
    id: 14,
    icon: '🌊',
    title: 'SDG 14: Life Below Water',
    fact: 'Over 3 billion people depend on marine biodiversity for their livelihoods',
    color: '#0A97D9',
  },
  {
    id: 15,
    icon: '🌱',
    title: 'SDG 15: Life on Land',
    fact: '1 million species are facing extinction due to habitat destruction',
    color: '#56C596',
  },
  {
    id: 16,
    icon: '⚖️',
    title: 'SDG 16: Peace & Justice',
    fact: 'Promote peaceful and inclusive societies',
    color: '#00689D',
  },
  {
    id: 17,
    icon: '🤝',
    title: 'SDG 17: Partnerships',
    fact: 'Strengthen global partnerships for sustainable development',
    color: '#1F4788',
  },
];

const environmentalNews = [
  {
    id: 1,
    headline: 'Global Carbon Emissions Show Record Growth',
    source: 'UN Climate Report',
    date: 'Dec 2024',
    category: 'Climate',
    impact: 'Action needed',
  },
  {
    id: 2,
    headline: 'Amazon Rainforest Reaches Critical Tipping Point',
    source: 'Environmental Research',
    date: 'Nov 2024',
    category: 'Biodiversity',
    impact: 'Urgent',
  },
  {
    id: 3,
    headline: 'Solar Energy Breaks New Capacity Records',
    source: 'International Energy Agency',
    date: 'Dec 2024',
    category: 'Renewable Energy',
    impact: 'Positive',
  },
  {
    id: 4,
    headline: 'Ocean Temperatures Hit All-Time High',
    source: 'NOAA',
    date: 'Dec 2024',
    category: 'Oceans',
    impact: 'Urgent',
  },
];

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [currentFactIndex, setCurrentFactIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFactIndex((prev) => (prev + 1) % sdgFacts.length);
    }, 6000); // Change fact every 6 seconds
    return () => clearInterval(interval);
  }, []);

  if (!user) return null;

  return (
    <div className={styles.dashboard}>
      <div className={styles.welcomeSection}>
        <h1>Welcome, {user.name}!</h1>
        <p>Role: {user.role.toUpperCase()}</p>
        {!user.documentVerified && (
          <div className={styles.alert}>
            <p>⚠️ Your identity verification is pending. <Link to={`/document-verification/${user.role}`}>Complete it now</Link></p>
          </div>
        )}
      </div>

      {/* Impact Stats - MOVED TO TOP */}
      <div className={styles.impactStats}>
        <div className={styles.statItem}>
          <FiTrendingUp className={styles.statIcon} style={{ color: '#52C41A' }} />
          <div className={styles.statContent}>
            <h4>Projects Active</h4>
            <p className={styles.statNumber}>2,847</p>
          </div>
        </div>
        <div className={styles.statItem}>
          <FiGlobe className={styles.statIcon} style={{ color: '#1890FF' }} />
          <div className={styles.statContent}>
            <h4>Global Reach</h4>
            <p className={styles.statNumber}>156 Countries</p>
          </div>
        </div>
        <div className={styles.statItem}>
          <FiAward className={styles.statIcon} style={{ color: '#FAAD14' }} />
          <div className={styles.statContent}>
            <h4>Impact Lives</h4>
            <p className={styles.statNumber}>1.2M+</p>
          </div>
        </div>
        <div className={styles.statItem}>
          <FiAlertCircle className={styles.statIcon} style={{ color: '#E74C3C' }} />
          <div className={styles.statContent}>
            <h4>Climate Action</h4>
            <p className={styles.statNumber}>6.5T CO₂ Saved</p>
          </div>
        </div>
      </div>

      {/* SDG Fact of the Moment */}
      <div className={styles.sdgHighlight}>
        <div className={styles.sdgContent}>
          <span className={styles.sdgIcon}>{sdgFacts[currentFactIndex].icon}</span>
          <div className={styles.sdgText}>
            <h3>{sdgFacts[currentFactIndex].title}</h3>
            <p>{sdgFacts[currentFactIndex].fact}</p>
          </div>
        </div>
        <div className={styles.sdgDots}>
          {sdgFacts.map((_, index) => (
            <button
              key={index}
              className={`${styles.dot} ${index === currentFactIndex ? styles.activeDot : ''}`}
              onClick={() => setCurrentFactIndex(index)}
              aria-label={`Go to fact ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {user.role === 'user' && (
        <div className={styles.gridContainer}>
          <div className={styles.card}>
            <h2>📚 Online Courses</h2>
            <p>Learn essential skills to prepare for projects</p>
            <Link to="/courses" className={styles.btn}>Browse Courses</Link>
          </div>
          
          <div className={styles.card}>
            <h2>🎯 Find Projects</h2>
            <p>Discover and match with projects aligned to your interests</p>
            <Link to="/projects" className={styles.btn}>Explore Projects</Link>
          </div>

          <div className={styles.card}>
            <h2>💬 My Matches</h2>
            <p>Manage your project matches and collaborations</p>
            <Link to="/matches" className={styles.btn}>View Matches</Link>
          </div>

          <div className={styles.card}>
            <h2>👥 Collaboration</h2>
            <p>Join collaborative workspaces and whiteboards</p>
            <Link to="/workspaces" className={styles.btn}>My Workspaces</Link>
          </div>

          <div className={styles.card}>
            <h2>📖 Articles</h2>
            <p>Read curated articles on sustainability and environmental topics</p>
            <Link to="/articles" className={styles.btn}>Browse Articles</Link>
          </div>

          <div className={styles.card}>
            <h2>📅 Events</h2>
            <p>Discover and join events from NGOs and companies</p>
            <Link to="/events" className={styles.btn}>View Events</Link>
          </div>
        </div>
      )}

      {(user.role === 'ngo' || user.role === 'company') && (
        <div className={styles.gridContainer}>
          <div className={styles.card}>
            <h2>🏢 Organization Dashboard</h2>
            <p>Manage your organization and members</p>
            <Link to="/org-dashboard" className={styles.btn}>Go to Dashboard</Link>
          </div>

          <div className={styles.card}>
            <h2>🚀 Create Project</h2>
            <p>Launch new projects and initiatives</p>
            <Link to="/create-project" className={styles.btn}>New Project</Link>
          </div>

          <div className={styles.card}>
            <h2>👥 Recruitment</h2>
            <p>Find and recruit activists and volunteers</p>
            <Link to="/recruitment" className={styles.btn}>Browse Volunteers</Link>
          </div>

          <div className={styles.card}>
            <h2>💰 Funding</h2>
            <p>Manage project funding and campaigns</p>
            <Link to="/funding" className={styles.btn}>View Campaigns</Link>
          </div>

          <div className={styles.card}>
            <h2>📖 Articles</h2>
            <p>Read curated articles on sustainability and environmental topics</p>
            <Link to="/articles" className={styles.btn}>Browse Articles</Link>
          </div>

          <div className={styles.card}>
            <h2>📅 Events</h2>
            <p>Discover and host events for community engagement</p>
            <Link to="/events" className={styles.btn}>View Events</Link>
          </div>
        </div>
      )}

      {/* Environmental News Section */}
      <div className={styles.newsSection}>
        <div className={styles.sectionHeader}>
          <h2>🌍 Environmental News & Updates</h2>
          <p>Stay informed about global sustainability challenges and opportunities</p>
        </div>
        
        <div className={styles.newsGrid}>
          {environmentalNews.map((news) => (
            <div key={news.id} className={styles.newsCard}>
              <div className={`${styles.newsCategoryBadge} ${styles[`category-${news.category.toLowerCase().replace(/\s+/g, '')}`]}`}>
                {news.category}
              </div>
              <h3>{news.headline}</h3>
              <p className={styles.newsSource}>📰 {news.source}</p>
              <div className={styles.newsFooter}>
                <span className={styles.newsDate}>{news.date}</span>
                <span className={`${styles.newsImpact} ${styles[`impact-${news.impact.toLowerCase().replace(/\s+/g, '')}`]}`}>
                  {news.impact}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SDG Goals Overview */}
      <div className={styles.sdgSection}>
        <div className={styles.sectionHeader}>
          <h2>🎯 UN Sustainable Development Goals</h2>
          <p>Aligned with global initiatives for a better future</p>
        </div>
        
        <div className={styles.sdgGrid}>
          {sdgFacts.map((sdg) => (
            <div key={sdg.id} className={styles.sdgCard} style={{ borderLeftColor: sdg.color }}>
              <span className={styles.sdgCardIcon}>{sdg.icon}</span>
              <h4>{sdg.title}</h4>
              <p>{sdg.fact}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
