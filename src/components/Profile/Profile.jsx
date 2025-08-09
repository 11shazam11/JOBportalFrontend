import React, { useState } from 'react';
import styles from './Profile.module.css';

const Profile = ({ user, appliedJobs, onBack }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user.name,
    email: user.email,
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    bio: 'Passionate developer with 5+ years of experience building modern web applications.',
    skills: ['React', 'JavaScript', 'Node.js', 'Python', 'AWS'],
    experience: [
      {
        title: 'Senior Frontend Developer',
        company: 'Tech Solutions Inc.',
        period: '2021 - Present',
        description: 'Leading frontend development for enterprise applications.'
      },
      {
        title: 'Frontend Developer',
        company: 'StartupXYZ',
        period: '2019 - 2021',
        description: 'Developed responsive web applications using React and modern CSS.'
      }
    ]
  });

  const handleProfileUpdate = (field, value) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addSkill = (skill) => {
    if (skill && !profileData.skills.includes(skill)) {
      setProfileData(prev => ({
        ...prev,
        skills: [...prev.skills, skill]
      }));
    }
  };

  const removeSkill = (skillToRemove) => {
    setProfileData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }));
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '👤' },
    { id: 'applications', label: 'My Applications', icon: '📋' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  const renderOverview = () => (
    <div className={styles.overviewContent}>
      <div className={styles.profileHeader}>
        <div className={styles.avatarSection}>
          <div className={styles.avatar}>
            {user.name.charAt(0).toUpperCase()}
          </div>
          <button className={styles.uploadButton}>
            📸 Change Photo
          </button>
        </div>
        <div className={styles.profileInfo}>
          {isEditing ? (
            <div className={styles.editForm}>
              <input
                type="text"
                value={profileData.name}
                onChange={(e) => handleProfileUpdate('name', e.target.value)}
                className={styles.editInput}
              />
              <input
                type="email"
                value={profileData.email}
                onChange={(e) => handleProfileUpdate('email', e.target.value)}
                className={styles.editInput}
              />
              <input
                type="text"
                placeholder="Phone"
                value={profileData.phone}
                onChange={(e) => handleProfileUpdate('phone', e.target.value)}
                className={styles.editInput}
              />
              <input
                type="text"
                placeholder="Location"
                value={profileData.location}
                onChange={(e) => handleProfileUpdate('location', e.target.value)}
                className={styles.editInput}
              />
            </div>
          ) : (
            <>
              <h2 className={styles.profileName}>{profileData.name}</h2>
              <p className={styles.profileEmail}>{profileData.email}</p>
              <div className={styles.profileDetails}>
                <span className={styles.detail}>
                  📞 {profileData.phone}
                </span>
                <span className={styles.detail}>
                  📍 {profileData.location}
                </span>
              </div>
            </>
          )}
          <div className={styles.profileActions}>
            <button 
              onClick={() => setIsEditing(!isEditing)}
              className={styles.editButton}
            >
              {isEditing ? 'Save Changes' : 'Edit Profile'}
            </button>
            <button className={styles.downloadButton}>
              📄 Download CV
            </button>
          </div>
        </div>
      </div>

      <div className={styles.profileSections}>
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>About Me</h3>
          {isEditing ? (
            <textarea
              value={profileData.bio}
              onChange={(e) => handleProfileUpdate('bio', e.target.value)}
              className={styles.editTextarea}
              rows={4}
            />
          ) : (
            <p className={styles.bio}>{profileData.bio}</p>
          )}
        </div>

        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Skills</h3>
          <div className={styles.skillsContainer}>
            {profileData.skills.map((skill, index) => (
              <span key={index} className={styles.skill}>
                {skill}
                {isEditing && (
                  <button 
                    onClick={() => removeSkill(skill)}
                    className={styles.removeSkill}
                  >
                    ×
                  </button>
                )}
              </span>
            ))}
            {isEditing && (
              <input
                type="text"
                placeholder="Add skill..."
                className={styles.addSkillInput}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    addSkill(e.target.value);
                    e.target.value = '';
                  }
                }}
              />
            )}
          </div>
        </div>

        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Experience</h3>
          <div className={styles.experienceList}>
            {profileData.experience.map((exp, index) => (
              <div key={index} className={styles.experienceItem}>
                <div className={styles.expHeader}>
                  <h4 className={styles.expTitle}>{exp.title}</h4>
                  <span className={styles.expPeriod}>{exp.period}</span>
                </div>
                <p className={styles.expCompany}>{exp.company}</p>
                <p className={styles.expDescription}>{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderApplications = () => (
    <div className={styles.applicationsContent}>
      <div className={styles.applicationsHeader}>
        <h3 className={styles.sectionTitle}>My Job Applications</h3>
        <span className={styles.applicationCount}>
          {appliedJobs.length} application{appliedJobs.length !== 1 ? 's' : ''}
        </span>
      </div>
      
      {appliedJobs.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📋</div>
          <h4>No Applications Yet</h4>
          <p>Start exploring jobs and apply to opportunities that match your skills.</p>
          <button onClick={onBack} className={styles.exploreButton}>
            Explore Jobs
          </button>
        </div>
      ) : (
        <div className={styles.applicationsList}>
          {appliedJobs.map((job, index) => (
            <div key={job.id} className={styles.applicationItem}>
              <div className={styles.jobInfo}>
                <img 
                  src={job.logo} 
                  alt={`${job.company} logo`}
                  className={styles.jobLogo}
                />
                <div className={styles.jobDetails}>
                  <h4 className={styles.jobTitle}>{job.title}</h4>
                  <p className={styles.jobCompany}>{job.company}</p>
                  <div className={styles.jobMeta}>
                    <span>📍 {job.location}</span>
                    <span>💼 {job.type}</span>
                    <span>💰 {job.salary}</span>
                  </div>
                </div>
              </div>
              <div className={styles.applicationStatus}>
                <span className={styles.status}>
                  ⏳ Under Review
                </span>
                <span className={styles.appliedDate}>
                  Applied 2 days ago
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderSettings = () => (
    <div className={styles.settingsContent}>
      <div className={styles.settingsSection}>
        <h3 className={styles.sectionTitle}>Account Settings</h3>
        <div className={styles.settingItem}>
          <label className={styles.settingLabel}>
            <input type="checkbox" defaultChecked />
            Email notifications for new job matches
          </label>
        </div>
        <div className={styles.settingItem}>
          <label className={styles.settingLabel}>
            <input type="checkbox" defaultChecked />
            Weekly job digest
          </label>
        </div>
        <div className={styles.settingItem}>
          <label className={styles.settingLabel}>
            <input type="checkbox" />
            SMS notifications
          </label>
        </div>
      </div>

      <div className={styles.settingsSection}>
        <h3 className={styles.sectionTitle}>Privacy Settings</h3>
        <div className={styles.settingItem}>
          <label className={styles.settingLabel}>
            <input type="checkbox" defaultChecked />
            Make profile visible to recruiters
          </label>
        </div>
        <div className={styles.settingItem}>
          <label className={styles.settingLabel}>
            <input type="checkbox" defaultChecked />
            Show activity status
          </label>
        </div>
      </div>

      <div className={styles.settingsSection}>
        <h3 className={styles.sectionTitle}>Danger Zone</h3>
        <button className={styles.dangerButton}>
          🗑️ Delete Account
        </button>
      </div>
    </div>
  );

  return (
    <div className={styles.container}>
      <div className={styles.profileWrapper}>
        <div className={styles.profileHeader}>
          <button onClick={onBack} className={styles.backButton}>
            ← Back to Jobs
          </button>
          <h1 className={styles.pageTitle}>My Profile</h1>
        </div>

        <div className={styles.profileContent}>
          <div className={styles.sidebar}>
            <nav className={styles.tabNavigation}>
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`${styles.tabButton} ${activeTab === tab.id ? styles.activeTab : ''}`}
                >
                  <span className={styles.tabIcon}>{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </nav>
            
            <div className={styles.profileStats}>
              <div className={styles.stat}>
                <span className={styles.statNumber}>{appliedJobs.length}</span>
                <span className={styles.statLabel}>Applications</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNumber}>85%</span>
                <span className={styles.statLabel}>Profile Complete</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNumber}>12</span>
                <span className={styles.statLabel}>Skills</span>
              </div>
            </div>
          </div>

          <div className={styles.mainContent}>
            {activeTab === 'overview' && renderOverview()}
            {activeTab === 'applications' && renderApplications()}
            {activeTab === 'settings' && renderSettings()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;