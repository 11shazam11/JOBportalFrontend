import React, { useState } from 'react';
import styles from './Register.module.css';

const Register = ({ onRegister, onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: 'job_seeker', // For UI only, backend will get this as role
    agreeToTerms: false
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const roleChangeHandler = (role) => {
    setFormData(prev => ({ ...prev, userType: role }));
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email address is invalid';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password must contain at least one uppercase letter, one lowercase letter, and one number';
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);
    let udata = null;

    try {
      const response = await fetch('https://jobportalbackend-oc82.onrender.com/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          password: formData.password,
          role: formData.userType // ✅ correct field for backend
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Registration failed');
      }

      const data = await response.json();
      udata = data;

      // Pass success data up to parent if needed
      

      alert('Registration successful!');
      
      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
        userType: 'job_seeker',
        agreeToTerms: false
      });
      setErrors({});
      
    } catch (error) {
      console.error('Error during registration:', error);
      alert(error.message);
    } finally {
      setIsLoading(false);
      onRegister(udata);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.registerWrapper}>
        {/* Left Image Section */}
        <div className={styles.imageSection}>
          <img 
            src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600" 
            alt="Team collaboration" 
            className={styles.image}
          />
          <div className={styles.imageOverlay}>
            <h2 className={styles.imageTitle}>Start Your Career Journey</h2>
            <p className={styles.imageSubtitle}>
              Join thousands of professionals who have found their dream jobs through our platform
            </p>
            <div className={styles.features}>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>🎯</span>
                <span className={styles.featureText}>Personalized Job Matching</span>
              </div>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>🚀</span>
                <span className={styles.featureText}>Career Growth Tools</span>
              </div>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>🌟</span>
                <span className={styles.featureText}>Top Companies Network</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Card Section */}
        <div className={styles.registerCard}>
          <div className={styles.header}>
            <h1 className={styles.title}>Create Your Account</h1>
            <p className={styles.subtitle}>
              Join our community and discover amazing career opportunities
            </p>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>

            {/* User Type */}
            <div className={styles.userTypeSection}>
              <label className={styles.sectionLabel}>I am a:</label>
              <div className={styles.userTypeOptions}>
                <label className={`${styles.userTypeOption} ${formData.userType === 'job_seeker' ? styles.selected : ''}`}>
                  <input
                    type="radio"
                    name="userType"
                    value="job_seeker"
                    checked={formData.userType === 'job_seeker'}
                    onChange={handleInputChange}
                    className={styles.radioInput}
                  />
                  <div className={styles.optionContent} onClick={() => roleChangeHandler('job_seeker')}>
                    <span className={styles.optionIcon}>🔍</span>
                    <div>
                      <h4>Job Seeker</h4>
                      <p>Looking for opportunities</p>
                    </div>
                  </div>
                </label>

                <label className={`${styles.userTypeOption} ${formData.userType === 'employer' ? styles.selected : ''}`}>
                  <input
                    type="radio"
                    name="userType"
                    value="employer"
                    checked={formData.userType === 'employer'}
                    onChange={handleInputChange}
                    className={styles.radioInput}
                  />
                  <div className={styles.optionContent} onClick={() => roleChangeHandler('employer')}>
                    <span className={styles.optionIcon}>🏢</span>
                    <div>
                      <h4>Employer</h4>
                      <p>Hiring talented people</p>
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {/* First & Last Name */}
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="firstName" className={styles.label}>First Name</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className={`${styles.input} ${errors.firstName ? styles.inputError : ''}`}
                  placeholder="Enter your first name"
                  disabled={isLoading}
                />
                {errors.firstName && <span className={styles.error}>{errors.firstName}</span>}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="lastName" className={styles.label}>Last Name</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className={`${styles.input} ${errors.lastName ? styles.inputError : ''}`}
                  placeholder="Enter your last name"
                  disabled={isLoading}
                />
                {errors.lastName && <span className={styles.error}>{errors.lastName}</span>}
              </div>
            </div>

            {/* Email */}
            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                placeholder="Enter your email address"
                disabled={isLoading}
              />
              {errors.email && <span className={styles.error}>{errors.email}</span>}
            </div>

            {/* Password & Confirm Password */}
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="password" className={styles.label}>Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
                  placeholder="Create a strong password"
                  disabled={isLoading}
                />
                {errors.password && <span className={styles.error}>{errors.password}</span>}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="confirmPassword" className={styles.label}>Confirm Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className={`${styles.input} ${errors.confirmPassword ? styles.inputError : ''}`}
                  placeholder="Confirm your password"
                  disabled={isLoading}
                />
                {errors.confirmPassword && <span className={styles.error}>{errors.confirmPassword}</span>}
              </div>
            </div>

            {/* Terms */}
            <div className={styles.termsSection}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name="agreeToTerms"
                  checked={formData.agreeToTerms}
                  onChange={handleInputChange}
                  className={styles.checkbox}
                  disabled={isLoading}
                />
                <span className={styles.checkboxText}>
                  I agree to the{' '}
                  <a href="#" className={styles.link}>Terms of Service</a>{' '}
                  and{' '}
                  <a href="#" className={styles.link}>Privacy Policy</a>
                </span>
              </label>
              {errors.agreeToTerms && <span className={styles.error}>{errors.agreeToTerms}</span>}
            </div>

            {/* Submit */}
            <button 
              type="submit" 
              className={styles.submitButton}
              disabled={isLoading}
            >
              {isLoading ? <div className={styles.spinner}></div> : 'Create Account'}
            </button>
          </form>

          {/* Footer */}
          <div className={styles.footer}>
            <p className={styles.footerText}>
              Already have an account?{' '}
              <button onClick={onSwitchToLogin} className={styles.switchButton}>
                Sign in here
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
