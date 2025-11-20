import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import SplitLayout from '../components/SplitLayout';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import './Auth.css';

const SignUp = () => {
  const navigate = useNavigate();
  const { register, isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    passwordConfirm: '',
    userType: 'candidate',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleUserTypeChange = (userType) => {
    setFormData(prev => ({
      ...prev,
      userType,
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (!formData.passwordConfirm) {
      newErrors.passwordConfirm = 'Please confirm your password';
    } else if (formData.password !== formData.passwordConfirm) {
      newErrors.passwordConfirm = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const partnerLogos = [
    'LinkedIn',
    'Indeed',
    'Glassdoor',
    'Monster',
    'Google for Jobs',
    'GitHub',
  ];

  const highlights = [
    {
      title: 'Smart onboarding',
      description: 'Map your skills and goals in minutes with conversational intake.',
    },
    {
      title: 'Talent-ready assets',
      description: 'Launch polished CVs, cover letters, and recruiter messaging instantly.',
    },
    {
      title: 'Career co-pilot',
      description: 'Stay aligned with market demand through continuous AI recommendations.',
    },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setLoading(true);

    const nameParts = formData.name.trim().split(' ');
    const first_name = nameParts[0] || '';
    const last_name = nameParts.slice(1).join(' ') || '';

    const result = await register({
      username: formData.email.split('@')[0] + Date.now(),
      email: formData.email,
      password: formData.password,
      password_confirm: formData.passwordConfirm,
      first_name,
      last_name,
      user_type: formData.userType,
    });

    setLoading(false);

    if (result.success) {
      navigate('/signin');
    } else {
      setErrors({ submit: result.error });
    }
  };

  const handleSocialLogin = (provider) => {
    console.log(`${provider} login clicked`);
  };

  const leftContent = (
    <div className="auth-form-container">
      <div className="logo-section">
        <div className="logo-container">
          <img
            src={`${process.env.PUBLIC_URL}/images/logo.png`}
            alt="JobPath AI"
            className="brand-logo"
          />
          <div className="logo-subtitle">Build career momentum with AI precision</div>
        </div>
       
      </div>

      <Card>
        <div className="auth-header">
          <h1 className="auth-title">Create your JobPath account</h1>
          <p className="auth-description">
            Join the platform that equips candidates and recruiters with real-time career intelligence.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="user-type-selection">
            <label className="user-type-label">Sign up as</label>
            <div className="user-type-options">
              <button
                type="button"
                className={`user-type-btn ${formData.userType === 'candidate' ? 'active' : ''}`}
                onClick={() => handleUserTypeChange('candidate')}
              >
                <span className="user-type-icon" role="img" aria-label="candidate">
                  👤
                </span>
                <span>Candidate</span>
              </button>
              <button
                type="button"
                className={`user-type-btn ${formData.userType === 'recruiter' ? 'active' : ''}`}
                onClick={() => handleUserTypeChange('recruiter')}
              >
                <span className="user-type-icon" role="img" aria-label="recruiter">
                  🏢
                </span>
                <span>Recruiter</span>
              </button>
            </div>
          </div>

          <Input
            type="text"
            name="name"
            placeholder="Full name"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
          />

          <Input
            type="email"
            name="email"
            placeholder="Work email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
          />

          <Input
            type="password"
            name="password"
            placeholder="Password (min. 8 characters)"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
          />

          <Input
            type="password"
            name="passwordConfirm"
            placeholder="Confirm password"
            value={formData.passwordConfirm}
            onChange={handleChange}
            error={errors.passwordConfirm}
          />

          {errors.submit && (
            <div className="error-message">{errors.submit}</div>
          )}

          <Button
            type="submit"
            variant="primary"
            loading={loading}
            disabled={loading}
          >
            Create account
          </Button>

          <div className="social-login-section">
            <Button
              type="button"
              variant="social"
              onClick={() => handleSocialLogin('google')}
            >
              Continue with Google
            </Button>
            <Button
              type="button"
              variant="social"
              onClick={() => handleSocialLogin('apple')}
            >
              Continue with Apple
            </Button>
          </div>

          <div className="auth-footer">
            <p>
              Already have an account?{' '}
              <Link to="/signin" className="auth-link">
                Sign in
              </Link>
            </p>
          </div>
        </form>
      </Card>
    </div>
  );

  const rightContent = (
    <div className="auth-branding">
      <div className="branding-content">
        <div className="branding-pill">JobPath AI</div>
        <h2 className="branding-title">Align talent potential with opportunity</h2>
        <p className="branding-lede">
          Whether you&apos;re building a career or a team, JobPath AI delivers the insights and assets
          you need to move confidently toward the next hire.
        </p>

        <div className="branding-highlights">
          {highlights.map(({ title, description }) => (
            <div key={title} className="highlight-card">
              <h3 className="highlight-title">{title}</h3>
              <p className="highlight-description">{description}</p>
            </div>
          ))}
        </div>

        <div className="branding-metric">
          <span className="metric-value">4.8/5</span>
          <span className="metric-caption">Average satisfaction from JobPath early adopters.</span>
        </div>
      </div>
    </div>
  );

  return <SplitLayout leftContent={leftContent} rightContent={rightContent} />;
};

export default SignUp;
