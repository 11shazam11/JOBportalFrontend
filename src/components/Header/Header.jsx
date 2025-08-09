import React from 'react';
import styles from './Header.module.css';

const Header = ({ user, onNavigate, onLogout }) => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo} onClick={() => onNavigate('home')}>
          <h1 className={styles.logoText}>JobBoard</h1>
          <span className={styles.logoSubtext}>Find Your Dream Job</span>
        </div>
        
        <nav className={styles.nav}>
  <button 
    className={styles.navButton}
    onClick={() => onNavigate('home')}
  >
    Jobs
  </button>
  
  {user ? (
    <>
      {user.role !== "job_seeker" && (
        <button 
          className={styles.navButton}
          onClick={() => onNavigate('postJob')}
        >
          Post Job
        </button>
      )}
      <div className={styles.userMenu}>
        <button 
          className={styles.userButton}
          onClick={() => onNavigate('profile')}
        >
          <div className={styles.avatar}>
            {(user.firstName?.charAt(0) ?? user.name?.charAt(0) ?? "U").toUpperCase()}
          </div>
          <span>{user.firstName ?? user.name}</span>
        </button>
        <button 
          className={styles.logoutButton}
          onClick={onLogout}
        >
          Logout
        </button>
      </div>
    </>
  ) : (
    <div className={styles.authButtons}>
      <button 
        className={styles.loginButton}
        onClick={() => onNavigate('login')}
      >
        Login
      </button>
      <button 
        className={styles.registerButton}
        onClick={() => onNavigate('register')}
      >
        Sign Up
      </button>
    </div>
  )}
</nav>

      </div>
    </header>
  );
};

export default Header;