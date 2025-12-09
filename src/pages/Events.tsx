import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import styles from '../styles/events.module.css';
import { FiCalendar, FiMapPin, FiUsers, FiSearch } from 'react-icons/fi';

// Events from NGOs and Companies
const upcomingEvents = [
  {
    id: 1,
    title: 'Climate Action Workshop',
    organizer: 'Green Future NGO',
    date: '2024-12-15',
    time: '14:00',
    location: 'Tunis, Tunisia',
    type: 'Workshop',
    category: 'Climate',
    attendees: 45,
    description: 'Learn actionable strategies for reducing carbon footprint in your community. This hands-on workshop covers practical steps for individuals and organizations.',
  },
  {
    id: 2,
    title: 'Ocean Cleanup Drive',
    organizer: 'Clean Waters Initiative',
    date: '2024-12-18',
    time: '09:00',
    location: 'Coastal Areas, Tunisia',
    type: 'Community Action',
    category: 'Ocean',
    attendees: 120,
    description: 'Join us for a comprehensive coastal cleanup and marine conservation effort. Help protect our oceans and marine life.',
  },
  {
    id: 3,
    title: 'Renewable Energy Conference',
    organizer: 'SolarTech Company',
    date: '2024-12-22',
    time: '10:00',
    location: 'Conference Center, Tunis',
    type: 'Conference',
    category: 'Energy',
    attendees: 200,
    description: 'Explore the latest innovations in renewable energy technology. Connect with industry leaders and innovators.',
  },
  {
    id: 4,
    title: 'Community Garden Kickoff',
    organizer: 'Urban Agriculture Initiative',
    date: '2024-12-20',
    time: '15:30',
    location: 'Downtown Tunis',
    type: 'Community Action',
    category: 'Agriculture',
    attendees: 60,
    description: 'Help establish a new community garden and learn sustainable farming practices. Perfect for beginners and experienced gardeners.',
  },
  {
    id: 5,
    title: 'Youth Sustainability Summit',
    organizer: 'Green Vibe Tunisia',
    date: '2024-12-25',
    time: '11:00',
    location: 'Virtual & In-person',
    type: 'Summit',
    category: 'Education',
    attendees: 500,
    description: 'Connect with young leaders working on sustainability projects across the region. Share ideas and collaborate on solutions.',
  },
  {
    id: 6,
    title: 'Water Conservation Webinar',
    organizer: 'H2O Future',
    date: '2024-12-28',
    time: '16:00',
    location: 'Online',
    type: 'Webinar',
    category: 'Water',
    attendees: 150,
    description: 'Learn about water conservation techniques and sustainable water management solutions.',
  },
];

export const Events: React.FC = () => {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<typeof upcomingEvents[0] | null>(null);

  if (!user) return null;

  const categories = Array.from(new Set(upcomingEvents.map(event => event.category)));
  
  const filteredEvents = upcomingEvents.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.organizer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className={styles.eventsPage}>
      <div className={styles.header}>
        <h1>📅 Upcoming Events & Activities</h1>
        <p>Join events from NGOs and companies near you</p>
      </div>

      <div className={styles.filterSection}>
        <div className={styles.searchBox}>
          <FiSearch size={20} />
          <input
            type="text"
            placeholder="Search events..."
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

      <div className={styles.eventsContainer}>
        {filteredEvents.map((event) => {
          const eventDate = new Date(event.date);
          const day = eventDate.toLocaleDateString('en-US', { weekday: 'short' });
          const date = eventDate.getDate();
          const month = eventDate.toLocaleDateString('en-US', { month: 'short' });
          
          return (
            <div key={event.id} className={styles.eventCard}>
              <div className={styles.eventDate}>
                <div className={styles.dateDay}>{day}</div>
                <div className={styles.dateNumber}>{date}</div>
                <div className={styles.dateMonth}>{month}</div>
              </div>
              
              <div className={styles.eventContent}>
                <div className={styles.eventType}>{event.type}</div>
                <h4>{event.title}</h4>
                <p className={styles.eventOrganizer}>🏢 {event.organizer}</p>
                <p className={styles.eventDescription}>{event.description}</p>
                
                <div className={styles.eventDetails}>
                  <span className={styles.eventMeta}>
                    <FiCalendar size={14} /> {event.time}
                  </span>
                  <span className={styles.eventMeta}>
                    <FiMapPin size={14} /> {event.location}
                  </span>
                  <span className={styles.eventAttendees}>
                    <FiUsers size={14} /> {event.attendees} attending
                  </span>
                </div>
                
                <button className={styles.eventBtn} onClick={() => setSelectedEvent(event)}>
                  View Details & Register
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredEvents.length === 0 && (
        <div className={styles.noResults}>
          <p>No events found matching your search.</p>
        </div>
      )}

      {/* Event Details Modal */}
      {selectedEvent && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <button
              className={styles.closeBtn}
              onClick={() => setSelectedEvent(null)}
            >
              ✕
            </button>
            <h2>{selectedEvent.title}</h2>
            <div className={styles.modalBody}>
              <section>
                <h3>Event Details</h3>
                <dl>
                  <dt>Date & Time</dt>
                  <dd>{new Date(selectedEvent.date).toLocaleDateString()} at {selectedEvent.time}</dd>
                  <dt>Location</dt>
                  <dd>{selectedEvent.location}</dd>
                  <dt>Organizer</dt>
                  <dd>{selectedEvent.organizer}</dd>
                  <dt>Type</dt>
                  <dd>{selectedEvent.type}</dd>
                  <dt>Attendees</dt>
                  <dd>{selectedEvent.attendees} people registered</dd>
                </dl>
              </section>
              <section>
                <h3>About</h3>
                <p>{selectedEvent.description}</p>
              </section>
            </div>
            <div className={styles.modalActions}>
              <button className={styles.registerBtn}>Register for Event</button>
              <button className={styles.closeModalBtn} onClick={() => setSelectedEvent(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
