import React, { useState } from 'react';
import styles from './PostJob.module.css';

const PostJob = ({ onJobPost, onCancel }) => {
  const [jobData, setJobData] = useState({
    title: '',
    company: '',
    location: '',
    type: 'Full-time',
    salary: '',
    description: '',
    requirements: ['']
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setJobData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleRequirementChange = (index, value) => {
    const newRequirements = [...jobData.requirements];
    newRequirements[index] = value;
    setJobData(prev => ({
      ...prev,
      requirements: newRequirements
    }));
  };

  const addRequirement = () => {
    setJobData(prev => ({
      ...prev,
      requirements: [...prev.requirements, '']
    }));
  };

  const removeRequirement = (index) => {
    if (jobData.requirements.length > 1) {
      const newRequirements = jobData.requirements.filter((_, i) => i !== index);
      setJobData(prev => ({
        ...prev,
        requirements: newRequirements
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!jobData.title.trim()) {
      newErrors.title = 'Job title is required';
    }

    if (!jobData.company.trim()) {
      newErrors.company = 'Company name is required';
    }

    if (!jobData.location.trim()) {
      newErrors.location = 'Location is required';
    }

    if (!jobData.salary.trim()) {
      newErrors.salary = 'Salary range is required';
    }

    if (!jobData.description.trim()) {
      newErrors.description = 'Job description is required';
    } else if (jobData.description.trim().length < 100) {
      newErrors.description = 'Job description must be at least 100 characters';
    }

    const validRequirements = jobData.requirements.filter(req => req.trim());
    if (validRequirements.length === 0) {
      newErrors.requirements = 'At least one requirement is needed';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let jdata = null;

    if (validateForm()) {
      const filteredRequirements = jobData.requirements.filter(req => req.trim());
      const finalJobData = {
        ...jobData,
        requirements: filteredRequirements
      };
      
      //create a new job
      try{
        const response = await fetch("https://jobportalbackend-oc82.onrender.com/api/jobs/postjob", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(finalJobData)
        });

        if (response.ok) {
          const newJob = await response.json();
          jdata = newJob;
        } else {
          const errorData = await response.json();
          setErrors(prev => ({
            ...prev,
            api: errorData.message || "Failed to create job"
          }));
        }
      } catch (error) {
        setErrors(prev => ({
          ...prev,
          api: "An error occurred while posting the job"
        }));
      }finally{
        onJobPost(jdata);
      }
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.postJobWrapper}>
        <div className={styles.header}>
          <h1 className={styles.title}>Post a New Job</h1>
          <p className={styles.subtitle}>
            Fill in the details below to post your job opportunity and reach talented candidates
          </p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formSection}>
            <h2 className={styles.sectionTitle}>Job Information</h2>
            
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="title" className={styles.label}>
                  Job Title *
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={jobData.title}
                  onChange={handleInputChange}
                  className={`${styles.input} ${errors.title ? styles.inputError : ''}`}
                  placeholder="e.g. Senior Frontend Developer"
                />
                {errors.title && <span className={styles.error}>{errors.title}</span>}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="company" className={styles.label}>
                  Company Name *
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={jobData.company}
                  onChange={handleInputChange}
                  className={`${styles.input} ${errors.company ? styles.inputError : ''}`}
                  placeholder="e.g. TechCorp Solutions"
                />
                {errors.company && <span className={styles.error}>{errors.company}</span>}
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="location" className={styles.label}>
                  Location *
                </label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={jobData.location}
                  onChange={handleInputChange}
                  className={`${styles.input} ${errors.location ? styles.inputError : ''}`}
                  placeholder="e.g. San Francisco, CA or Remote"
                />
                {errors.location && <span className={styles.error}>{errors.location}</span>}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="type" className={styles.label}>
                  Job Type *
                </label>
                <select
                  id="type"
                  name="type"
                  value={jobData.type}
                  onChange={handleInputChange}
                  className={styles.select}
                >
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Freelance">Freelance</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="salary" className={styles.label}>
                Salary Range *
              </label>
              <input
                type="text"
                id="salary"
                name="salary"
                value={jobData.salary}
                onChange={handleInputChange}
                className={`${styles.input} ${errors.salary ? styles.inputError : ''}`}
                placeholder="e.g. $80,000 - $120,000"
              />
              {errors.salary && <span className={styles.error}>{errors.salary}</span>}
            </div>
          </div>

          <div className={styles.formSection}>
            <h2 className={styles.sectionTitle}>Job Description</h2>
            
            <div className={styles.formGroup}>
              <label htmlFor="description" className={styles.label}>
                Job Description *
                <span className={styles.characterCount}>
                  {jobData.description.length}/500 characters
                </span>
              </label>
              <textarea
                id="description"
                name="description"
                value={jobData.description}
                onChange={handleInputChange}
                className={`${styles.textarea} ${errors.description ? styles.inputError : ''}`}
                placeholder="Describe the role, responsibilities, and what makes this opportunity exciting..."
                rows={6}
                maxLength={500}
              />
              {errors.description && <span className={styles.error}>{errors.description}</span>}
            </div>
          </div>

          <div className={styles.formSection}>
            <h2 className={styles.sectionTitle}>Requirements</h2>
            
            <div className={styles.requirementsSection}>
              {jobData.requirements.map((requirement, index) => (
                <div key={index} className={styles.requirementRow}>
                  <div className={styles.formGroup} style={{ flex: 1 }}>
                    <input
                      type="text"
                      value={requirement}
                      onChange={(e) => handleRequirementChange(index, e.target.value)}
                      className={styles.input}
                      placeholder={`Requirement ${index + 1}`}
                    />
                  </div>
                  {jobData.requirements.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeRequirement(index)}
                      className={styles.removeButton}
                      title="Remove requirement"
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
              
              {errors.requirements && <span className={styles.error}>{errors.requirements}</span>}
              
              <button
                type="button"
                onClick={addRequirement}
                className={styles.addButton}
              >
                + Add Another Requirement
              </button>
            </div>
          </div>

          <div className={styles.formActions}>
            <button
              type="button"
              onClick={onCancel}
              className={styles.cancelButton}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={styles.submitButton}
            >
              Post Job
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostJob;