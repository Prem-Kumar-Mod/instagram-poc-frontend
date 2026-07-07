import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import MetricsCard from '../components/MetricsCard';
import { api } from '../services/api';

export default function Dashboard() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [user, setUser] = useState(null);
  const [instagramUrl, setInstagramUrl] = useState('');
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (searchParams.get('login') === 'success') {
      setSuccess('Successfully connected to Instagram!');
      setSearchParams({}, { replace: true });
    }

    api.getAuthStatus().then((data) => {
      if (!data.authenticated) {
        navigate('/', { replace: true });
        return;
      }
      setUser(data);
    });
  }, [navigate, searchParams, setSearchParams]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    setMetrics(null);

    try {
      const result = await api.fetchMetrics(instagramUrl.trim());
      setMetrics(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await api.logout();
    navigate('/', { replace: true });
  };

  return (
    <div className="page dashboard-page">
      <header className="topbar">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>Instagram Metrics</h1>
        </div>
        <div className="user-actions">
          {user?.username && <span className="user-pill">@{user.username}</span>}
          {user?.pageName && <span className="user-pill muted">{user.pageName}</span>}
          <button type="button" className="btn btn-secondary" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-content">
        <section className="panel">
          <h2>Fetch post metrics</h2>
          <p className="subtitle">
            Paste a link to one of your Instagram posts or reels.
          </p>

          {success && <div className="alert success">{success}</div>}
          {error && <div className="alert error">{error}</div>}

          <form onSubmit={handleSubmit} className="metrics-form">
            <label htmlFor="instagramUrl">Instagram URL</label>
            <input
              id="instagramUrl"
              type="url"
              placeholder="https://www.instagram.com/reel/ABC123/"
              value={instagramUrl}
              onChange={(e) => setInstagramUrl(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Fetching metrics...' : 'Get Metrics'}
            </button>
          </form>
        </section>

        {metrics && <MetricsCard metrics={metrics} />}
      </main>
    </div>
  );
}
