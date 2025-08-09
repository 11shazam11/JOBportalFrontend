import React, { useState, useMemo } from 'react';
import JobCard from '../JobCard/JobCard';
import SearchFilters from '../SearchFilters/SearchFilters';
import styles from './Home.module.css';

const Home = ({ jobs, onJobSelect, appliedJobs }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [salaryFilter, setSalaryFilter] = useState('');

  // Memoized filtered jobs for better performance
  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           job.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesLocation = locationFilter === '' || 
                             job.location.toLowerCase().includes(locationFilter.toLowerCase());
      
      const matchesType = typeFilter === '' || job.type === typeFilter;
      
      const matchesSalary = salaryFilter === '' || job.salary.includes(salaryFilter);
      
      return matchesSearch && matchesLocation && matchesType && matchesSalary;
    });
  }, [jobs, searchTerm, locationFilter, typeFilter, salaryFilter]);

  const featuredJobs = filteredJobs.filter(job => job.featured);
  const regularJobs = filteredJobs.filter(job => !job.featured);

  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Find Your Perfect Job
            <span className={styles.heroTitleAccent}> Today</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Discover amazing opportunities from top companies around the world. 
            Your dream career is just one click away.
          </p>
          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>{jobs.length}+</span>
              <span className={styles.statLabel}>Active Jobs</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>500+</span>
              <span className={styles.statLabel}>Companies</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>10k+</span>
              <span className={styles.statLabel}>Success Stories</span>
            </div>
          </div>
        </div>
        <div className={styles.heroImage}>
          <img 
            src="https://images.pexels.com/photos/3184299/pexels-photo-3184299.jpeg?auto=compress&cs=tinysrgb&w=600" 
            alt="Professional working" 
            className={styles.heroImg}
          />
        </div>
      </section>

      {/* Search and Filters */}
      <SearchFilters 
        searchTerm={searchTerm}
        locationFilter={locationFilter}
        typeFilter={typeFilter}
        salaryFilter={salaryFilter}
        onSearchChange={setSearchTerm}
        onLocationChange={setLocationFilter}
        onTypeChange={setTypeFilter}
        onSalaryChange={setSalaryFilter}
        resultsCount={filteredJobs.length}
      />

      {/* Featured Jobs Section */}
      {featuredJobs.length > 0 && (
        <section className={styles.featuredSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>🌟 Featured Jobs</h2>
              <p className={styles.sectionSubtitle}>
                Hand-picked opportunities from top companies
              </p>
            </div>
            <div className={styles.jobGrid}>
              {featuredJobs.map(job => (
                <JobCard 
                  key={job.id} 
                  job={job} 
                  onSelect={() => onJobSelect(job)}
                  isApplied={appliedJobs.includes(job.id)}
                  featured={true}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Jobs Section */}
      <section className={styles.jobsSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>
              {searchTerm || locationFilter || typeFilter || salaryFilter 
                ? `Search Results (${filteredJobs.length})`
                : 'Latest Job Opportunities'
              }
            </h2>
            <p className={styles.sectionSubtitle}>
              {searchTerm || locationFilter || typeFilter || salaryFilter
                ? 'Filtered results based on your criteria'
                : 'Fresh opportunities added daily from leading companies'
              }
            </p>
          </div>
          
          {filteredJobs.length === 0 ? (
            <div className={styles.noResults}>
              <div className={styles.noResultsIcon}>🔍</div>
              <h3 className={styles.noResultsTitle}>No jobs found</h3>
              <p className={styles.noResultsText}>
                Try adjusting your search criteria or clearing some filters
              </p>
            </div>
          ) : (
            <div className={styles.jobGrid}>
              {regularJobs.map(job => (
                <JobCard 
                  key={job.id} 
                  job={job} 
                  onSelect={() => onJobSelect(job)}
                  isApplied={appliedJobs.includes(job.id)}
                  featured={false}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className={styles.newsletter}>
        <div className={styles.container}>
          <div className={styles.newsletterContent}>
            <h2 className={styles.newsletterTitle}>Stay Updated</h2>
            <p className={styles.newsletterSubtitle}>
              Get the latest job opportunities delivered to your inbox
            </p>
            <div className={styles.newsletterForm}>
              <input 
                type="email" 
                placeholder="Enter your email address"
                className={styles.newsletterInput}
              />
              <button className={styles.newsletterButton}>
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;