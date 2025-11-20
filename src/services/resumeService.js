import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

// Mock data for development
const mockCVs = [
  {
    id: 1,
    filename: 'John_Doe_Resume_2024.pdf',
    uploadedAt: '2024-01-15T10:30:00Z',
    version: 1,
    atsScore: 87,
    fileSize: 245678,
    status: 'analyzed',
    aiSuggestions: [
      { type: 'keyword', text: 'Add "Python" to skills section', priority: 'high' },
      { type: 'format', text: 'Consider using bullet points for better ATS parsing', priority: 'medium' },
      { type: 'content', text: 'Quantify achievements with specific numbers', priority: 'high' },
    ],
  },
  {
    id: 2,
    filename: 'John_Doe_Resume_2024_v2.pdf',
    uploadedAt: '2024-01-20T14:15:00Z',
    version: 2,
    atsScore: 92,
    fileSize: 251234,
    status: 'analyzed',
    aiSuggestions: [
      { type: 'format', text: 'Optimize spacing for better readability', priority: 'low' },
    ],
  },
];

const mockResumeDetails = {
  personalInfo: {
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/johndoe',
  },
  summary: 'Experienced software engineer with 5+ years in full-stack development...',
  experience: [
    {
      id: 1,
      title: 'Senior Software Engineer',
      company: 'Tech Corp',
      startDate: '2021-01',
      endDate: 'present',
      description: 'Led development of microservices architecture...',
    },
  ],
  education: [
    {
      id: 1,
      degree: 'Bachelor of Science in Computer Science',
      school: 'University of California',
      graduationYear: 2019,
    },
  ],
  skills: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS'],
};

export const resumeService = {
  // Get all CVs
  getAllCVs: async () => {
    try {
      // TODO: Replace with actual API call
      // const response = await axios.get(`${API_URL}/cv/`);
      // return response.data;
      
      // Mock implementation
      return new Promise((resolve) => {
        setTimeout(() => resolve({ data: mockCVs }), 500);
      });
    } catch (error) {
      console.error('Error fetching CVs:', error);
      throw error;
    }
  },

  // Upload CV
  uploadCV: async (file) => {
    try {
      // TODO: Replace with actual API call
      // const formData = new FormData();
      // formData.append('file', file);
      // const response = await axios.post(`${API_URL}/cv/upload/`, formData, {
      //   headers: { 'Content-Type': 'multipart/form-data' },
      // });
      // return response.data;
      
      // Mock implementation
      return new Promise((resolve) => {
        setTimeout(() => {
          const newCV = {
            id: mockCVs.length + 1,
            filename: file.name,
            uploadedAt: new Date().toISOString(),
            version: 1,
            atsScore: Math.floor(Math.random() * 20) + 75,
            fileSize: file.size,
            status: 'analyzing',
            aiSuggestions: [],
          };
          mockCVs.push(newCV);
          resolve({ data: newCV });
        }, 1500);
      });
    } catch (error) {
      console.error('Error uploading CV:', error);
      throw error;
    }
  },

  // Get CV details
  getCVDetails: async (cvId) => {
    try {
      // TODO: Replace with actual API call
      // const response = await axios.get(`${API_URL}/cv/${cvId}/`);
      // return response.data;
      
      // Mock implementation
      return new Promise((resolve) => {
        setTimeout(() => resolve({ data: { ...mockResumeDetails, id: cvId } }), 500);
      });
    } catch (error) {
      console.error('Error fetching CV details:', error);
      throw error;
    }
  },

  // Update CV details
  updateCVDetails: async (cvId, details) => {
    try {
      // TODO: Replace with actual API call
      // const response = await axios.patch(`${API_URL}/cv/${cvId}/`, details);
      // return response.data;
      
      // Mock implementation
      return new Promise((resolve) => {
        setTimeout(() => resolve({ data: { ...details, id: cvId } }), 500);
      });
    } catch (error) {
      console.error('Error updating CV details:', error);
      throw error;
    }
  },

  // Delete CV
  deleteCV: async (cvId) => {
    try {
      // TODO: Replace with actual API call
      // await axios.delete(`${API_URL}/cv/${cvId}/`);
      
      // Mock implementation
      return new Promise((resolve) => {
        setTimeout(() => {
          const index = mockCVs.findIndex(cv => cv.id === cvId);
          if (index > -1) {
            mockCVs.splice(index, 1);
          }
          resolve({ success: true });
        }, 500);
      });
    } catch (error) {
      console.error('Error deleting CV:', error);
      throw error;
    }
  },

  // Analyze CV for ATS score
  analyzeCV: async (cvId) => {
    try {
      // TODO: Replace with actual API call
      // const response = await axios.post(`${API_URL}/cv/${cvId}/analyze/`);
      // return response.data;
      
      // Mock implementation
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            data: {
              atsScore: Math.floor(Math.random() * 20) + 80,
              suggestions: [
                { type: 'keyword', text: 'Add industry-specific keywords', priority: 'high' },
                { type: 'format', text: 'Improve section headers', priority: 'medium' },
              ],
            },
          });
        }, 2000);
      });
    } catch (error) {
      console.error('Error analyzing CV:', error);
      throw error;
    }
  },
};

