import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

// Mock data for development
const mockSkills = {
  extracted: [
    { id: 1, name: 'JavaScript', category: 'technical', proficiency: 85, source: 'cv' },
    { id: 2, name: 'React', category: 'technical', proficiency: 80, source: 'cv' },
    { id: 3, name: 'Node.js', category: 'technical', proficiency: 75, source: 'cv' },
    { id: 4, name: 'Python', category: 'technical', proficiency: 70, source: 'cv' },
    { id: 5, name: 'AWS', category: 'tools', proficiency: 65, source: 'cv' },
    { id: 6, name: 'Communication', category: 'soft', proficiency: 90, source: 'cv' },
  ],
  manual: [
    { id: 7, name: 'TypeScript', category: 'technical', proficiency: 60, source: 'manual' },
    { id: 8, name: 'Leadership', category: 'soft', proficiency: 85, source: 'manual' },
  ],
};

const mockRecommendedSkills = [
  { name: 'Docker', category: 'tools', reason: 'High demand in job postings', demand: 'high' },
  { name: 'Kubernetes', category: 'tools', reason: 'Growing in your target roles', demand: 'medium' },
  { name: 'GraphQL', category: 'technical', reason: 'Matches your React experience', demand: 'high' },
  { name: 'MongoDB', category: 'technical', reason: 'Complementary to your stack', demand: 'medium' },
];

const mockEducation = [
  {
    id: 1,
    degree: 'Bachelor of Science in Computer Science',
    school: 'University of California, Berkeley',
    graduationYear: 2019,
    gpa: '3.8',
    description: 'Focus on software engineering and algorithms',
  },
];

const mockExperience = [
  {
    id: 1,
    title: 'Senior Software Engineer',
    company: 'Tech Corp',
    location: 'San Francisco, CA',
    startDate: '2021-01',
    endDate: 'present',
    description: 'Led development of microservices architecture serving 1M+ users. Mentored junior developers and improved code quality by 40%.',
    achievements: [
      'Reduced API response time by 50%',
      'Implemented CI/CD pipeline reducing deployment time by 60%',
    ],
  },
  {
    id: 2,
    title: 'Software Engineer',
    company: 'StartupXYZ',
    location: 'San Francisco, CA',
    startDate: '2019-06',
    endDate: '2020-12',
    description: 'Built and maintained React-based frontend applications. Collaborated with design team to implement pixel-perfect UIs.',
  },
];

