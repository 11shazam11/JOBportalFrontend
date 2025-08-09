// import React, { useState } from 'react';
// import styles from './JobDetails.module.css';

// const JobDetails = ({ job, onBack, onApply, isApplied, user }) => {
//   const [showApplicationForm, setShowApplicationForm] = useState(false);
//   const [applicationData, setApplicationData] = useState({
//     coverLetter: '',
//     resume: null
//   });

//   if (!job) {
//     return (
//       <div className={styles.container}>
//         <div className={styles.error}>
//           <h2>Job not found</h2>
//           <button onClick={onBack} className={styles.backButton}>
//             Go Back
//           </button>
//         </div>
//       </div>
//     );
//   }

//   const handleApply = () => {
//     if (!user) {
//       alert('Please log in to apply for this job.');
//       return;
//     }

//     if (isApplied) {
//       return;
//     }

//     setShowApplicationForm(true);
//   };

//   const submitApplication = async (e) => {
//     e.preventDefault();
//     try{
//       const formData = new FormData();
//       formData.append('resume', applicationData.resume);
//       formData.append('coverLetter', applicationData.coverLetter);
//       formData.append('job', job._id);
//       formData.append('applicant', user.userId);
//       console.log(job._id, user.userId);
//       const response = await fetch('https://jobportalbackend-oc82.onrender.com/api/applications/apply', {
//         method: 'POST',
//         body: formData
//       });

//       if (!response.ok) {
//         throw new Error('Failed to submit application');
//       }
//     }catch(error){
//       console.error("Error submitting application:", error);
//     }finally{
//       setShowApplicationForm(false);
//       alert('Application submitted successfully!');
//       onApply(job.id);
//     }
//   };

//   return (
//     <div className={styles.container}>
//       <div className={styles.jobDetailsWrapper}>
//         <button onClick={onBack} className={styles.backButton}>
//           ← Back to Jobs
//         </button>

//         <div className={styles.jobHeader}>
//           <div className={styles.companySection}>
//             <img 
//               src={job.logo} 
//               alt={`${job.company} logo`}
//               className={styles.companyLogo}
//             />
//             <div className={styles.headerInfo}>
//               <h1 className={styles.jobTitle}>{job.title}</h1>
//               <h2 className={styles.companyName}>{job.company}</h2>
//               <div className={styles.jobMeta}>
//                 <span className={styles.metaItem}>
//                   <span className={styles.metaIcon}>📍</span>
//                   {job.location}
//                 </span>
//                 <span className={styles.metaItem}>
//                   <span className={styles.metaIcon}>💼</span>
//                   {job.type}
//                 </span>
//                 <span className={styles.metaItem}>
//                   <span className={styles.metaIcon}>💰</span>
//                   {job.salary}
//                 </span>
//                 <span className={styles.metaItem}>
//                   <span className={styles.metaIcon}>🕒</span>
//                   Posted {job.posted}
//                 </span>
//               </div>
//             </div>
//           </div>

//           <div className={styles.actionButtons}>
//             <button 
//               className={`${styles.applyButton} ${isApplied ? styles.applied : ''}`}
//               onClick={handleApply}
//               disabled={isApplied}
//             >
//               {isApplied ? '✅ Applied' : '🚀 Apply Now'}
//             </button>
//             <button className={styles.saveButton}>
//               🔖 Save Job
//             </button>
//             <button className={styles.shareButton}>
//               📤 Share
//             </button>
//           </div>
//         </div>

//         <div className={styles.jobContent}>
//           <div className={styles.mainContent}>
//             <section className={styles.section}>
//               <h3 className={styles.sectionTitle}>Job Description</h3>
//               <div className={styles.description}>
//                 <p>{job.description}</p>
//                 <p>
//                   We are looking for a talented professional to join our growing team. 
//                   This is an excellent opportunity to work with cutting-edge technologies 
//                   and contribute to meaningful projects that impact thousands of users.
//                 </p>
//                 <p>
//                   You will collaborate with cross-functional teams including design, 
//                   product management, and engineering to deliver high-quality solutions. 
//                   We value innovation, continuous learning, and work-life balance.
//                 </p>
//               </div>
//             </section>

