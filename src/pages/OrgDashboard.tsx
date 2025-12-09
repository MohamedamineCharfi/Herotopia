import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import styles from '../styles/org-dashboard.module.css';
import { FiPlus, FiEdit, FiTrash2, FiUsers, FiTarget, FiDollarSign } from 'react-icons/fi';

interface OrgProject {
  id: string;
  title: string;
  status: 'draft' | 'open' | 'in-progress' | 'completed';
  participants: number;
  fundingGoal?: number;
  fundingCurrent?: number;
}

const mockOrgProjects: OrgProject[] = [
  {
    id: '1',
    title: 'Ocean Cleanup Initiative',
    status: 'in-progress',
    participants: 23,
    fundingGoal: 50000,
    fundingCurrent: 32000,
  },
  {
    id: '2',
    title: 'Marine Education Program',
    status: 'open',
    participants: 8,
    fundingGoal: 20000,
    fundingCurrent: 5000,
  },
];

export const OrgDashboard: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'members' | 'recruitment' | 'funding'>('overview');
  const [showCreateProject, setShowCreateProject] = useState(false);

  if (!user || (user.role !== 'ngo' && user.role !== 'company')) return null;

  const orgType = user.role === 'ngo' ? 'NGO' : 'Company';

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <h1>{orgType} Dashboard</h1>
        <p>Manage your organization and impact</p>
      </div>

      <div className={styles.tabs}>
        <button 
          className={`${styles.tab} ${activeTab === 'overview' ? styles.active : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          📊 Overview
        </button>
        <button 
          className={`${styles.tab} ${activeTab === 'projects' ? styles.active : ''}`}
          onClick={() => setActiveTab('projects')}
        >
          <FiTarget /> Projects
        </button>
        <button 
          className={`${styles.tab} ${activeTab === 'members' ? styles.active : ''}`}
          onClick={() => setActiveTab('members')}
        >
          <FiUsers /> Members
        </button>
        <button 
          className={`${styles.tab} ${activeTab === 'recruitment' ? styles.active : ''}`}
          onClick={() => setActiveTab('recruitment')}
        >
          👥 Recruitment
        </button>
        <button 
          className={`${styles.tab} ${activeTab === 'funding' ? styles.active : ''}`}
          onClick={() => setActiveTab('funding')}
        >
          <FiDollarSign /> Funding
        </button>
      </div>

      <div className={styles.content}>
        {activeTab === 'overview' && (
          <div className={styles.overviewSection}>
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <h3>Total Projects</h3>
                <p className={styles.statValue}>{mockOrgProjects.length}</p>
              </div>
              <div className={styles.statCard}>
                <h3>Active Members</h3>
                <p className={styles.statValue}>12</p>
              </div>
              <div className={styles.statCard}>
                <h3>Total Volunteers</h3>
                <p className={styles.statValue}>31</p>
              </div>
              <div className={styles.statCard}>
                <h3>Funding Raised</h3>
                <p className={styles.statValue}>$37,000</p>
              </div>
            </div>

            <div className={styles.recentActivity}>
              <h2>Recent Activity</h2>
              <div className={styles.activityList}>
                <div className={styles.activityItem}>
                  <span className={styles.icon}>✅</span>
                  <span>5 new volunteers joined Ocean Cleanup Initiative</span>
                  <span className={styles.time}>2 hours ago</span>
                </div>
                <div className={styles.activityItem}>
                  <span className={styles.icon}>💰</span>
                  <span>$2,500 donated to Marine Education Program</span>
                  <span className={styles.time}>4 hours ago</span>
                </div>
                <div className={styles.activityItem}>
                  <span className={styles.icon}>📝</span>
                  <span>New project "Beach Restoration" created</span>
                  <span className={styles.time}>1 day ago</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'projects' && (
          <div className={styles.projectsSection}>
            <div className={styles.projectsHeader}>
              <h2>Manage Projects</h2>
              <button 
                className={styles.createBtn}
                onClick={() => setShowCreateProject(!showCreateProject)}
              >
                <FiPlus /> New Project
              </button>
            </div>

            {showCreateProject && (
              <div className={styles.createForm}>
                <h3>Create New Project</h3>
                <input type="text" placeholder="Project Title" />
                <textarea placeholder="Project Description"></textarea>
                <input type="number" placeholder="Funding Goal (optional)" />
                <div className={styles.formActions}>
                  <button className={styles.submitBtn}>Create Project</button>
                  <button className={styles.cancelBtn} onClick={() => setShowCreateProject(false)}>Cancel</button>
                </div>
              </div>
            )}

            <div className={styles.projectsList}>
              {mockOrgProjects.map(project => (
                <div key={project.id} className={styles.projectCard}>
                  <div className={styles.projectInfo}>
                    <h3>{project.title}</h3>
                    <div className={styles.projectMeta}>
                      <span className={`${styles.status} ${styles[project.status === 'in-progress' ? 'inProgress' : project.status]}`}>{project.status}</span>
                      <span>👥 {project.participants} participants</span>
                    </div>
                  </div>
                  {project.fundingGoal && (
                    <div className={styles.fundingBar}>
                      <div className={styles.progress} style={{ width: `${(project.fundingCurrent! / project.fundingGoal) * 100}%` }}></div>
                      <p>${project.fundingCurrent} / ${project.fundingGoal}</p>
                    </div>
                  )}
                  <div className={styles.actions}>
                    <button className={styles.editBtn}><FiEdit /> Edit</button>
                    <button className={styles.deleteBtn}><FiTrash2 /> Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'members' && (
          <div className={styles.membersSection}>
            <h2>Organization Members</h2>
            <div className={styles.membersList}>
              {[
                { id: '1', name: 'John Smith', role: 'Founder', joinDate: '2024-01-15' },
                { id: '2', name: 'Jane Doe', role: 'Project Manager', joinDate: '2024-02-01' },
                { id: '3', name: 'Mike Johnson', role: 'Coordinator', joinDate: '2024-03-10' },
              ].map(member => (
                <div key={member.id} className={styles.memberCard}>
                  <div className={styles.memberInfo}>
                    <div className={styles.avatar}>{member.name.charAt(0)}</div>
                    <div>
                      <h4>{member.name}</h4>
                      <p>{member.role}</p>
                      <small>Joined {member.joinDate}</small>
                    </div>
                  </div>
                  <div className={styles.memberActions}>
                    <button>Edit</button>
                    <button>Remove</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'recruitment' && (
          <div className={styles.recruitmentSection}>
            <h2>Recruitment Dashboard</h2>
            <p>Find and recruit volunteers and activists for your projects</p>
            <div className={styles.recruitmentGrid}>
              <div className={styles.recruitCard}>
                <h3>📋 Browse Volunteers</h3>
                <p>View profiles of interested volunteers</p>
                <button>Browse Pool</button>
              </div>
              <div className={styles.recruitCard}>
                <h3>📢 Create Opportunities</h3>
                <p>Post volunteer opportunities for your projects</p>
                <button>Post Opportunity</button>
              </div>
              <div className={styles.recruitCard}>
                <h3>💬 Manage Applications</h3>
                <p>Review and respond to volunteer applications</p>
                <button>View Applications</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'funding' && (
          <div className={styles.fundingSection}>
            <h2>Funding & Campaigns</h2>
            <div className={styles.fundingOverview}>
              <div className={styles.fundingCard}>
                <h3>Total Raised</h3>
                <p className={styles.fundingAmount}>$37,000</p>
                <p className={styles.fundingTarget}>Target: $100,000</p>
              </div>
              <div className={styles.fundingCard}>
                <h3>Active Campaigns</h3>
                <p className={styles.fundingAmount}>2</p>
                <p className={styles.fundingTarget}>Across all projects</p>
              </div>
            </div>
            <div className={styles.campaigns}>
              {mockOrgProjects.filter(p => p.fundingGoal).map(project => (
                <div key={project.id} className={styles.campaignCard}>
                  <h4>{project.title}</h4>
                  <div className={styles.campaignProgress}>
                    <div className={styles.progressBar}>
                      <div className={styles.filled} style={{ width: `${(project.fundingCurrent! / project.fundingGoal!) * 100}%` }}></div>
                    </div>
                    <p>${project.fundingCurrent} of ${project.fundingGoal} (${project.fundingGoal! - project.fundingCurrent!} to go)</p>
                  </div>
                  <button>View Campaign</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