export const skillsService = {
  // Get all skills
  getAllSkills: async () => {
    try {
      // TODO: Replace with actual API call
      // const response = await axios.get(`${API_URL}/skills/`);
      // return response.data;
      
      // Mock implementation
      return new Promise((resolve) => {
        setTimeout(() => resolve({ data: mockSkills }), 500);
      });
    } catch (error) {
      console.error('Error fetching skills:', error);
      throw error;
    }
  },

  // Add skill
  addSkill: async (skill) => {
    try {
      // TODO: Replace with actual API call
      // const response = await axios.post(`${API_URL}/skills/`, skill);
      // return response.data;
      
      // Mock implementation
      return new Promise((resolve) => {
        setTimeout(() => {
          const newSkill = {
            id: Math.max(...mockSkills.manual.map(s => s.id), ...mockSkills.extracted.map(s => s.id)) + 1,
            ...skill,
            source: 'manual',
          };
          mockSkills.manual.push(newSkill);
          resolve({ data: newSkill });
        }, 300);
      });
    } catch (error) {
      console.error('Error adding skill:', error);
      throw error;
    }
  },

  // Update skill
  updateSkill: async (skillId, updates) => {
    try {
      // TODO: Replace with actual API call
      // const response = await axios.patch(`${API_URL}/skills/${skillId}/`, updates);
      // return response.data;
      
      // Mock implementation
      return new Promise((resolve) => {
        setTimeout(() => {
          let skill = mockSkills.extracted.find(s => s.id === skillId) ||
                     mockSkills.manual.find(s => s.id === skillId);
          if (skill) {
            Object.assign(skill, updates);
          }
          resolve({ data: skill });
        }, 300);
      });
    } catch (error) {
      console.error('Error updating skill:', error);
      throw error;
    }
  },

  // Delete skill
  deleteSkill: async (skillId) => {
    try {
      // TODO: Replace with actual API call
      // await axios.delete(`${API_URL}/skills/${skillId}/`);
      
      // Mock implementation
      return new Promise((resolve) => {
        setTimeout(() => {
          const extractedIndex = mockSkills.extracted.findIndex(s => s.id === skillId);
          const manualIndex = mockSkills.manual.findIndex(s => s.id === skillId);
          
          if (extractedIndex > -1) {
            mockSkills.extracted.splice(extractedIndex, 1);
          } else if (manualIndex > -1) {
            mockSkills.manual.splice(manualIndex, 1);
          }
          
          resolve({ success: true });
        }, 300);
      });
    } catch (error) {
      console.error('Error deleting skill:', error);
      throw error;
    }
  },

  // Get recommended skills
  getRecommendedSkills: async () => {
    try {
      // TODO: Replace with actual API call
      // const response = await axios.get(`${API_URL}/skills/recommendations/`);
      // return response.data;
      
      // Mock implementation
      return new Promise((resolve) => {
        setTimeout(() => resolve({ data: mockRecommendedSkills }), 500);
      });
    } catch (error) {
      console.error('Error fetching recommended skills:', error);
      throw error;
    }
  },

  // Get education
  getEducation: async () => {
    try {
      // TODO: Replace with actual API call
      // const response = await axios.get(`${API_URL}/profile/education/`);
      // return response.data;
      
      // Mock implementation
      return new Promise((resolve) => {
        setTimeout(() => resolve({ data: mockEducation }), 300);
      });
    } catch (error) {
      console.error('Error fetching education:', error);
      throw error;
    }
  },

  // Add education
  addEducation: async (education) => {
    try {
      // TODO: Replace with actual API call
      // const response = await axios.post(`${API_URL}/profile/education/`, education);
      // return response.data;
      
      // Mock implementation
      return new Promise((resolve) => {
        setTimeout(() => {
          const newEdu = { id: mockEducation.length + 1, ...education };
          mockEducation.push(newEdu);
          resolve({ data: newEdu });
        }, 300);
      });
    } catch (error) {
      console.error('Error adding education:', error);
      throw error;
    }
  },

  // Update education
  updateEducation: async (eduId, updates) => {
    try {
      // TODO: Replace with actual API call
      // const response = await axios.patch(`${API_URL}/profile/education/${eduId}/`, updates);
      // return response.data;
      
      // Mock implementation
      return new Promise((resolve) => {
        setTimeout(() => {
          const edu = mockEducation.find(e => e.id === eduId);
          if (edu) {
            Object.assign(edu, updates);
          }
          resolve({ data: edu });
        }, 300);
      });
    } catch (error) {
      console.error('Error updating education:', error);
      throw error;
    }
  },

  // Delete education
  deleteEducation: async (eduId) => {
    try {
      // TODO: Replace with actual API call
      // await axios.delete(`${API_URL}/profile/education/${eduId}/`);
      
      // Mock implementation
      return new Promise((resolve) => {
        setTimeout(() => {
          const index = mockEducation.findIndex(e => e.id === eduId);
          if (index > -1) {
            mockEducation.splice(index, 1);
          }
          resolve({ success: true });
        }, 300);
      });
    } catch (error) {
      console.error('Error deleting education:', error);
      throw error;
    }
  },

  // Get experience
  getExperience: async () => {
    try {
      // TODO: Replace with actual API call
      // const response = await axios.get(`${API_URL}/profile/experience/`);
      // return response.data;
      
      // Mock implementation
      return new Promise((resolve) => {
        setTimeout(() => resolve({ data: mockExperience }), 300);
      });
    } catch (error) {
      console.error('Error fetching experience:', error);
      throw error;
    }
  },

  // Add experience
  addExperience: async (experience) => {
    try {
      // TODO: Replace with actual API call
      // const response = await axios.post(`${API_URL}/profile/experience/`, experience);
      // return response.data;
      
      // Mock implementation
      return new Promise((resolve) => {
        setTimeout(() => {
          const newExp = { id: mockExperience.length + 1, ...experience };
          mockExperience.push(newExp);
          resolve({ data: newExp });
        }, 300);
      });
    } catch (error) {
      console.error('Error adding experience:', error);
      throw error;
    }
  },

  // Update experience
  updateExperience: async (expId, updates) => {
    try {
      // TODO: Replace with actual API call
      // const response = await axios.patch(`${API_URL}/profile/experience/${expId}/`, updates);
      // return response.data;
      
      // Mock implementation
      return new Promise((resolve) => {
        setTimeout(() => {
          const exp = mockExperience.find(e => e.id === expId);
          if (exp) {
            Object.assign(exp, updates);
          }
          resolve({ data: exp });
        }, 300);
      });
    } catch (error) {
      console.error('Error updating experience:', error);
      throw error;
    }
  },

  // Delete experience
  deleteExperience: async (expId) => {
    try {
      // TODO: Replace with actual API call
      // await axios.delete(`${API_URL}/profile/experience/${expId}/`);
      
      // Mock implementation
      return new Promise((resolve) => {
        setTimeout(() => {
          const index = mockExperience.findIndex(e => e.id === expId);
          if (index > -1) {
            mockExperience.splice(index, 1);
          }
          resolve({ success: true });
        }, 300);
      });
    } catch (error) {
      console.error('Error deleting experience:', error);
      throw error;
    }
  },
};

