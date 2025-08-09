import React from 'react';
import styles from './JobCard.module.css';

const JobCard = ({ job, onSelect, isApplied, featured }) => {
  return (
    <div className={`${styles.jobCard} ${featured ? styles.featured : ''}`}>
      {featured && <div className={styles.featuredBadge}>⭐ Featured</div>}
      {isApplied && <div className={styles.appliedBadge}>✅ Applied</div>}
      
      <div className={styles.cardHeader}>
        <div className={styles.companyInfo}>
          <img 
            src={job.logo} 
            alt={`${job.company} logo`}
            className={styles.companyLogo}
          />
          <div className={styles.companyDetails}>
            <h3 className={styles.jobTitle}>{job.title}</h3>
            <p className={styles.companyName}>{job.company}</p>
          </div>
        </div>
        <div className={styles.jobType}>{job.type}</div>
      </div>

      <div className={styles.jobDetails}>
        <div className={styles.location}>
          <span className={styles.locationIcon}>📍</span>
          {job.location}
        </div>
        <div className={styles.salary}>
          <span className={styles.salaryIcon}>💰</span>
          {job.salary}
        </div>
        <div className={styles.posted}>
          <span className={styles.postedIcon}>🕒</span>
          {job.posted}
        </div>
      </div>

      <p className={styles.description}>
        {job.description.length > 120 
          ? `${job.description.substring(0, 120)}...`
          : job.description
        }
      </p>

      <div className={styles.requirements}>
        {job.requirements.slice(0, 3).map((req, index) => (
          <span key={index} className={styles.requirement}>
            {req}
          </span>
        ))}
        {job.requirements.length > 3 && (
          <span className={styles.moreRequirements}>
            +{job.requirements.length - 3} more
          </span>
        )}
      </div>

      <div className={styles.cardActions}>
        <button 
          className={styles.viewButton}
          onClick={onSelect}
        >
          View Details
        </button>
        <button 
          className={`${styles.applyButton} ${isApplied ? styles.applied : ''}`}
          onClick={onSelect}
          disabled={isApplied}
        >
          {isApplied ? 'Applied' : 'Quick Apply'}
        </button>
      </div>
    </div>
  );
};

export default JobCard;