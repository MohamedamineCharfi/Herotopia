import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import styles from '../styles/articles.module.css';
import { FiExternalLink, FiSearch } from 'react-icons/fi';

// UN Articles (connected to UN resources)
const unArticles = [
  {
    id: 1,
    title: 'Climate Change: The Urgent Call for Action',
    excerpt: 'Understanding the science behind climate change and what we can do individually and collectively.',
    source: 'UN Climate Action',
    date: '2024-12-01',
    readTime: '8 min',
    url: 'https://www.un.org/en/climatechange',
    category: 'Climate',
    content: 'Climate change is one of the most pressing challenges of our time. Rising global temperatures are causing devastating impacts on our environment, economies, and societies. This comprehensive guide explores the science of climate change, its causes, and the urgent actions needed to limit warming to 1.5°C.',
  },
  {
    id: 2,
    title: 'Sustainable Development Goals Explained',
    excerpt: 'A comprehensive guide to the 17 SDGs and how they guide global efforts toward sustainable development.',
    source: 'UN SDGS',
    date: '2024-11-28',
    readTime: '12 min',
    url: 'https://www.un.org/sustainabledevelopment',
    category: 'Development',
    content: 'The Sustainable Development Goals are a universal call to action to end poverty, protect the planet, and ensure peace and prosperity. These 17 interconnected goals represent a shared blueprint for a better and more sustainable future for all.',
  },
  {
    id: 3,
    title: 'Water: A Critical Resource for Our Future',
    excerpt: 'The role of water conservation in achieving SDG 6 and ensuring clean water for all.',
    source: 'UN Water',
    date: '2024-11-25',
    readTime: '6 min',
    url: 'https://www.un.org/water',
    category: 'Water',
    content: 'Access to clean water and sanitation is a human right essential for health and dignity. Yet 2 billion people lack safe drinking water. This article explores strategies for water conservation, treatment innovations, and community-based solutions.',
  },
  {
    id: 4,
    title: 'Biodiversity Loss: What We Need to Know',
    excerpt: 'Exploring the causes and impacts of biodiversity loss and solutions for protection.',
    source: 'UN Biodiversity',
    date: '2024-11-20',
    readTime: '10 min',
    url: 'https://www.unep.org',
    category: 'Biodiversity',
    content: 'Our planet is experiencing an unprecedented loss of biodiversity. Species extinction rates are hundreds of times higher than natural background rates. This article examines the causes of biodiversity loss and effective conservation strategies.',
  },
  {
    id: 5,
    title: 'Renewable Energy Revolution',
    excerpt: 'How renewable energy is transforming the global energy landscape and combating climate change.',
    source: 'UN Energy',
    date: '2024-11-18',
    readTime: '9 min',
    url: 'https://www.un.org/energy',
    category: 'Energy',
    content: 'The transition to renewable energy is accelerating worldwide. Solar, wind, and other clean energy sources are becoming increasingly cost-competitive. Discover how this energy revolution is reshaping our future.',
  },
  {
    id: 6,
    title: 'Circular Economy: Rethinking Production and Consumption',
    excerpt: 'Moving from linear to circular models to reduce waste and environmental impact.',
    source: 'UN Environment Programme',
    date: '2024-11-15',
    readTime: '11 min',
    url: 'https://www.unep.org',
    category: 'Economy',
    content: 'The circular economy offers a sustainable alternative to our linear take-make-dispose model. By designing out waste and keeping products in use longer, we can reduce environmental impact while creating economic opportunities.',
  },
];

export const Articles: React.FC = () => {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  if (!user) return null;

  const categories = Array.from(new Set(unArticles.map(article => article.category)));
  
  const filteredArticles = unArticles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className={styles.articlesPage}>
      <div className={styles.header}>
        <h1>📖 Educational Articles</h1>
        <p>Read curated articles from UN and sustainability experts</p>
      </div>

      <div className={styles.filterSection}>
        <div className={styles.searchBox}>
          <FiSearch size={20} />
          <input
            type="text"
            placeholder="Search articles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        <div className={styles.categoryFilter}>
          <button
            className={`${styles.categoryBtn} ${!selectedCategory ? styles.active : ''}`}
            onClick={() => setSelectedCategory(null)}
          >
            All
          </button>
          {categories.map(category => (
            <button
              key={category}
              className={`${styles.categoryBtn} ${selectedCategory === category ? styles.active : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.articlesGrid}>
        {filteredArticles.map((article) => (
          <a key={article.id} href={article.url} target="_blank" rel="noopener noreferrer" className={styles.articleCard}>
            <div className={styles.articleBadge}>{article.category}</div>
            <h3>{article.title}</h3>
            <p className={styles.articleExcerpt}>{article.excerpt}</p>
            <p className={styles.articleContent}>{article.content}</p>
            <div className={styles.articleMeta}>
              <span className={styles.articleSource}>{article.source}</span>
              <span className={styles.articleReadTime}>{article.readTime}</span>
            </div>
            <div className={styles.articleFooter}>
              <span className={styles.articleDate}>{new Date(article.date).toLocaleDateString()}</span>
              <FiExternalLink size={16} className={styles.externalIcon} />
            </div>
          </a>
        ))}
      </div>

      {filteredArticles.length === 0 && (
        <div className={styles.noResults}>
          <p>No articles found matching your search.</p>
        </div>
      )}
    </div>
  );
};
