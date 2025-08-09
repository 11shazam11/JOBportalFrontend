import React, { useState } from 'react';
import styles from './Login.module.css';
import { use } from 'react';

const Login = ({ onLogin, onSwitchToRegister }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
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

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email address is invalid';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsLoading(true);
      let udata = null;

      try {
        const response = await fetch('https://jobportalbackend-oc82.onrender.com/api/users/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        });

        if (!response.ok) {
          throw new Error('Login failed');
        }

        const userData = await response.json();
        udata = userData;
        console.log('Login successful:', udata);
      } catch (error) {
        setErrors({ form: error.message });
      } finally {
        setIsLoading(false);
        onLogin(udata);
      }
    }
  };

  const handleDemoLogin = (type) => {
    setIsLoading(true);
    
    setTimeout(() => {
      const userData = type === 'employer' 
        ? {
            id: 2,
            name: 'Demo Employer',
            email: 'employer@demo.com',
            type: 'employer'
          }
        : {
            id: 1,
            name: 'Demo User',
            email: 'user@demo.com',
            type: 'job_seeker'
          };
      
      onLogin(userData);
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className={styles.container}>
      <div className={styles.loginWrapper}>
        <div className={styles.loginCard}>
          <div className={styles.header}>
            <h1 className={styles.title}>Welcome Back</h1>
            <p className={styles.subtitle}>
              Sign in to your account and continue your job search journey
            </p>
          </div>

          <div className={styles.demoSection}>
            <p className={styles.demoText}>Try the demo:</p>
            <div className={styles.demoButtons}>
              <button 
                onClick={() => handleDemoLogin('job_seeker')}
                className={styles.demoButton}
                disabled={isLoading}
              >
                Demo Job Seeker
              </button>
              <button 
                onClick={() => handleDemoLogin('employer')}
                className={styles.demoButton}
                disabled={isLoading}
              >
                Demo Employer
              </button>
            </div>
          </div>

          <div className={styles.divider}>
            <span className={styles.dividerText}>or continue with email</span>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>
                Email Address
              </label>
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

            <div className={styles.formGroup}>
              <label htmlFor="password" className={styles.label}>
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
                placeholder="Enter your password"
                disabled={isLoading}
              />
              {errors.password && <span className={styles.error}>{errors.password}</span>}
            </div>

            <div className={styles.formOptions}>
              <label className={styles.checkboxLabel}>
                <input type="checkbox" className={styles.checkbox} />
                <span className={styles.checkboxText}>Remember me</span>
              </label>
              <button type="button" className={styles.forgotPassword}>
                Forgot password?
              </button>
            </div>

            <button 
              type="submit" 
              className={styles.submitButton}
              disabled={isLoading}
            >
              {isLoading ? (
                <div className={styles.spinner}></div>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className={styles.footer}>
            <p className={styles.footerText}>
              Don't have an account?{' '}
              <button 
                onClick={onSwitchToRegister}
                className={styles.switchButton}
              >
                Sign up here
              </button>
            </p>
          </div>
        </div>

        <div className={styles.imageSection}>
          <img 
            src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=600" 
            alt="Professional workspace" 
            className={styles.image}
          />
          <div className={styles.imageOverlay}>
            <h2 className={styles.imageTitle}>Join Thousands of Professionals</h2>
            <p className={styles.imageSubtitle}>
              Connect with top companies and discover your next career opportunity
            </p>
            <div className={styles.stats}>
              <div className={styles.stat}>
                <span className={styles.statNumber}>50K+</span>
                <span className={styles.statLabel}>Active Jobs</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNumber}>10K+</span>
                <span className={styles.statLabel}>Companies</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNumber}>1M+</span>
                <span className={styles.statLabel}>Job Seekers</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;