import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../services/api';

export default function Home() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const oauthError = searchParams.get('error');
    if (oauthError) {
      setError(decodeURIComponent(oauthError));
    }

    api.getAuthStatus()
      .then((data) => {
        if (data.authenticated) {
          navigate('/dashboard', { replace: true });
        }
      })
      .finally(() => setLoading(false));
  }, [navigate, searchParams]);

  if (loading) {
    return (
      <div className="page-center">
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className="page">
      <div className="hero-card">
        <div className="logo-ring">IG</div>
        <p className="eyebrow">Instagram Analytics POC</p>
        <h1>Measure your Instagram post performance</h1>
        <p className="subtitle">
          Connect your Instagram Business account, paste a post or reel link, and
          instantly view likes, views, reach, and more.
        </p>

        {error && <div className="alert error">{error}</div>}

        <a href={api.loginUrl()} className="btn btn-primary">
          Continue with Instagram
        </a>

        <ul className="feature-list">
          <li>Secure OAuth login via Meta</li>
        </ul>
      </div>
    </div>
  );
}
