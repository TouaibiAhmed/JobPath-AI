import React, { useState, useEffect } from 'react';
import { useToast } from '../components/Toast';
import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import Input from '../components/Input';
import Modal from '../components/Modal';
import { jobsService } from '../services/jobsService';
import './Jobs.css';

const Jobs = () => {
  const { showToast } = useToast();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [showJobModal, setShowJobModal] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    location: '',
    type: '',
    minScore: '',
  });

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    try {
      setLoading(true);
      const response = await jobsService.searchJobs(filters);
      setJobs(response.data || []);
    } catch (error) {
      showToast('Failed to load jobs', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      loadJobs();
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [filters]);

  const handleApply = async (jobId) => {
    try {
      const response = await jobsService.applyToJob(jobId);
      showToast(response.data.message || 'Application submitted successfully', 'success');
      await loadJobs();
    } catch (error) {
      showToast('Failed to apply to job', 'error');
    }
  };

  const handleSave = async (jobId) => {
    try {
      await jobsService.saveJob(jobId);
      showToast('Job saved successfully', 'success');
      await loadJobs();
    } catch (error) {
      showToast('Failed to save job', 'error');
    }
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'success';
    if (score >= 75) return 'info';
    if (score >= 60) return 'warning';
    return 'default';
  };

  if (loading && jobs.length === 0) {
    return (
      <div className="jobs-loading">
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <div className="jobs">
      <div className="page-header">
        <h1 className="page-title">Job Matching</h1>
        <p className="page-description">
          Find jobs that match your skills and experience. Apply directly or save for later.
        </p>
      </div>

      <Card className="jobs-filters">
        <div className="filters-grid">
          <Input
            placeholder="Search jobs..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
          <Input
            placeholder="Location"
            value={filters.location}
            onChange={(e) => setFilters({ ...filters, location: e.target.value })}
          />
          <select
            className="filter-select"
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
          >
            <option value="">All Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Remote">Remote</option>
          </select>
          <select
            className="filter-select"
            value={filters.minScore}
            onChange={(e) => setFilters({ ...filters, minScore: e.target.value })}
          >
            <option value="">All Scores</option>
            <option value="90">90%+ Match</option>
            <option value="75">75%+ Match</option>
            <option value="60">60%+ Match</option>
          </select>
        </div>
      </Card>

      <div className="jobs-results">
        <div className="results-header">
          <h2 className="results-title">
            {jobs.length} Job{jobs.length !== 1 ? 's' : ''} Found
          </h2>
        </div>

        {jobs.length === 0 ? (
          <Card>
            <div className="empty-state">
              <p>No jobs found. Try adjusting your filters.</p>
            </div>
          </Card>
        ) : (
          <div className="jobs-list">
            {jobs.map((job) => (
              <Card key={job.id} className="job-card">
                <div className="job-card-header">
                  <div className="job-card-main">
                    <h3 className="job-title">{job.title}</h3>
                    <p className="job-company">{job.company}</p>
                    <div className="job-meta">
                      <span className="job-location">📍 {job.location}</span>
                      <span className="job-type">{job.type}</span>
                      <span className="job-salary">{job.salary}</span>
                    </div>
                  </div>
                  <div className="job-card-score">
                    <Badge variant={getScoreColor(job.compatibilityScore)} size="large">
                      {job.compatibilityScore}% Match
                    </Badge>
                  </div>
                </div>

                <p className="job-description">{job.description.substring(0, 150)}...</p>

                <div className="job-skills">
                  {job.skills.slice(0, 5).map((skill, idx) => (
                    <Badge key={idx} variant="default" size="small">
                      {skill}
                    </Badge>
                  ))}
                  {job.skills.length > 5 && (
                    <span className="more-skills">+{job.skills.length - 5} more</span>
                  )}
                </div>

                <div className="job-card-actions">
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setSelectedJob(job);
                      setShowJobModal(true);
                    }}
                  >
                    View Details
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => handleSave(job.id)}
                  >
                    {job.saved ? '⭐ Saved' : 'Save'}
                  </Button>
                  {job.applicationStatus === 'applied' ? (
                    <Badge variant="success">Applied</Badge>
                  ) : (
                    <Button
                      variant="primary"
                      onClick={() => handleApply(job.id)}
                    >
                      Apply Now
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {showJobModal && selectedJob && (
        <Modal
          isOpen={showJobModal}
          onClose={() => {
            setShowJobModal(false);
            setSelectedJob(null);
          }}
          title={selectedJob.title}
          size="large"
        >
          <div className="job-details">
            <div className="job-details-header">
              <div>
                <h3 className="job-details-company">{selectedJob.company}</h3>
                <div className="job-details-meta">
                  <span>📍 {selectedJob.location}</span>
                  <span>•</span>
                  <span>{selectedJob.type}</span>
                  <span>•</span>
                  <span>{selectedJob.salary}</span>
                </div>
              </div>
              <Badge variant={getScoreColor(selectedJob.compatibilityScore)} size="large">
                {selectedJob.compatibilityScore}% Match
              </Badge>
            </div>

            <div className="job-details-section">
              <h4>Description</h4>
              <p>{selectedJob.description}</p>
            </div>

            <div className="job-details-section">
              <h4>Requirements</h4>
              <ul className="requirements-list">
                {selectedJob.requirements.map((req, idx) => (
                  <li key={idx}>{req}</li>
                ))}
              </ul>
            </div>

            <div className="job-details-section">
              <h4>Required Skills</h4>
              <div className="skills-list">
                {selectedJob.skills.map((skill, idx) => (
                  <Badge key={idx} variant="default">{skill}</Badge>
                ))}
              </div>
            </div>

            <div className="job-details-actions">
              <Button
                variant="secondary"
                onClick={() => handleSave(selectedJob.id)}
              >
                {selectedJob.saved ? '⭐ Saved' : 'Save Job'}
              </Button>
              {selectedJob.applicationStatus === 'applied' ? (
                <Badge variant="success" size="large">Already Applied</Badge>
              ) : (
                <Button
                  variant="primary"
                  onClick={() => {
                    handleApply(selectedJob.id);
                    setShowJobModal(false);
                  }}
                >
                  Apply Now
                </Button>
              )}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Jobs;

