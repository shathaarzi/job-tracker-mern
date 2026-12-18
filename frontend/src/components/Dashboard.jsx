import { useCallback, useEffect, useState } from 'react';
import { apiRequest } from '../api/client';

const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

export default function Dashboard({ user, onLogout }) {
  const [applications, setApplications] = useState([]);
  const [summary, setSummary] = useState({ total: 0, Applied: 0, Interview: 0, Offer: 0, Rejected: 0 });
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    companyName: '',
    role: '',
    description: '',
    appliedDate: new Date().toISOString().slice(0, 10),
    status: 'Applied',
  });

  const loadApplications = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (statusFilter !== 'all') params.set('status', statusFilter);
      if (search.trim()) params.set('q', search.trim());
      const qs = params.toString();
      const data = await apiRequest(`/applications${qs ? `?${qs}` : ''}`);
      setApplications(data.applications);
      setSummary(data.summary);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search]);

  useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  async function handleAdd(e) {
    e.preventDefault();
    setError('');
    try {
      await apiRequest('/applications', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      setForm({
        companyName: '',
        role: '',
        description: '',
        appliedDate: new Date().toISOString().slice(0, 10),
        status: 'Applied',
      });
      loadApplications();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleStatusChange(id, status) {
    try {
      await apiRequest(`/applications/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      loadApplications();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await apiRequest(`/applications/${id}`, { method: 'DELETE' });
      loadApplications();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <header className="topbar">
        <div>
          <h1>Job Application Tracker</h1>
          <p className="subtitle">Welcome back, {user.name} (@{user.username})</p>
        </div>
        <button type="button" className="btn secondary" onClick={onLogout}>
          Logout
        </button>
      </header>

      {error && <div className="alert error">{error}</div>}

      <section className="stats-grid">
        <div className="stat-card"><span>Total</span><strong>{summary.total}</strong></div>
        <div className="stat-card"><span>Applied</span><strong>{summary.Applied}</strong></div>
        <div className="stat-card"><span>Interview</span><strong>{summary.Interview}</strong></div>
        <div className="stat-card"><span>Offer</span><strong>{summary.Offer}</strong></div>
      </section>

      <section className="card">
        <h2>Add New Application</h2>
        <form onSubmit={handleAdd} className="add-form">
          <input
            type="text"
            required
            placeholder="Company Name (e.g. Frigga Cloud)"
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
          />
          <input
            type="text"
            required
            placeholder="Role (e.g. Software Developer Intern)"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          />
          <input
            type="date"
            value={form.appliedDate}
            onChange={(e) => setForm({ ...form, appliedDate: e.target.value })}
          />
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <input
            type="text"
            className="full-width"
            placeholder="Description / Job link / Notes (optional)"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <button type="submit" className="btn primary">Add Application</button>
        </form>
      </section>

      <section className="card">
        <div className="list-header">
          <h2>Your Applications ({applications.length})</h2>
          <div className="filters">
            <input
              type="text"
              placeholder="Search company or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="all">All Statuses</option>
              {STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <p className="muted">Loading applications...</p>
        ) : applications.length === 0 ? (
          <p className="muted">No applications found. Add your first one above!</p>
        ) : (
          <div className="app-list">
            {applications.map((app) => (
              <div key={app._id} className="app-item">
                <div>
                  <h3>{app.companyName} — <span>{app.role}</span></h3>
                  {app.description && <p className="desc">{app.description}</p>}
                  <p className="meta">
                    Applied: {new Date(app.appliedDate).toLocaleDateString()}
                  </p>
                </div>
                <div className="actions">
                  <select
                    value={app.status}
                    onChange={(e) => handleStatusChange(app._id, e.target.value)}
                    className={`badge ${app.status.toLowerCase()}`}
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    className="btn danger"
                    onClick={() => handleDelete(app._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}