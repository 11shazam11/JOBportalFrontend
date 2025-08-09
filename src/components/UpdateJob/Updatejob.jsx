import React, { useState } from 'react';
import styles from './Updatejob.module.css';

const UpdateJobModal = ({ job, open, onClose, onUpdate }) => {
  // Clone job for local edit
  const [formState, setFormState] = useState({ ...job });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle requirements as comma-separated string
  const handleRequirementsChange = (e) => {
    setFormState(prev => ({
      ...prev,
      requirements: e.target.value.split(',').map(req => req.trim())
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // You may need to adjust the endpoint if your prefix is /api/jobs/:id  
      const response = await fetch(`https://jobportalbackend-oc82.onrender.com/api/jobs/${job._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState)
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || 'Failed to update job');
      }
      const updatedJob = await response.json();
      onUpdate(updatedJob);
      onClose();
    } catch (err) {
      setError(err.message || 'Error updating job');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modal}>
        <h2>Update Job</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <label>
            Title:
            <input name="title" value={formState.title} onChange={handleChange} required />
          </label>
          <label>
            Company:
            <input name="company" value={formState.company} onChange={handleChange} required />
          </label>
          <label>
            Location:
            <input name="location" value={formState.location} onChange={handleChange} required />
          </label>
          <label>
            Type:
            <input name="type" value={formState.type} onChange={handleChange} required />
          </label>
          <label>
            Salary:
            <input name="salary" value={formState.salary} onChange={handleChange} required />
          </label>
          <label>
            Description:
            <textarea name="description" value={formState.description} onChange={handleChange} required />
          </label>
          <label>
            Requirements (comma separated):
            <input name="requirements" value={formState.requirements.join(', ')} onChange={handleRequirementsChange} required />
          </label>

          {error && <div className={styles.error}>{error}</div>}
          <div className={styles.actions}>
            <button type="button" onClick={onClose}>Cancel</button>
            <button type="submit" disabled={loading}>{loading ? 'Updating...' : 'Update'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateJobModal;
