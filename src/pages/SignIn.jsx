import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import SplitLayout from '../components/SplitLayout';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import './Auth.css';

const SignIn = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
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

  const validate = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setLoading(true);
    const result = await login(formData.email, formData.password);
    setLoading(false);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setErrors({ submit: result.error });
    }
  };

  const handleSocialLogin = (provider) => {
    console.log(`${provider} login clicked`);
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
      title: 'AI-tailored guidance',
      description: 'Receive personalised prompts that elevate every application.',
    },
    {
      title: 'Live market insights',
      description: 'Track trending roles and stay aligned with recruiter expectations.',
    },
    {
      title: 'Portfolio-ready assets',
      description: 'Generate CV, cover letter, and profile updates with one click.',
    },
  ];

  const leftContent = (
    <div className="auth-form-container">
      <div className="logo-section">
        <div className="logo-container">
          <img
            src={`${process.env.PUBLIC_URL}/images/logo.png`}
            alt="JobPath AI"
            className="brand-logo"
          />
          <div className="logo-subtitle">Career intelligence for modern talent</div>
        </div>
       
      </div>

      <Card>
        <div className="auth-header">
          <h1 className="auth-title">Welcome back</h1>
          <p className="auth-description">
            Sign in to pick up where you left off and keep your job search in motion.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <Input
            type="email"
            name="email"
            placeholder="Work Email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
          />

          <Input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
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
            Sign In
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
              Don't have an account?{' '}
              <Link to="/signup" className="auth-link">
                Sign up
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
        <h2 className="branding-title">Give every application a data-backed edge</h2>
        <p className="branding-lede">
          JobPath AI combines market intelligence with AI coaching to help candidates and teams
          move from profile to interview—faster.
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
          <span className="metric-value">92%</span>
          <span className="metric-caption">of candidates see stronger recruiter engagement in 30 days.</span>
        </div>
      </div>
    </div>
  );

  return <SplitLayout leftContent={leftContent} rightContent={rightContent} />;
};

export default SignIn;