//             <section className={styles.section}>
//               <h3 className={styles.sectionTitle}>Requirements</h3>
//               <ul className={styles.requirementsList}>
//                 {job.requirements.map((req, index) => (
//                   <li key={index} className={styles.requirementItem}>
//                     <span className={styles.checkmark}>✓</span>
//                     {req}
//                   </li>
//                 ))}
//               </ul>
//             </section>

//             <section className={styles.section}>
//               <h3 className={styles.sectionTitle}>What We Offer</h3>
//               <ul className={styles.benefitsList}>
//                 <li className={styles.benefitItem}>
//                   <span className={styles.benefitIcon}>🏥</span>
//                   <div>
//                     <h4>Health & Wellness</h4>
//                     <p>Comprehensive health, dental, and vision insurance</p>
//                   </div>
//                 </li>
//                 <li className={styles.benefitItem}>
//                   <span className={styles.benefitIcon}>🏠</span>
//                   <div>
//                     <h4>Remote Work</h4>
//                     <p>Flexible remote work options and modern equipment</p>
//                   </div>
//                 </li>
//                 <li className={styles.benefitItem}>
//                   <span className={styles.benefitIcon}>📚</span>
//                   <div>
//                     <h4>Learning & Development</h4>
//                     <p>Annual learning budget and conference attendance</p>
//                   </div>
//                 </li>
//                 <li className={styles.benefitItem}>
//                   <span className={styles.benefitIcon}>🌴</span>
//                   <div>
//                     <h4>Time Off</h4>
//                     <p>Generous PTO and sabbatical opportunities</p>
//                   </div>
//                 </li>
//               </ul>
//             </section>
//           </div>

//           <div className={styles.sidebar}>
//             <div className={styles.sidebarCard}>
//               <h3 className={styles.cardTitle}>Job Overview</h3>
//               <div className={styles.overviewItems}>
//                 <div className={styles.overviewItem}>
//                   <span className={styles.overviewLabel}>Job Type</span>
//                   <span className={styles.overviewValue}>{job.type}</span>
//                 </div>
//                 <div className={styles.overviewItem}>
//                   <span className={styles.overviewLabel}>Experience</span>
//                   <span className={styles.overviewValue}>3-5 years</span>
//                 </div>
//                 <div className={styles.overviewItem}>
//                   <span className={styles.overviewLabel}>Industry</span>
//                   <span className={styles.overviewValue}>Technology</span>
//                 </div>
//                 <div className={styles.overviewItem}>
//                   <span className={styles.overviewLabel}>Team Size</span>
//                   <span className={styles.overviewValue}>10-50 people</span>
//                 </div>
//               </div>
//             </div>

