import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Layout.css';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/signin');
  };

const navigation = [
  { path: '/dashboard', label: 'Dashboard', icon: `${process.env.PUBLIC_URL}/images/icons/dashboard.png` },
  { path: '/cv', label: 'CV Management', icon: `${process.env.PUBLIC_URL}/images/icons/cv.png` },
  { path: '/profile', label: 'Skills & Profile', icon: `${process.env.PUBLIC_URL}/images/icons/profile.png` },
  { path: '/career-paths', label: 'Career Paths', icon: `${process.env.PUBLIC_URL}/images/icons/career.png` },
  { path: '/jobs', label: 'Job Matching', icon: `${process.env.PUBLIC_URL}/images/icons/jobs.png` },
  { path: '/cover-letters', label: 'Cover Letters', icon: `${process.env.PUBLIC_URL}/images/icons/coverletters.png` },
  { path: '/applications', label: 'Applications', icon: `${process.env.PUBLIC_URL}/images/icons/applications.png` },
  { path: '/settings', label: 'Settings', icon: `${process.env.PUBLIC_URL}/images/icons/settings.png` },
];


  const getBreadcrumbs = () => {
    const path = location.pathname;
    const parts = path.split('/').filter(Boolean);
    const breadcrumbs = [{ label: 'Home', path: '/dashboard' }];

    if (parts.length > 0 && parts[0] !== 'dashboard') {
      const navItem = navigation.find(nav => nav.path === `/${parts[0]}`);
      if (navItem) {
        breadcrumbs.push({ label: navItem.label, path: navItem.path });
      }
    }

    return breadcrumbs;
  };

  return (
    <div className="layout">
      <header className="layout-header">
        <div className="header-left">
          <button
            className="sidebar-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle sidebar"
          >
            ☰
          </button>
          <Link to="/dashboard" className="header-logo">
            <img
              src={`${process.env.PUBLIC_URL}/images/logo0.png`}
              alt="JobPath AI"
              className="logo-img"
            />
            <span className="logo-text">JobPath AI</span>
          </Link>
        </div>
        <div className="header-right">
          <div className="user-menu">
            <div className="user-info">
              <span className="user-name">
                {user?.first_name || user?.username || 'User'}
              </span>
              <span className="user-email">{user?.email}</span>
            </div>
            <div className="user-menu-dropdown">
              <Link to="/settings" className="menu-item">
                Settings
              </Link>
              <button onClick={handleLogout} className="menu-item">
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="layout-body">
        <aside className={`layout-sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
          <nav className="sidebar-nav">
            {navigation.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-item ${isActive ? 'nav-item-active' : ''}`}
                  onClick={() => setSidebarOpen(false)}
                >
<img src={item.icon} alt={item.label} className="nav-icon" />
                  <span className="nav-label">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        {sidebarOpen && (
          <div
            className="sidebar-overlay"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <main className="layout-main">
          <div className="breadcrumb-container">
            {getBreadcrumbs().map((crumb, index) => (
              <React.Fragment key={crumb.path}>
                {index > 0 && <span className="breadcrumb-separator">/</span>}
                <Link
                  to={crumb.path}
                  className={`breadcrumb-item ${index === getBreadcrumbs().length - 1 ? 'breadcrumb-current' : ''}`}
                >
                  {crumb.label}
                </Link>
              </React.Fragment>
            ))}
          </div>
          <div className="layout-content">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default Layout;

