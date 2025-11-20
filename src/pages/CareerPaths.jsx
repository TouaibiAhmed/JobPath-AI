import React, { useState, useEffect } from 'react';
import { useToast } from '../components/Toast';
import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import Modal from '../components/Modal';
import './CareerPaths.css';

const CareerPaths = () => {
  const { showToast } = useToast();
  const [careerPaths, setCareerPaths] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPath, setSelectedPath] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  useEffect(() => {
    loadCareerPaths();
  }, []);

  const loadCareerPaths = async () => {
    // Mock data - replace with actual API call
    setTimeout(() => {
      setCareerPaths([
        {
          id: 1,
          title: 'Senior Full Stack Developer',
          description: 'Lead development of end-to-end web applications',
          requiredSkills: ['React', 'Node.js', 'AWS', 'TypeScript', 'PostgreSQL'],
          currentSkills: ['React', 'Node.js', 'JavaScript'],
          missingSkills: ['AWS', 'TypeScript', 'PostgreSQL'],
          marketDemand: 'high',
          avgSalary: '$120,000 - $150,000',
          growthRate: '+15%',
          learningResources: [
            { title: 'AWS Certified Solutions Architect', type: 'certification' },
            { title: 'TypeScript Deep Dive', type: 'course' },
          ],
        },
        {
          id: 2,
          title: 'Frontend Architect',
          description: 'Design and implement scalable frontend architectures',
          requiredSkills: ['React', 'TypeScript', 'GraphQL', 'Design Systems'],
          currentSkills: ['React', 'JavaScript'],
          missingSkills: ['TypeScript', 'GraphQL', 'Design Systems'],
          marketDemand: 'high',
          avgSalary: '$130,000 - $160,000',
          growthRate: '+12%',
          learningResources: [
            { title: 'Advanced React Patterns', type: 'course' },
            { title: 'GraphQL API Design', type: 'course' },
          ],
        },
        {
          id: 3,
          title: 'DevOps Engineer',
          description: 'Automate infrastructure and deployment pipelines',
          requiredSkills: ['Docker', 'Kubernetes', 'CI/CD', 'AWS', 'Terraform'],
          currentSkills: ['AWS'],
          missingSkills: ['Docker', 'Kubernetes', 'CI/CD', 'Terraform'],
          marketDemand: 'very-high',
          avgSalary: '$110,000 - $140,000',
          growthRate: '+20%',
          learningResources: [
            { title: 'Docker & Kubernetes Mastery', type: 'course' },
            { title: 'AWS DevOps Professional', type: 'certification' },
          ],
        },
      ]);
      setLoading(false);
    }, 500);
  };

  const handleSetGoal = (pathId) => {
    showToast('Career path set as goal!', 'success');
    // TODO: API call to set career goal
  };

  const getDemandColor = (demand) => {
    const colors = {
      'very-high': 'danger',
      high: 'warning',
      medium: 'info',
      low: 'default',
    };
    return colors[demand] || 'default';
  };

  const calculateMatch = (path) => {
    const total = path.requiredSkills.length;
    const matched = path.currentSkills.length;
    return Math.round((matched / total) * 100);
  };

  if (loading) {
    return (
      <div className="career-paths-loading">
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <div className="career-paths">
      <div className="page-header">
        <h1 className="page-title">Career Path Recommendations</h1>
        <p className="page-description">
          Discover career paths that match your skills and goals. Set goals and track your progress.
        </p>
      </div>

      <div className="career-paths-grid">
        {careerPaths.map((path) => {
          const matchScore = calculateMatch(path);
          return (
            <Card key={path.id} className="career-path-card">
              <div className="career-path-header">
                <div>
                  <h2 className="career-path-title">{path.title}</h2>
                  <p className="career-path-description">{path.description}</p>
                </div>
                <Badge variant={getDemandColor(path.marketDemand)}>
                  {path.marketDemand} demand
                </Badge>
              </div>

              <div className="career-path-match">
                <div className="match-score">
                  <span className="match-value">{matchScore}%</span>
                  <span className="match-label">Match</span>
                </div>
                <div className="match-bar">
                  <div
                    className="match-fill"
                    style={{ width: `${matchScore}%` }}
                  />
                </div>
              </div>

              <div className="career-path-details">
                <div className="detail-item">
                  <span className="detail-label">Avg. Salary:</span>
                  <span className="detail-value">{path.avgSalary}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Growth Rate:</span>
                  <span className="detail-value growth-positive">{path.growthRate}</span>
                </div>
              </div>

              <div className="career-path-skills">
                <h4 className="skills-title">Required Skills:</h4>
                <div className="skills-list">
                  {path.requiredSkills.map((skill, idx) => (
                    <Badge
                      key={idx}
                      variant={path.currentSkills.includes(skill) ? 'success' : 'default'}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="career-path-actions">
                <Button
                  variant="secondary"
                  onClick={() => {
                    setSelectedPath(path);
                    setShowDetailsModal(true);
                  }}
                >
                  View Details
                </Button>
                <Button
                  variant="primary"
                  onClick={() => handleSetGoal(path.id)}
                >
                  Set as Goal
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {showDetailsModal && selectedPath && (
        <Modal
          isOpen={showDetailsModal}
          onClose={() => {
            setShowDetailsModal(false);
            setSelectedPath(null);
          }}
          title={selectedPath.title}
          size="large"
        >
          <div className="career-path-details-full">
            <p className="path-description-full">{selectedPath.description}</p>

            <div className="details-section">
              <h4>Skills Gap Analysis</h4>
              <div className="skills-gap">
                <div className="gap-item">
                  <h5>Your Current Skills:</h5>
                  <div className="skills-list">
                    {selectedPath.currentSkills.map((skill, idx) => (
                      <Badge key={idx} variant="success">{skill}</Badge>
                    ))}
                  </div>
                </div>
                <div className="gap-item">
                  <h5>Missing Skills:</h5>
                  <div className="skills-list">
                    {selectedPath.missingSkills.map((skill, idx) => (
                      <Badge key={idx} variant="warning">{skill}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="details-section">
              <h4>Learning Resources</h4>
              <ul className="resources-list">
                {selectedPath.learningResources.map((resource, idx) => (
                  <li key={idx} className="resource-item">
                    <span className="resource-type">{resource.type}</span>
                    {resource.title}
                  </li>
                ))}
              </ul>
            </div>

            <div className="details-section">
              <h4>Market Information</h4>
              <div className="market-info">
                <div className="market-item">
                  <span className="market-label">Average Salary:</span>
                  <span className="market-value">{selectedPath.avgSalary}</span>
                </div>
                <div className="market-item">
                  <span className="market-label">Growth Rate:</span>
                  <span className="market-value growth-positive">{selectedPath.growthRate}</span>
                </div>
                <div className="market-item">
                  <span className="market-label">Market Demand:</span>
                  <Badge variant={getDemandColor(selectedPath.marketDemand)}>
                    {selectedPath.marketDemand}
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default CareerPaths;

