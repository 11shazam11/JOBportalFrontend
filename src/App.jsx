import React, { useState, useEffect } from 'react';
import Header from './components/Header/Header';
import Home from './components/Home/Home';
import JobDetails from './components/JobDetails/JobDetails';
import PostJob from './components/PostJob/PostJob';
import Login from './components/Login/Login';
import Register from './components/Register/Register';
import Profile from './components/Profile/Profile';
import styles from './App.module.css';

// const initialJobs = [
//   {
//     id: 1,
//     title: 'Senior Frontend Developer',
//     company: 'TechCorp Solutions',
//     location: 'San Francisco, CA',
//     type: 'Full-time',
//     salary: '$120,000 - $150,000',
//     description: 'We are seeking a talented Senior Frontend Developer to join our dynamic team. You will be responsible for building user-facing features using React, Vue.js, and modern JavaScript frameworks.',
//     requirements: ['5+ years of React experience', 'Strong JavaScript/TypeScript skills', 'Experience with modern CSS frameworks', 'Knowledge of state management libraries'],
//     posted: '2 days ago',
//     featured: true,
//     logo: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
//   },
//   {
//     id: 2,
//     title: 'Full Stack Developer',
//     company: 'Digital Innovations Inc',
//     location: 'New York, NY',
//     type: 'Full-time',
//     salary: '$95,000 - $125,000',
//     description: 'Join our team as a Full Stack Developer where you will work on both frontend and backend systems. Experience with Node.js, React, and database technologies required.',
//     requirements: ['3+ years full stack experience', 'Node.js and Express.js', 'Database design skills', 'RESTful API development'],
//     posted: '1 day ago',
//     featured: false,
//     logo: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
//   },
//   {
//     id: 3,
//     title: 'UI/UX Designer',
//     company: 'Creative Studio',
//     location: 'Los Angeles, CA',
//     type: 'Full-time',
//     salary: '$80,000 - $110,000',
//     description: 'We are looking for a creative UI/UX Designer to create amazing user experiences. The ideal candidate should have an eye for clean and artful design.',
//     requirements: ['Strong portfolio in UI/UX design', 'Proficiency in Figma and Adobe Creative Suite', 'Understanding of user-centered design principles', 'Experience with prototyping tools'],
//     posted: '3 days ago',
//     featured: true,
//     logo: 'https://images.pexels.com/photos/3184317/pexels-photo-3184317.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
//   },
//   {
//     id: 4,
//     title: 'DevOps Engineer',
//     company: 'CloudTech Systems',
//     location: 'Austin, TX',
//     type: 'Full-time',
//     salary: '$110,000 - $140,000',
//     description: 'Seeking an experienced DevOps Engineer to help streamline our development and deployment processes. Strong knowledge of cloud platforms and CI/CD pipelines required.',
//     requirements: ['AWS/Azure cloud experience', 'Docker and Kubernetes', 'CI/CD pipeline setup', 'Infrastructure as Code (Terraform)'],
//     posted: '5 days ago',
//     featured: false,
//     logo: 'https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
//   },
//   {
//     id: 5,
//     title: 'Product Manager',
//     company: 'StartupXYZ',
//     location: 'Seattle, WA',
//     type: 'Full-time',
//     salary: '$130,000 - $160,000',
//     description: 'Join our product team as a Product Manager to drive product strategy and execution. You will work closely with engineering, design, and marketing teams.',
//     requirements: ['5+ years product management experience', 'Strong analytical skills', 'Experience with agile methodologies', 'Excellent communication skills'],
//     posted: '1 week ago',
//     featured: false,
//     logo: 'https://images.pexels.com/photos/3184328/pexels-photo-3184328.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
//   },
//   {
//     id: 6,
//     title: 'Backend Developer',
//     company: 'DataFlow Technologies',
//     location: 'Boston, MA',
//     type: 'Full-time',
//     salary: '$100,000 - $130,000',
//     description: 'We are hiring a Backend Developer to build scalable server-side applications. Experience with Python, Django, and database optimization is essential.',
//     requirements: ['Strong Python/Django skills', 'Database optimization experience', 'API development expertise', 'Knowledge of caching strategies'],
//     posted: '4 days ago',
//     featured: true,
//     logo: 'https://images.pexels.com/photos/3184336/pexels-photo-3184336.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
//   }
// ];



