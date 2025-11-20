import React, { useState, useEffect } from 'react';
import { useToast } from '../components/Toast';
import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import Input from '../components/Input';
import { jobsService } from '../services/jobsService';
import './Applications.css';

const Applications = () => {
  const { showToast } = useToast();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'timeline'
  const [note, setNote] = useState('');

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    try {
      setLoading(true);
      const response = await jobsService.searchJobs({});
      const applied = (response.data || []).filter(job => job.applicationStatus === 'applied');
      
      // Add mock application data
      const apps = applied.map((job, idx) => ({
        id: job.id,
        jobTitle: job.title,
        company: job.company,
        appliedDate: new Date(Date.now() - idx * 86400000).toISOString().split('T')[0],
        status: ['applied', 'reviewing', 'interview', 'offer', 'rejected'][idx % 5],
        notes: idx === 0 ? 'Follow up next week' : '',
        interviewDate: idx === 2 ? new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0] : null,
      }));
      
      setApplications(apps);
    } catch (error) {
      showToast('Failed to load applications', 'error');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      applied: 'info',
      reviewing: 'info',
      interview: 'warning',
      offer: 'success',
      rejected: 'danger',
    };
    return colors[status] || 'default';
  };

  const getStatusLabel = (status) => {
    const labels = {
      applied: 'Applied',
      reviewing: 'Under Review',
      interview: 'Interview Scheduled',
      offer: 'Offer Received',
      rejected: 'Rejected',
    };
    return labels[status] || status;
  };

  const handleSaveNote = async (appId) => {
    try {
      // Mock save - replace with actual API call
      setApplications(applications.map(app => 
        app.id === appId ? { ...app, notes: note } : app
      ));
      showToast('Note saved successfully', 'success');
      setNote('');
    } catch (error) {
      showToast('Failed to save note', 'error');
    }
  };

  const tableColumns = [
    { key: 'jobTitle', label: 'Job Title' },
    { key: 'company', label: 'Company' },
    { key: 'appliedDate', label: 'Applied Date' },
    {
      key: 'status',
      label: 'Status',
      render: (status) => (
        <Badge variant={getStatusColor(status)}>{getStatusLabel(status)}</Badge>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, row) => (
        <Button
          variant="secondary"
          onClick={() => {
            setSelectedApplication(row);
            setNote(row.notes || '');
            setShowDetailsModal(true);
          }}
        >
          View Details
        </Button>
      ),
    },
  ];

  if (loading) {
    return (
      <div className="applications-loading">
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <div className="applications">
      <div className="page-header">
        <div>
          <h1 className="page-title">Application Tracker</h1>
          <p className="page-description">
            Track all your job applications, interviews, and follow-ups in one place.
          </p>
        </div>
        <div className="view-toggle">
          <Button
            variant={viewMode === 'list' ? 'primary' : 'secondary'}
            onClick={() => setViewMode('list')}
          >
            List View
          </Button>
          <Button
            variant={viewMode === 'timeline' ? 'primary' : 'secondary'}
            onClick={() => setViewMode('timeline')}
          >
            Timeline View
          </Button>
        </div>
      </div>

      <div className="applications-stats">
        <Card className="stat-card-mini">
          <div className="stat-mini-value">{applications.length}</div>
          <div className="stat-mini-label">Total Applications</div>
        </Card>
        <Card className="stat-card-mini">
          <div className="stat-mini-value">
            {applications.filter(a => a.status === 'interview').length}
          </div>
          <div className="stat-mini-label">Interviews</div>
        </Card>
        <Card className="stat-card-mini">
          <div className="stat-mini-value">
            {applications.filter(a => a.status === 'offer').length}
          </div>
          <div className="stat-mini-label">Offers</div>
        </Card>
        <Card className="stat-card-mini">
          <div className="stat-mini-value">
            {Math.round((applications.filter(a => ['interview', 'offer'].includes(a.status)).length / Math.max(applications.length, 1)) * 100)}%
          </div>
          <div className="stat-mini-label">Response Rate</div>
        </Card>
      </div>

      {viewMode === 'list' ? (
        <Card>
          <DataTable
            columns={tableColumns}
            data={applications}
            emptyMessage="No applications yet. Start applying to jobs!"
          />
        </Card>
      ) : (
        <div className="timeline-view">
          {applications.length === 0 ? (
            <Card>
              <div className="empty-state">
                <p>No applications yet. Start applying to jobs!</p>
              </div>
            </Card>
          ) : (
            <div className="timeline">
              {applications.map((app, idx) => (
                <div key={app.id} className="timeline-item">
                  <div className="timeline-marker" />
                  <div className="timeline-content">
                    <Card>
                      <div className="timeline-header">
                        <div>
                          <h3 className="timeline-title">{app.jobTitle}</h3>
                          <p className="timeline-company">{app.company}</p>
                        </div>
                        <Badge variant={getStatusColor(app.status)}>
                          {getStatusLabel(app.status)}
                        </Badge>
                      </div>
                      <div className="timeline-meta">
                        <span>Applied: {new Date(app.appliedDate).toLocaleDateString()}</span>
                        {app.interviewDate && (
                          <>
                            <span>•</span>
                            <span>Interview: {new Date(app.interviewDate).toLocaleDateString()}</span>
                          </>
                        )}
                      </div>
                      {app.notes && (
                        <div className="timeline-notes">
                          <strong>Notes:</strong> {app.notes}
                        </div>
                      )}
                      <Button
                        variant="secondary"
                        onClick={() => {
                          setSelectedApplication(app);
                          setNote(app.notes || '');
                          setShowDetailsModal(true);
                        }}
                      >
                        View Details
                      </Button>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {showDetailsModal && selectedApplication && (
        <Modal
          isOpen={showDetailsModal}
          onClose={() => {
            setShowDetailsModal(false);
            setSelectedApplication(null);
            setNote('');
          }}
          title="Application Details"
          size="medium"
        >
          <div className="application-details">
            <div className="detail-section">
              <h4>Job Information</h4>
              <div className="detail-row">
                <span className="detail-label">Position:</span>
                <span className="detail-value">{selectedApplication.jobTitle}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Company:</span>
                <span className="detail-value">{selectedApplication.company}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Applied Date:</span>
                <span className="detail-value">
                  {new Date(selectedApplication.appliedDate).toLocaleDateString()}
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Status:</span>
                <Badge variant={getStatusColor(selectedApplication.status)}>
                  {getStatusLabel(selectedApplication.status)}
                </Badge>
              </div>
              {selectedApplication.interviewDate && (
                <div className="detail-row">
                  <span className="detail-label">Interview Date:</span>
                  <span className="detail-value">
                    {new Date(selectedApplication.interviewDate).toLocaleDateString()}
                  </span>
                </div>
              )}
            </div>

            <div className="detail-section">
              <h4>Notes</h4>
              <textarea
                className="notes-editor"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Add notes about this application..."
                rows={5}
              />
              <Button
                variant="primary"
                onClick={() => handleSaveNote(selectedApplication.id)}
                className="save-note-btn"
              >
                Save Note
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Applications;

