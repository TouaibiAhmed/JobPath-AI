import React, { useState, useEffect } from 'react';
import { useToast } from '../components/Toast';
import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import Input from '../components/Input';
import Modal from '../components/Modal';
import { skillsService } from '../services/skillsService';
import './Profile.css';

const Profile = () => {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState('skills');
  const [skills, setSkills] = useState({ extracted: [], manual: [] });
  const [recommendedSkills, setRecommendedSkills] = useState([]);
  const [education, setEducation] = useState([]);
  const [experience, setExperience] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddSkillModal, setShowAddSkillModal] = useState(false);
  const [showAddEduModal, setShowAddEduModal] = useState(false);
  const [showAddExpModal, setShowAddExpModal] = useState(false);
  const [newSkill, setNewSkill] = useState({ name: '', category: 'technical', proficiency: 50 });

  useEffect(() => {
    loadProfileData();
  }, []);

  const loadProfileData = async () => {
    try {
      setLoading(true);
      const [skillsRes, recommendedRes, eduRes, expRes] = await Promise.all([
        skillsService.getAllSkills(),
        skillsService.getRecommendedSkills(),
        skillsService.getEducation(),
        skillsService.getExperience(),
      ]);
      setSkills(skillsRes.data || { extracted: [], manual: [] });
      setRecommendedSkills(recommendedRes.data || []);
      setEducation(eduRes.data || []);
      setExperience(expRes.data || []);
    } catch (error) {
      showToast('Failed to load profile data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAddSkill = async () => {
    if (!newSkill.name.trim()) {
      showToast('Please enter a skill name', 'error');
      return;
    }

    try {
      await skillsService.addSkill(newSkill);
      showToast('Skill added successfully', 'success');
      setShowAddSkillModal(false);
      setNewSkill({ name: '', category: 'technical', proficiency: 50 });
      await loadProfileData();
    } catch (error) {
      showToast('Failed to add skill', 'error');
    }
  };

  const handleDeleteSkill = async (skillId) => {
    if (!window.confirm('Are you sure you want to delete this skill?')) {
      return;
    }

    try {
      await skillsService.deleteSkill(skillId);
      showToast('Skill deleted successfully', 'success');
      await loadProfileData();
    } catch (error) {
      showToast('Failed to delete skill', 'error');
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      technical: 'primary',
      soft: 'info',
      tools: 'success',
    };
    return colors[category] || 'default';
  };

  const allSkills = [...skills.extracted, ...skills.manual];

  if (loading) {
    return (
      <div className="profile-loading">
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <div className="profile">
      <div className="page-header">
        <h1 className="page-title">Skills & Profile</h1>
        <p className="page-description">
          Manage your skills, education, and experience to improve job matching.
        </p>
      </div>

      <div className="profile-tabs">
        <button
          className={`tab-button ${activeTab === 'skills' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('skills')}
        >
          Skills
        </button>
        <button
          className={`tab-button ${activeTab === 'education' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('education')}
        >
          Education
        </button>
        <button
          className={`tab-button ${activeTab === 'experience' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('experience')}
        >
          Experience
        </button>
      </div>

      {activeTab === 'skills' && (
        <div className="profile-content">
          <div className="profile-section">
            <Card>
              <div className="section-header">
                <h2 className="section-title">Your Skills</h2>
                <Button
                  variant="primary"
                  onClick={() => setShowAddSkillModal(true)}
                >
                  Add Skill
                </Button>
              </div>

              {allSkills.length === 0 ? (
                <div className="empty-state">
                  <p>No skills added yet. Add skills to improve job matching!</p>
                </div>
              ) : (
                <div className="skills-grid">
                  {allSkills.map((skill) => (
                    <div key={skill.id} className="skill-card">
                      <div className="skill-header">
                        <h3 className="skill-name">{skill.name}</h3>
                        <Badge variant={getCategoryColor(skill.category)}>
                          {skill.category}
                        </Badge>
                      </div>
                      <div className="skill-proficiency">
                        <div className="proficiency-bar">
                          <div
                            className="proficiency-fill"
                            style={{ width: `${skill.proficiency}%` }}
                          />
                        </div>
                        <span className="proficiency-value">{skill.proficiency}%</span>
                      </div>
                      <div className="skill-source">
                        Source: {skill.source === 'cv' ? 'Extracted from CV' : 'Manual'}
                      </div>
                      {skill.source === 'manual' && (
                        <Button
                          variant="secondary"
                          onClick={() => handleDeleteSkill(skill.id)}
                          className="delete-skill-btn"
                        >
                          Delete
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>

          {recommendedSkills.length > 0 && (
            <div className="profile-section">
              <Card>
                <div className="section-header">
                  <h2 className="section-title">Recommended Skills</h2>
                </div>
                <div className="recommended-skills">
                  {recommendedSkills.map((skill, idx) => (
                    <div key={idx} className="recommended-skill-item">
                      <div className="recommended-skill-info">
                        <h4 className="recommended-skill-name">{skill.name}</h4>
                        <p className="recommended-skill-reason">{skill.reason}</p>
                        <div className="recommended-skill-meta">
                          <Badge variant={getCategoryColor(skill.category)}>
                            {skill.category}
                          </Badge>
                          <Badge variant={skill.demand === 'high' ? 'warning' : 'info'}>
                            {skill.demand} demand
                          </Badge>
                        </div>
                      </div>
                      <Button
                        variant="primary"
                        onClick={() => {
                          setNewSkill({
                            name: skill.name,
                            category: skill.category,
                            proficiency: 50,
                          });
                          setShowAddSkillModal(true);
                        }}
                      >
                        Add
                      </Button>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}
        </div>
      )}

      {activeTab === 'education' && (
        <div className="profile-content">
          <Card>
            <div className="section-header">
              <h2 className="section-title">Education</h2>
              <Button
                variant="primary"
                onClick={() => setShowAddEduModal(true)}
              >
                Add Education
              </Button>
            </div>
            {education.length === 0 ? (
              <div className="empty-state">
                <p>No education entries yet.</p>
              </div>
            ) : (
              <div className="education-list">
                {education.map((edu) => (
                  <div key={edu.id} className="education-item">
                    <h3 className="education-degree">{edu.degree}</h3>
                    <p className="education-school">{edu.school}</p>
                    <p className="education-year">Graduated: {edu.graduationYear}</p>
                    {edu.gpa && <p className="education-gpa">GPA: {edu.gpa}</p>}
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      )}

      {activeTab === 'experience' && (
        <div className="profile-content">
          <Card>
            <div className="section-header">
              <h2 className="section-title">Experience</h2>
              <Button
                variant="primary"
                onClick={() => setShowAddExpModal(true)}
              >
                Add Experience
              </Button>
            </div>
            {experience.length === 0 ? (
              <div className="empty-state">
                <p>No experience entries yet.</p>
              </div>
            ) : (
              <div className="experience-list">
                {experience.map((exp) => (
                  <div key={exp.id} className="experience-item">
                    <div className="experience-header">
                      <h3 className="experience-title">{exp.title}</h3>
                      <span className="experience-dates">
                        {exp.startDate} - {exp.endDate}
                      </span>
                    </div>
                    <p className="experience-company">{exp.company}</p>
                    {exp.location && <p className="experience-location">{exp.location}</p>}
                    <p className="experience-description">{exp.description}</p>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      )}

      {showAddSkillModal && (
        <Modal
          isOpen={showAddSkillModal}
          onClose={() => {
            setShowAddSkillModal(false);
            setNewSkill({ name: '', category: 'technical', proficiency: 50 });
          }}
          title="Add Skill"
        >
          <div className="modal-form">
            <Input
              placeholder="Skill name"
              value={newSkill.name}
              onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
            />
            <select
              className="form-select"
              value={newSkill.category}
              onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })}
            >
              <option value="technical">Technical</option>
              <option value="soft">Soft Skills</option>
              <option value="tools">Tools</option>
            </select>
            <div className="proficiency-input">
              <label>Proficiency: {newSkill.proficiency}%</label>
              <input
                type="range"
                min="0"
                max="100"
                value={newSkill.proficiency}
                onChange={(e) => setNewSkill({ ...newSkill, proficiency: parseInt(e.target.value) })}
              />
            </div>
            <Button variant="primary" onClick={handleAddSkill}>
              Add Skill
            </Button>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Profile;

