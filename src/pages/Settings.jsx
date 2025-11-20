import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import './Settings.css';

const Settings = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: user?.first_name || '',
    lastName: user?.last_name || '',
    email: user?.email || '',
    username: user?.username || '',
  });
  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    jobMatches: true,
    applicationUpdates: true,
    weeklyDigest: false,
  });
  const [privacy, setPrivacy] = useState({
    profileVisibility: 'public',
    showEmail: false,
    showPhone: false,
  });

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      // TODO: Replace with actual API call
      // await axios.patch(`${API_URL}/auth/profile/`, profileData);
      showToast('Profile updated successfully', 'success');
    } catch (error) {
      showToast('Failed to update profile', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleNotificationChange = (key) => {
    setNotifications({ ...notifications, [key]: !notifications[key] });
    showToast('Notification preferences updated', 'success');
  };

  const handlePrivacyChange = (key, value) => {
    setPrivacy({ ...privacy, [key]: value });
    showToast('Privacy settings updated', 'success');
  };

  const handleExportData = async () => {
    try {
      // TODO: Replace with actual API call
      showToast('Data export initiated. You will receive an email shortly.', 'info');
    } catch (error) {
      showToast('Failed to export data', 'error');
    }
  };

  const handleDeleteAccount = async () => {
    if (!window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      return;
    }

    if (!window.confirm('This will permanently delete all your data. Type DELETE to confirm.')) {
      return;
    }

    try {
      // TODO: Replace with actual API call
      showToast('Account deletion requested', 'warning');
    } catch (error) {
      showToast('Failed to delete account', 'error');
    }
  };

  return (
    <div className="settings">
      <div className="page-header">
        <h1 className="page-title">Settings</h1>
        <p className="page-description">
          Manage your account settings, preferences, and privacy.
        </p>
      </div>

      <div className="settings-tabs">
        <button
          className={`tab-button ${activeTab === 'profile' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          Profile
        </button>
        <button
          className={`tab-button ${activeTab === 'notifications' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('notifications')}
        >
          Notifications
        </button>
        <button
          className={`tab-button ${activeTab === 'privacy' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('privacy')}
        >
          Privacy
        </button>
        <button
          className={`tab-button ${activeTab === 'data' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('data')}
        >
          Data & Export
        </button>
      </div>

      {activeTab === 'profile' && (
        <Card>
          <form onSubmit={handleProfileUpdate} className="settings-form">
            <h2 className="settings-section-title">Profile Information</h2>
            <div className="form-grid">
              <div>
                <label className="input-label">First Name</label>
                <Input
                  placeholder="First Name"
                  value={profileData.firstName}
                  onChange={(e) => setProfileData({ ...profileData, firstName: e.target.value })}
                />
              </div>
              <div>
                <label className="input-label">Last Name</label>
                <Input
                  placeholder="Last Name"
                  value={profileData.lastName}
                  onChange={(e) => setProfileData({ ...profileData, lastName: e.target.value })}
                />
              </div>
              <div>
                <label className="input-label">Email</label>
                <Input
                  type="email"
                  placeholder="Email"
                  value={profileData.email}
                  onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                />
              </div>
              <div>
                <label className="input-label">Username</label>
                <Input
                  placeholder="Username"
                  value={profileData.username}
                  onChange={(e) => setProfileData({ ...profileData, username: e.target.value })}
                />
              </div>
            </div>
            <Button type="submit" variant="primary" loading={loading}>
              Save Changes
            </Button>
          </form>
        </Card>
      )}

      {activeTab === 'notifications' && (
        <Card>
          <h2 className="settings-section-title">Notification Preferences</h2>
          <div className="settings-list">
            <div className="setting-item">
              <div className="setting-info">
                <h3 className="setting-name">Email Alerts</h3>
                <p className="setting-description">Receive email notifications for important updates</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={notifications.emailAlerts}
                  onChange={() => handleNotificationChange('emailAlerts')}
                />
                <span className="toggle-slider" />
              </label>
            </div>
            <div className="setting-item">
              <div className="setting-info">
                <h3 className="setting-name">Job Matches</h3>
                <p className="setting-description">Get notified when new jobs match your profile</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={notifications.jobMatches}
                  onChange={() => handleNotificationChange('jobMatches')}
                />
                <span className="toggle-slider" />
              </label>
            </div>
            <div className="setting-item">
              <div className="setting-info">
                <h3 className="setting-name">Application Updates</h3>
                <p className="setting-description">Notifications about your job applications</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={notifications.applicationUpdates}
                  onChange={() => handleNotificationChange('applicationUpdates')}
                />
                <span className="toggle-slider" />
              </label>
            </div>
            <div className="setting-item">
              <div className="setting-info">
                <h3 className="setting-name">Weekly Digest</h3>
                <p className="setting-description">Weekly summary of your career progress</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={notifications.weeklyDigest}
                  onChange={() => handleNotificationChange('weeklyDigest')}
                />
                <span className="toggle-slider" />
              </label>
            </div>
          </div>
        </Card>
      )}

      {activeTab === 'privacy' && (
        <Card>
          <h2 className="settings-section-title">Privacy Settings</h2>
          <div className="settings-list">
            <div className="setting-item">
              <div className="setting-info">
                <h3 className="setting-name">Profile Visibility</h3>
                <p className="setting-description">Control who can see your profile</p>
              </div>
              <select
                className="privacy-select"
                value={privacy.profileVisibility}
                onChange={(e) => handlePrivacyChange('profileVisibility', e.target.value)}
              >
                <option value="public">Public</option>
                <option value="private">Private</option>
                <option value="connections">Connections Only</option>
              </select>
            </div>
            <div className="setting-item">
              <div className="setting-info">
                <h3 className="setting-name">Show Email</h3>
                <p className="setting-description">Display your email on your profile</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={privacy.showEmail}
                  onChange={() => handlePrivacyChange('showEmail', !privacy.showEmail)}
                />
                <span className="toggle-slider" />
              </label>
            </div>
            <div className="setting-item">
              <div className="setting-info">
                <h3 className="setting-name">Show Phone</h3>
                <p className="setting-description">Display your phone number on your profile</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={privacy.showPhone}
                  onChange={() => handlePrivacyChange('showPhone', !privacy.showPhone)}
                />
                <span className="toggle-slider" />
              </label>
            </div>
          </div>
        </Card>
      )}

      {activeTab === 'data' && (
        <Card>
          <h2 className="settings-section-title">Data & Export</h2>
          <div className="data-section">
            <div className="data-item">
              <div className="data-info">
                <h3 className="data-name">Export Your Data</h3>
                <p className="data-description">
                  Download a copy of all your data including CVs, applications, and profile information
                </p>
              </div>
              <Button variant="primary" onClick={handleExportData}>
                Export Data
              </Button>
            </div>
            <div className="data-item danger-zone">
              <div className="data-info">
                <h3 className="data-name">Delete Account</h3>
                <p className="data-description">
                  Permanently delete your account and all associated data. This action cannot be undone.
                </p>
              </div>
              <button
                className="btn btn-danger"
                onClick={handleDeleteAccount}
              >
                Delete Account
              </button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

export default Settings;

