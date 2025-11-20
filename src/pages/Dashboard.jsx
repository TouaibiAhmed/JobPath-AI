import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import StatCard from '../components/StatCard';
import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import { resumeService } from '../services/resumeService';
import { jobsService } from '../services/jobsService';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    atsScore: 0,
    jobsApplied: 0,
    skillsIdentified: 0,
    jobsSaved: 0,
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [recentJobs, setRecentJobs] = useState([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      // Load CVs and get latest ATS score
      const cvsResponse = await resumeService.getAllCVs();
      const cvs = cvsResponse.data || [];
      const latestCV = cvs.length > 0 ? cvs[0] : null;
      
      // Load jobs
      const jobsResponse = await jobsService.searchJobs({});
      const jobs = jobsResponse.data || [];
      const appliedJobs = jobs.filter(j => j.applicationStatus === 'applied');
      const savedJobs = jobs.filter(j => j.saved);
      
      // Mock skills count
      const skillsCount = 8;
      
      setStats({
        atsScore: latestCV?.atsScore || 0,
        jobsApplied: appliedJobs.length,
        skillsIdentified: skillsCount,
        jobsSaved: savedJobs.length,
      });
      
      // Recent activity
      const activity = [];
      if (latestCV) {
        activity.push({
          type: 'cv',
          message: `CV "${latestCV.filename}" uploaded`,
          time: new Date(latestCV.uploadedAt).toLocaleDateString(),
        });
      }
      if (appliedJobs.length > 0) {
        activity.push({
          type: 'application',
          message: `Applied to ${appliedJobs[0].title} at ${appliedJobs[0].company}`,
          time: '2 days ago',
        });
      }
      setRecentActivity(activity);
      
      // Recent jobs
      setRecentJobs(jobs.slice(0, 3));
    } catch (error) {
      showToast('Failed to load dashboard data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const quickActions = [
    { label: 'Upload CV', path: '/cv', icon: '📄' },
    { label: 'Find Jobs', path: '/jobs', icon: '💼' },
    { label: 'Generate Cover Letter', path: '/cover-letters', icon: '✍️' },
    { label: 'View Career Paths', path: '/career-paths', icon: '🎯' },
  ];

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header-section">
        <div>
          <h1 className="dashboard-title">
            Welcome back, {user?.first_name || user?.username || 'User'}!
          </h1>
          <p className="dashboard-subtitle">
            Here's your career progress overview
          </p>
        </div>
      </div>

      <div className="dashboard-stats">
        <StatCard
          title="ATS Score"
          value={stats.atsScore}
          subtitle="Latest CV analysis"
          icon="📊"
          onClick={() => navigate('/cv')}
        />
        <StatCard
          title="Jobs Applied"
          value={stats.jobsApplied}
          subtitle="Total applications"
          icon="📋"
          onClick={() => navigate('/applications')}
        />
        <StatCard
          title="Skills Identified"
          value={stats.skillsIdentified}
          subtitle="From CV analysis"
          icon="🎯"
          onClick={() => navigate('/profile')}
        />
        <StatCard
          title="Saved Jobs"
          value={stats.jobsSaved}
          subtitle="Bookmarked positions"
          icon="⭐"
          onClick={() => navigate('/jobs')}
        />
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-section">
          <Card>
            <div className="section-header">
              <h2 className="section-title">Quick Actions</h2>
            </div>
            <div className="quick-actions">
              {quickActions.map((action) => (
                <Button
                  key={action.path}
                  variant="secondary"
                  onClick={() => navigate(action.path)}
                  className="quick-action-btn"
                >
                  <span className="quick-action-icon">{action.icon}</span>
                  {action.label}
                </Button>
              ))}
            </div>
          </Card>
        </div>

        <div className="dashboard-section">
          <Card>
            <div className="section-header">
              <h2 className="section-title">Recent Activity</h2>
            </div>
            {recentActivity.length > 0 ? (
              <div className="activity-list">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="activity-item">
                    <div className="activity-icon">
                      {activity.type === 'cv' ? '📄' : '📋'}
                    </div>
                    <div className="activity-content">
                      <p className="activity-message">{activity.message}</p>
                      <span className="activity-time">{activity.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p>No recent activity</p>
              </div>
            )}
          </Card>
        </div>
      </div>

      {recentJobs.length > 0 && (
        <div className="dashboard-section">
          <Card>
            <div className="section-header">
              <h2 className="section-title">Recommended Jobs</h2>
              <Button
                variant="secondary"
                onClick={() => navigate('/jobs')}
                className="view-all-btn"
              >
                View All
              </Button>
            </div>
            <div className="jobs-preview">
              {recentJobs.map((job) => (
                <div
                  key={job.id}
                  className="job-preview-card"
                  onClick={() => navigate(`/jobs`)}
                >
                  <div className="job-preview-header">
                    <h3 className="job-preview-title">{job.title}</h3>
                    <Badge variant="primary">{job.compatibilityScore}% Match</Badge>
                  </div>
                  <p className="job-preview-company">{job.company}</p>
                  <p className="job-preview-location">{job.location}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default Dashboard;