function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [user, setUser] = useState(null);
  const [appliedJobs, setAppliedJobs] = useState([]);

  //get the initial jobs from localStorage
  const [initialJobs, setInitialJobs] = useState([]);
  useEffect(() => {
    async function fetchInitialJobs() {
      let jobs = [];
      try{
        const response = await fetch("https://jobportalbackend-oc82.onrender.com/api/jobs");
        const data = await response.json();
        jobs = data;
      }catch(error){
        console.error("Error fetching initial jobs:", error);
      }finally{
        //add ids
        const jobsWithIds = jobs.map((job, index) => ({ ...job, id: index + 1 }));
        setJobs(jobsWithIds);
      }
    }
    fetchInitialJobs();
  }, []);

  //register data
  const [registerData, setRegisterData] = useState(null);

  // Load user data from localStorage on app start
  useEffect(() => {
    const savedUser = localStorage.getItem('jobBoardUser');
    const savedAppliedJobs = localStorage.getItem('appliedJobs');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    if (savedAppliedJobs) {
      setAppliedJobs(JSON.parse(savedAppliedJobs));
    }
  }, []);

  const handleLogin = (userData) => {
    const udata = {
      name: `${userData.firstName} ${userData.lastName}`,
      email: userData.email,
      role: userData.userType || userData.role,
      userId: userData._id
    }
    setUser(udata);
    localStorage.setItem('jobBoardUser', JSON.stringify(udata));
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('jobBoardUser');
    setCurrentPage('home');
  };

  const handleJobSelect = (job) => {
    setSelectedJob(job);
    setCurrentPage('jobDetails');
  };

  const handleJobPost = (jobData) => {
    let user = localStorage.getItem('jobBoardUser');
    const newJob = {
      ...jobData,
      id: jobs.length + 1,
      posted: user.name,
      featured: false,
      logo: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
    };
    setJobs([newJob, ...jobs]);
    setCurrentPage('home');
  };

  const handleJobApply = (jobId) => {
    const newAppliedJobs = [...appliedJobs, jobId];
    setAppliedJobs(newAppliedJobs);
    localStorage.setItem('appliedJobs', JSON.stringify(newAppliedJobs));
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home 
            jobs={jobs} 
            onJobSelect={handleJobSelect}
            appliedJobs={appliedJobs}
          />
        );
      case 'jobDetails':
        return (
          <JobDetails 
            job={selectedJob} 
            onBack={() => setCurrentPage('home')}
            onApply={handleJobApply}
            isApplied={appliedJobs.includes(selectedJob?.id)}
            user={user}
          />
        );
      case 'postJob':
        return (
          <PostJob 
            onJobPost={handleJobPost}
            onCancel={() => setCurrentPage('home')}
          />
        );
      case 'login':
        return (
          <Login 
            onLogin={handleLogin}
            onSwitchToRegister={() => setCurrentPage('register')}
          />
        );
      case 'register':
        return (
          <Register 
            onRegister={handleLogin}
            onSwitchToLogin={() => setCurrentPage('login')}
          />
        );
      case 'profile':
        return (
          <Profile 
            user={user}
            appliedJobs={jobs.filter(job => appliedJobs.includes(job.id))}
            onBack={() => setCurrentPage('home')}
          />
        );
      default:
        return (
          <Home 
            jobs={jobs} 
            onJobSelect={handleJobSelect}
            appliedJobs={appliedJobs}
          />
        );
    }
  };

  return (
    <div className={styles.app}>
      <Header 
        user={user}
        onNavigate={setCurrentPage}
        onLogout={handleLogout}
      />
      <main className={styles.main}>
        {renderCurrentPage()}
      </main>
    </div>
  );
}

export default App;