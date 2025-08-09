import React from 'react';
import styles from './SearchFilters.module.css';

const SearchFilters = ({
  searchTerm,
  locationFilter,
  typeFilter,
  salaryFilter,
  onSearchChange,
  onLocationChange,
  onTypeChange,
  onSalaryChange,
  resultsCount
}) => {
  const clearAllFilters = () => {
    onSearchChange('');
    onLocationChange('');
    onTypeChange('');
    onSalaryChange('');
  };

  const hasFilters = searchTerm || locationFilter || typeFilter || salaryFilter;

  return (
    <section className={styles.filtersSection}>
      <div className={styles.container}>
        <div className={styles.filtersWrapper}>
          <div className={styles.searchRow}>
            <div className={styles.searchInput}>
              <div className={styles.searchIcon}>🔍</div>
              <input
                type="text"
                placeholder="Search jobs, companies, or keywords..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className={styles.input}
              />
            </div>
          </div>
          
          <div className={styles.filtersRow}>
            <div className={styles.filterGroup}>
              <div className={styles.locationInput}>
                <div className={styles.locationIcon}>📍</div>
                <input
                  type="text"
                  placeholder="Location"
                  value={locationFilter}
                  onChange={(e) => onLocationChange(e.target.value)}
                  className={styles.input}
                />
              </div>
            </div>

            <div className={styles.filterGroup}>
              <select
                value={typeFilter}
                onChange={(e) => onTypeChange(e.target.value)}
                className={styles.select}
              >
                <option value="">All Job Types</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Freelance">Freelance</option>
                <option value="Internship">Internship</option>
              </select>
            </div>

            <div className={styles.filterGroup}>
              <select
                value={salaryFilter}
                onChange={(e) => onSalaryChange(e.target.value)}
                className={styles.select}
              >
                <option value="">Salary Range</option>
                <option value="50,000">$50,000+</option>
                <option value="80,000">$80,000+</option>
                <option value="100,000">$100,000+</option>
                <option value="120,000">$120,000+</option>
                <option value="150,000">$150,000+</option>
              </select>
            </div>

            {hasFilters && (
              <button 
                onClick={clearAllFilters}
                className={styles.clearButton}
              >
                Clear All
              </button>
            )}
          </div>
        </div>

        {hasFilters && (
          <div className={styles.resultsInfo}>
            <span className={styles.resultsText}>
              {resultsCount} job{resultsCount !== 1 ? 's' : ''} found
            </span>
            {(searchTerm || locationFilter || typeFilter || salaryFilter) && (
              <div className={styles.activeFilters}>
                {searchTerm && (
                  <span className={styles.filterTag}>
                    Search: "{searchTerm}"
                    <button onClick={() => onSearchChange('')} className={styles.removeFilter}>×</button>
                  </span>
                )}
                {locationFilter && (
                  <span className={styles.filterTag}>
                    Location: "{locationFilter}"
                    <button onClick={() => onLocationChange('')} className={styles.removeFilter}>×</button>
                  </span>
                )}
                {typeFilter && (
                  <span className={styles.filterTag}>
                    Type: {typeFilter}
                    <button onClick={() => onTypeChange('')} className={styles.removeFilter}>×</button>
                  </span>
                )}
                {salaryFilter && (
                  <span className={styles.filterTag}>
                    Salary: ${salaryFilter}+
                    <button onClick={() => onSalaryChange('')} className={styles.removeFilter}>×</button>
                  </span>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default SearchFilters;