//             <div className={styles.sidebarCard}>
//               <h3 className={styles.cardTitle}>Company Info</h3>
//               <div className={styles.companyInfo}>
//                 <img 
//                   src={job.logo} 
//                   alt={`${job.company} logo`}
//                   className={styles.sidebarCompanyLogo}
//                 />
//                 <div>
//                   <h4 className={styles.sidebarCompanyName}>{job.company}</h4>
//                   <p className={styles.companyDescription}>
//                     Leading technology company focused on innovative solutions 
//                     and exceptional user experiences.
//                   </p>
//                   <div className={styles.companyStats}>
//                     <div className={styles.companyStat}>
//                       <span className={styles.statNumber}>500+</span>
//                       <span className={styles.statLabel}>Employees</span>
//                     </div>
//                     <div className={styles.companyStat}>
//                       <span className={styles.statNumber}>2015</span>
//                       <span className={styles.statLabel}>Founded</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className={styles.sidebarCard}>
//               <h3 className={styles.cardTitle}>Similar Jobs</h3>
//               <div className={styles.similarJobs}>
//                 <div className={styles.similarJob}>
//                   <h4>Frontend Developer</h4>
//                   <p>TechStart Inc.</p>
//                   <span className={styles.similarJobSalary}>$95k - $120k</span>
//                 </div>
//                 <div className={styles.similarJob}>
//                   <h4>React Developer</h4>
//                   <p>Innovation Labs</p>
//                   <span className={styles.similarJobSalary}>$100k - $130k</span>
//                 </div>
//                 <div className={styles.similarJob}>
//                   <h4>UI Developer</h4>
//                   <p>Design Systems Co.</p>
//                   <span className={styles.similarJobSalary}>$90k - $115k</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Application Form Modal */}
//       {showApplicationForm && (
//         <div className={styles.modal}>
//           <div className={styles.modalContent}>
//             <div className={styles.modalHeader}>
//               <h2>Apply for {job.title}</h2>
//               <button 
//                 className={styles.closeModal}
//                 onClick={() => setShowApplicationForm(false)}
//               >
//                 ×
//               </button>
//             </div>
//             <form onSubmit={submitApplication} className={styles.applicationForm}>
//               <div className={styles.formGroup}>
//                 <label htmlFor="coverLetter">Cover Letter</label>
//                 <textarea
//                   id="coverLetter"
//                   rows={6}
//                   placeholder="Tell us why you're interested in this role..."
//                   value={applicationData.coverLetter}
//                   onChange={(e) => setApplicationData({...applicationData, coverLetter: e.target.value})}
//                   required
//                 />
//               </div>
//               <div className={styles.formGroup}>
//                 <label htmlFor="resume">Resume (Optional)</label>
//                 <input
//                   type="file"
//                   id="resume"
//                   accept=".pdf,.doc,.docx"
//                   onChange={(e) => setApplicationData({...applicationData, resume: e.target.files[0]})}
//                 />
//                 <small>Supported formats: PDF, DOC, DOCX (Max 5MB)</small>
//               </div>
//               <div className={styles.formActions}>
//                 <button type="button" onClick={() => setShowApplicationForm(false)} className={styles.cancelButton}>
//                   Cancel
//                 </button>
//                 <button type="submit" className={styles.submitButton}>
//                   Submit Application
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default JobDetails;
import React, { useEffect, useState } from 'react';
import styles from './JobDetails.module.css';
import UpdateJobModal from '../UpdateJob/Updatejob'; // <-- new component for updating

