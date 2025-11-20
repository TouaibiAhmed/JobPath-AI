import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

// Mock data for development
const mockJobs = [
  {
    id: 1,
    title: 'Senior Full Stack Developer',
    company: 'Tech Innovations Inc.',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$120,000 - $150,000',
    postedDate: '2024-01-18',
    compatibilityScore: 92,
    description: 'We are looking for an experienced Full Stack Developer...',
    requirements: ['5+ years React', 'Node.js experience', 'AWS knowledge'],
    skills: ['React', 'Node.js', 'AWS', 'TypeScript', 'PostgreSQL'],
    applicationStatus: null,
    saved: false,
  },
  {
    id: 2,
    title: 'Frontend Engineer',
    company: 'Design Co.',
    location: 'Remote',
    type: 'Full-time',
    salary: '$100,000 - $130,000',
    postedDate: '2024-01-17',
    compatibilityScore: 88,
    description: 'Join our team to build beautiful user interfaces...',
    requirements: ['3+ years React', 'CSS expertise', 'Design sense'],
    skills: ['React', 'CSS', 'JavaScript', 'Figma'],
    applicationStatus: null,
    saved: true,
  },
  {
    id: 3,
    title: 'Backend Developer',
    company: 'Data Systems',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$110,000 - $140,000',
    postedDate: '2024-01-16',
    compatibilityScore: 75,
    description: 'Build scalable backend systems...',
    requirements: ['Python', 'Django', 'PostgreSQL', 'Docker'],
    skills: ['Python', 'Django', 'PostgreSQL', 'Docker', 'Redis'],
    applicationStatus: null,
    saved: false,
  },
  {
    id: 4,
    title: 'Full Stack Engineer',
    company: 'StartupXYZ',
    location: 'Austin, TX',
    type: 'Full-time',
    salary: '$95,000 - $125,000',
    postedDate: '2024-01-15',
    compatibilityScore: 85,
    description: 'Early-stage startup looking for versatile developer...',
    requirements: ['JavaScript', 'React', 'Node.js', 'Startup experience'],
    skills: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
    applicationStatus: 'applied',
    saved: false,
  },
];

export const jobsService = {
  // Search jobs
  searchJobs: async (filters = {}) => {
    try {
      // TODO: Replace with actual API call
      // const response = await axios.get(`${API_URL}/jobs/`, { params: filters });
      // return response.data;
      
      // Mock implementation
      return new Promise((resolve) => {
        setTimeout(() => {
          let filtered = [...mockJobs];
          
          if (filters.search) {
            const searchLower = filters.search.toLowerCase();
            filtered = filtered.filter(
              job => job.title.toLowerCase().includes(searchLower) ||
                     job.company.toLowerCase().includes(searchLower)
            );
          }
          
          if (filters.location) {
            filtered = filtered.filter(job => 
              job.location.toLowerCase().includes(filters.location.toLowerCase())
            );
          }
          
          if (filters.type) {
            filtered = filtered.filter(job => job.type === filters.type);
          }
          
          if (filters.minScore) {
            filtered = filtered.filter(job => job.compatibilityScore >= filters.minScore);
          }
          
          resolve({ data: filtered, total: filtered.length });
        }, 500);
      });
    } catch (error) {
      console.error('Error searching jobs:', error);
      throw error;
    }
  },

  // Get job details
  getJobDetails: async (jobId) => {
    try {
      // TODO: Replace with actual API call
      // const response = await axios.get(`${API_URL}/jobs/${jobId}/`);
      // return response.data;
      
      // Mock implementation
      return new Promise((resolve) => {
        setTimeout(() => {
          const job = mockJobs.find(j => j.id === jobId);
          resolve({ data: job || null });
        }, 300);
      });
    } catch (error) {
      console.error('Error fetching job details:', error);
      throw error;
    }
  },

  // Apply to job
  applyToJob: async (jobId, coverLetterId = null) => {
    try {
      // TODO: Replace with actual API call
      // const response = await axios.post(`${API_URL}/jobs/${jobId}/apply/`, {
      //   cover_letter_id: coverLetterId,
      // });
      // return response.data;
      
      // Mock implementation
      return new Promise((resolve) => {
        setTimeout(() => {
          const job = mockJobs.find(j => j.id === jobId);
          if (job) {
            job.applicationStatus = 'applied';
          }
          resolve({ 
            data: { 
              success: true, 
              applicationId: Math.floor(Math.random() * 1000),
              message: 'Application submitted successfully' 
            } 
          });
        }, 1000);
      });
    } catch (error) {
      console.error('Error applying to job:', error);
      throw error;
    }
  },

  // Save job
  saveJob: async (jobId) => {
    try {
      // TODO: Replace with actual API call
      // const response = await axios.post(`${API_URL}/jobs/${jobId}/save/`);
      // return response.data;
      
      // Mock implementation
      return new Promise((resolve) => {
        setTimeout(() => {
          const job = mockJobs.find(j => j.id === jobId);
          if (job) {
            job.saved = !job.saved;
          }
          resolve({ data: { success: true, saved: job?.saved } });
        }, 300);
      });
    } catch (error) {
      console.error('Error saving job:', error);
      throw error;
    }
  },

  // Get saved jobs
  getSavedJobs: async () => {
    try {
      // TODO: Replace with actual API call
      // const response = await axios.get(`${API_URL}/jobs/saved/`);
      // return response.data;
      
      // Mock implementation
      return new Promise((resolve) => {
        setTimeout(() => {
          const saved = mockJobs.filter(job => job.saved);
          resolve({ data: saved });
        }, 300);
      });
    } catch (error) {
      console.error('Error fetching saved jobs:', error);
      throw error;
    }
  },
};

