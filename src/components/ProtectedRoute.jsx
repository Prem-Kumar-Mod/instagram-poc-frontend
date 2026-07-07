import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { api } from '../services/api';

export default function ProtectedRoute({ children }) {
  const [status, setStatus] = useState({ loading: true, authenticated: false });

  useEffect(() => {
    api.getAuthStatus()
      .then((data) => setStatus({ loading: false, authenticated: data.authenticated }))
      .catch(() => setStatus({ loading: false, authenticated: false }));
  }, []);

  if (status.loading) {
    return (
      <div className="page-center">
        <div className="spinner" />
        <p>Checking authentication...</p>
      </div>
    );
  }

  if (!status.authenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
}
