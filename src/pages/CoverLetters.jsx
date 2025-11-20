import React, { useState, useEffect } from 'react';
import { useToast } from '../components/Toast';
import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import Input from '../components/Input';
import Modal from '../components/Modal';
import { jobsService } from '../services/jobsService';
import './CoverLetters.css';

const CoverLetters = () => {
  const { showToast } = useToast();
  const [coverLetters, setCoverLetters] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showGeneratorModal, setShowGeneratorModal] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState('professional');
  const [selectedJob, setSelectedJob] = useState(null);
  const [content, setContent] = useState('');
  const [previewMode, setPreviewMode] = useState(false);

  const templates = [
    { id: 'professional', name: 'Professional', description: 'Formal and traditional' },
    { id: 'modern', name: 'Modern', description: 'Contemporary and engaging' },
    { id: 'creative', name: 'Creative', description: 'Stand out from the crowd' },
  ];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const jobsResponse = await jobsService.searchJobs({});
      setJobs(jobsResponse.data || []);
      
      // Mock cover letters
      setCoverLetters([
        {
          id: 1,
          title: 'Cover Letter - Senior Full Stack Developer',
          jobTitle: 'Senior Full Stack Developer',
          company: 'Tech Innovations Inc.',
          template: 'professional',
          createdAt: '2024-01-15',
          content: 'Dear Hiring Manager,\n\nI am writing to express my interest in the Senior Full Stack Developer position...',
        },
      ]);
    } catch (error) {
      showToast('Failed to load data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const generateCoverLetter = async () => {
    if (!selectedJob) {
      showToast('Please select a job', 'error');
      return;
    }

    try {
      // Mock generation - replace with actual API call
      const generatedContent = `Dear Hiring Manager,

I am writing to express my strong interest in the ${selectedJob.title} position at ${selectedJob.company}. With my extensive experience in ${selectedJob.skills.slice(0, 3).join(', ')}, I am confident that I would be a valuable addition to your team.

[Generated content based on job requirements and your profile]

I look forward to the opportunity to discuss how my skills and experience align with your needs.

Sincerely,
[Your Name]`;

      setContent(generatedContent);
      showToast('Cover letter generated successfully', 'success');
    } catch (error) {
      showToast('Failed to generate cover letter', 'error');
    }
  };

  const handleSave = async () => {
    if (!content.trim()) {
      showToast('Please add content to your cover letter', 'error');
      return;
    }

    try {
      // Mock save - replace with actual API call
      const newLetter = {
        id: coverLetters.length + 1,
        title: `Cover Letter - ${selectedJob?.title || 'New'}`,
        jobTitle: selectedJob?.title || '',
        company: selectedJob?.company || '',
        template: selectedTemplate,
        createdAt: new Date().toISOString().split('T')[0],
        content,
      };
      setCoverLetters([...coverLetters, newLetter]);
      showToast('Cover letter saved successfully', 'success');
      setShowGeneratorModal(false);
      setContent('');
      setSelectedJob(null);
    } catch (error) {
      showToast('Failed to save cover letter', 'error');
    }
  };

  const handleDownload = (letter) => {
    const blob = new Blob([letter.content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${letter.title}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Cover letter downloaded', 'success');
  };

  if (loading) {
    return (
      <div className="cover-letters-loading">
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <div className="cover-letters">
      <div className="page-header">
        <div>
          <h1 className="page-title">Cover Letter Generator</h1>
          <p className="page-description">
            Create personalized cover letters tailored to each job application using AI.
          </p>
        </div>
        <Button
          variant="primary"
          onClick={() => setShowGeneratorModal(true)}
        >
          Generate New Cover Letter
        </Button>
      </div>

      <div className="cover-letters-list">
        {coverLetters.length === 0 ? (
          <Card>
            <div className="empty-state">
              <p>No cover letters yet. Generate your first one!</p>
            </div>
          </Card>
        ) : (
          <div className="letters-grid">
            {coverLetters.map((letter) => (
              <Card key={letter.id} className="letter-card">
                <div className="letter-header">
                  <div>
                    <h3 className="letter-title">{letter.title}</h3>
                    <p className="letter-meta">
                      {letter.company} • {new Date(letter.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <Badge variant="info">{letter.template}</Badge>
                </div>
                <p className="letter-preview">
                  {letter.content.substring(0, 150)}...
                </p>
                <div className="letter-actions">
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setContent(letter.content);
                      setSelectedTemplate(letter.template);
                      setShowGeneratorModal(true);
                    }}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => handleDownload(letter)}
                  >
                    Download
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {showGeneratorModal && (
        <Modal
          isOpen={showGeneratorModal}
          onClose={() => {
            setShowGeneratorModal(false);
            setContent('');
            setSelectedJob(null);
            setPreviewMode(false);
          }}
          title="Generate Cover Letter"
          size="large"
        >
          <div className="generator-content">
            <div className="generator-section">
              <h4>Select Job</h4>
              <select
                className="form-select"
                value={selectedJob?.id || ''}
                onChange={(e) => {
                  const job = jobs.find(j => j.id === parseInt(e.target.value));
                  setSelectedJob(job);
                }}
              >
                <option value="">Select a job...</option>
                {jobs.map((job) => (
                  <option key={job.id} value={job.id}>
                    {job.title} at {job.company}
                  </option>
                ))}
              </select>
            </div>

            <div className="generator-section">
              <h4>Choose Template</h4>
              <div className="templates-grid">
                {templates.map((template) => (
                  <div
                    key={template.id}
                    className={`template-card ${selectedTemplate === template.id ? 'template-selected' : ''}`}
                    onClick={() => setSelectedTemplate(template.id)}
                  >
                    <h5>{template.name}</h5>
                    <p>{template.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="generator-actions">
              <Button
                variant="secondary"
                onClick={generateCoverLetter}
                disabled={!selectedJob}
              >
                Generate with AI
              </Button>
              <Button
                variant="secondary"
                onClick={() => setPreviewMode(!previewMode)}
                disabled={!content}
              >
                {previewMode ? 'Edit' : 'Preview'}
              </Button>
            </div>

            <div className="generator-section">
              <h4>Cover Letter Content</h4>
              {previewMode ? (
                <div className="content-preview">
                  {content.split('\n').map((line, idx) => (
                    <p key={idx}>{line || <br />}</p>
                  ))}
                </div>
              ) : (
                <textarea
                  className="content-editor"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Your cover letter content will appear here after generation, or you can write it manually..."
                  rows={15}
                />
              )}
            </div>

            <div className="generator-footer">
              <Button
                variant="primary"
                onClick={handleSave}
                disabled={!content.trim()}
              >
                Save Cover Letter
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default CoverLetters;

