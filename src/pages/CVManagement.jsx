import React, { useState, useEffect, useRef } from 'react';
import { useToast } from '../components/Toast';
import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import Modal from '../components/Modal';
import { resumeService } from '../services/resumeService';
import './CVManagement.css';

const CVManagement = () => {
  const { showToast } = useToast();
  const [cvs, setCVs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [selectedCV, setSelectedCV] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    loadCVs();
  }, []);

  const loadCVs = async () => {
    try {
      setLoading(true);
      const response = await resumeService.getAllCVs();
      setCVs(response.data || []);
    } catch (error) {
      showToast('Failed to load CVs', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      await handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = async (e) => {
    if (e.target.files && e.target.files[0]) {
      await handleFileUpload(e.target.files[0]);
    }
  };

  const handleFileUpload = async (file) => {
    if (!file.type.includes('pdf') && !file.type.includes('doc')) {
      showToast('Please upload a PDF or DOC file', 'error');
      return;
    }

    try {
      setUploading(true);
      const response = await resumeService.uploadCV(file);
      showToast('CV uploaded successfully', 'success');
      await loadCVs();
      
      // Auto-analyze after upload
      if (response.data?.id) {
        setTimeout(() => {
          analyzeCV(response.data.id);
        }, 1000);
      }
    } catch (error) {
      showToast('Failed to upload CV', 'error');
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const analyzeCV = async (cvId) => {
    try {
      const response = await resumeService.analyzeCV(cvId);
      showToast('CV analyzed successfully', 'success');
      await loadCVs();
    } catch (error) {
      showToast('Failed to analyze CV', 'error');
    }
  };

  const handleDelete = async (cvId) => {
    if (!window.confirm('Are you sure you want to delete this CV?')) {
      return;
    }

    try {
      await resumeService.deleteCV(cvId);
      showToast('CV deleted successfully', 'success');
      await loadCVs();
    } catch (error) {
      showToast('Failed to delete CV', 'error');
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'success';
    if (score >= 75) return 'info';
    if (score >= 60) return 'warning';
    return 'danger';
  };

  if (loading) {
    return (
      <div className="cv-loading">
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <div className="cv-management">
      <div className="page-header">
        <h1 className="page-title">CV Management</h1>
        <p className="page-description">
          Upload and manage your CVs. Get AI-powered ATS scores and improvement suggestions.
        </p>
      </div>

      <div className="cv-upload-section">
        <Card>
          <div
            className={`upload-zone ${dragActive ? 'upload-zone-active' : ''} ${uploading ? 'upload-zone-uploading' : ''}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <div className="upload-content">
              <div className="upload-icon">📄</div>
              <h3 className="upload-title">
                {uploading ? 'Uploading...' : 'Drag & drop your CV here'}
              </h3>
              <p className="upload-description">
                or click to browse (PDF, DOC, DOCX)
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileSelect}
                className="file-input"
                disabled={uploading}
              />
              <Button
                variant="primary"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                loading={uploading}
              >
                {uploading ? 'Uploading...' : 'Select File'}
              </Button>
            </div>
          </div>
        </Card>
      </div>

      <div className="cv-list-section">
        <Card>
          <div className="section-header">
            <h2 className="section-title">Your CVs</h2>
            <span className="section-count">{cvs.length} CV{cvs.length !== 1 ? 's' : ''}</span>
          </div>

          {cvs.length === 0 ? (
            <div className="empty-state">
              <p>No CVs uploaded yet. Upload your first CV to get started!</p>
            </div>
          ) : (
            <div className="cv-list">
              {cvs.map((cv) => (
                <div key={cv.id} className="cv-item">
                  <div className="cv-item-main">
                    <div className="cv-item-info">
                      <h3 className="cv-item-filename">{cv.filename}</h3>
                      <div className="cv-item-meta">
                        <span>Version {cv.version}</span>
                        <span>•</span>
                        <span>{formatFileSize(cv.fileSize)}</span>
                        <span>•</span>
                        <span>{new Date(cv.uploadedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="cv-item-score">
                      {cv.status === 'analyzed' ? (
                        <>
                          <div className="score-value">
                            <Badge variant={getScoreColor(cv.atsScore)}>
                              {cv.atsScore}% ATS
                            </Badge>
                          </div>
                          <Button
                            variant="secondary"
                            onClick={() => analyzeCV(cv.id)}
                            className="analyze-btn"
                          >
                            Re-analyze
                          </Button>
                        </>
                      ) : (
                        <Badge variant="info">Analyzing...</Badge>
                      )}
                    </div>
                  </div>
                  
                  {cv.status === 'analyzed' && cv.aiSuggestions && cv.aiSuggestions.length > 0 && (
                    <div className="cv-suggestions">
                      <h4 className="suggestions-title">AI Suggestions:</h4>
                      <ul className="suggestions-list">
                        {cv.aiSuggestions.slice(0, 3).map((suggestion, idx) => (
                          <li key={idx} className={`suggestion-item suggestion-${suggestion.priority}`}>
                            <span className="suggestion-priority">{suggestion.priority}</span>
                            {suggestion.text}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="cv-item-actions">
                    <Button
                      variant="secondary"
                      onClick={() => {
                        setSelectedCV(cv);
                        setShowDetailsModal(true);
                      }}
                    >
                      View Details
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={() => handleDelete(cv.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {showDetailsModal && selectedCV && (
        <Modal
          isOpen={showDetailsModal}
          onClose={() => {
            setShowDetailsModal(false);
            setSelectedCV(null);
          }}
          title="CV Details"
          size="large"
        >
          <div className="cv-details">
            <div className="detail-row">
              <span className="detail-label">Filename:</span>
              <span className="detail-value">{selectedCV.filename}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">ATS Score:</span>
              <span className="detail-value">
                <Badge variant={getScoreColor(selectedCV.atsScore)}>
                  {selectedCV.atsScore}%
                </Badge>
              </span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Uploaded:</span>
              <span className="detail-value">
                {new Date(selectedCV.uploadedAt).toLocaleString()}
              </span>
            </div>
            {selectedCV.aiSuggestions && selectedCV.aiSuggestions.length > 0 && (
              <div className="detail-section">
                <h4>AI Improvement Suggestions</h4>
                <ul className="suggestions-list-full">
                  {selectedCV.aiSuggestions.map((suggestion, idx) => (
                    <li key={idx} className={`suggestion-item suggestion-${suggestion.priority}`}>
                      <span className="suggestion-priority">{suggestion.priority}</span>
                      {suggestion.text}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
};

export default CVManagement;