const JobDetails = ({ job, onBack, onApply, isApplied, user, onJobUpdated, onJobDeleted }) => {
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [applicationData, setApplicationData] = useState({
    coverLetter: '',
    resume: null
  });
  const [isOwner, setIsOwner] = useState(false);

  if (!job) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>
          <h2>Job not found</h2>
          <button onClick={onBack} className={styles.backButton}>
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // ✅ Determines if current user is job owner
  useEffect(() => {
    setIsOwner(
      user &&
      (job.postedBy === user.userId ||
        (job.postedBy &&
          job.postedBy.toString() === user.userId))
    );
  }, []);
  

  const handleApply = () => {
    if (!user) {
      alert('Please log in to apply for this job.');
      return;
    }
    if (isApplied) return;
    setShowApplicationForm(true);
  };

  const submitApplication = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('resume', applicationData.resume);
      formData.append('coverLetter', applicationData.coverLetter);
      formData.append('job', job._id);
      formData.append('applicant', user.userId);

      const response = await fetch('https://jobportalbackend-oc82.onrender.com/api/applications/apply', {
        method: 'POST',
        body: formData
      });

      if (!response.ok) throw new Error('Failed to submit application');
    } catch (error) {
      console.error('Error submitting application:', error);
    } finally {
      setShowApplicationForm(false);
      alert('Application submitted successfully!');
      onApply(job.id);
    }
  };

  // ✅ DELETE job handler
  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      try {
        const res = await fetch(`https://jobportalbackend-oc82.onrender.com/api/jobs/${job._id}`, {
          method: 'DELETE'
        });
        if (!res.ok) throw new Error('Failed to delete job');
        alert('Job deleted!');
        if (onJobDeleted) onJobDeleted(job._id);
        onBack();
      } catch (err) {
        alert(err.message || 'Error deleting job');
      }
    }
  };

  // ✅ Called when UpdateJobModal saves changes successfully
  const handleJobUpdate = (updatedJob) => {
    if (onJobUpdated) onJobUpdated(updatedJob);
  };

  return (
    <div className={styles.container}>
      <div className={styles.jobDetailsWrapper}>
        <button onClick={onBack} className={styles.backButton}>
          ← Back to Jobs
        </button>

        <div className={styles.jobHeader}>
          <div className={styles.companySection}>
            <img
              src={job.logo}
              alt={`${job.company} logo`}
              className={styles.companyLogo}
            />
            <div className={styles.headerInfo}>
              <h1 className={styles.jobTitle}>{job.title}</h1>
              <h2 className={styles.companyName}>{job.company}</h2>
              <div className={styles.jobMeta}>
                <span className={styles.metaItem}>📍 {job.location}</span>
                <span className={styles.metaItem}>💼 {job.type}</span>
                <span className={styles.metaItem}>💰 {job.salary}</span>
                <span className={styles.metaItem}>🕒 Posted {job.posted}</span>
              </div>
            </div>
          </div>

          <div className={styles.actionButtons}>
            <button
              className={`${styles.applyButton} ${isApplied ? styles.applied : ''}`}
              onClick={handleApply}
              disabled={isApplied}
            >
              {isApplied ? '✅ Applied' : '🚀 Apply Now'}
            </button>
            <button className={styles.saveButton}>🔖 Save Job</button>
            <button className={styles.shareButton}>📤 Share</button>

            {/* ✅ Owner buttons */}
            {isOwner && (
              <>
                <button
                  className={styles.updateButton}
                  onClick={() => setShowUpdateModal(true)}
                >
                  ✏️ Update
                </button>
                <button
                  className={styles.deleteButton}
                  onClick={handleDelete}
                >
                  🗑 Delete
                </button>
              </>
            )}
          </div>
        </div>

        {/* Main Job Description */}
        <div className={styles.jobContent}>
          <div className={styles.mainContent}>
            <section className={styles.section}>
              <h3 className={styles.sectionTitle}>Job Description</h3>
              <div className={styles.description}>
                <p>{job.description}</p>
              </div>
            </section>

            <section className={styles.section}>
              <h3 className={styles.sectionTitle}>Requirements</h3>
              <ul className={styles.requirementsList}>
                {job.requirements.map((req, index) => (
                  <li key={index} className={styles.requirementItem}>
                    ✓ {req}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>

      {/* ✅ Application Form Modal */}
      {showApplicationForm && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <div className={styles.modalHeader}>
              <h2>Apply for {job.title}</h2>
              <button
                className={styles.closeModal}
                onClick={() => setShowApplicationForm(false)}
              >
                ×
              </button>
            </div>
            <form onSubmit={submitApplication} className={styles.applicationForm}>
              <div className={styles.formGroup}>
                <label htmlFor="coverLetter">Cover Letter</label>
                <textarea
                  id="coverLetter"
                  rows={6}
                  placeholder="Tell us why you're interested in this role..."
                  value={applicationData.coverLetter}
                  onChange={(e) =>
                    setApplicationData({ ...applicationData, coverLetter: e.target.value })
                  }
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="resume">Resume (Optional)</label>
                <input
                  type="file"
                  id="resume"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) =>
                    setApplicationData({ ...applicationData, resume: e.target.files[0] })
                  }
                />
              </div>
              <div className={styles.formActions}>
                <button
                  type="button"
                  onClick={() => setShowApplicationForm(false)}
                  className={styles.cancelButton}
                >
                  Cancel
                </button>
                <button type="submit" className={styles.submitButton}>
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ✅ Update Job Modal */}
      <UpdateJobModal
        job={job}
        open={showUpdateModal}
        onClose={() => setShowUpdateModal(false)}
        onUpdate={handleJobUpdate}
      />
    </div>
  );
};

export default JobDetails;
