import { useState } from 'react';
import { apiRequest } from '../api/client';

export default function AuthPage({ onLoginSuccess }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [form, setForm] = useState({
    name: '',
    username: '',
    email: '',
    age: '',
    phone: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      if (mode === 'register') {
        await apiRequest('/auth/register', {
          method: 'POST',
          body: JSON.stringify({
            name: form.name.trim(),
            username: form.username.trim(),
            email: form.email.trim(),
            age: Number(form.age),
            phone: form.phone.trim(),
            password: form.password,
          }),
        });
        setMessage('Account created! Please log in.');
        setMode('login');
        setForm((prev) => ({ ...prev, password: '' }));
      } else {
        const data = await apiRequest('/auth/login', {
          method: 'POST',
          body: JSON.stringify({
            username: form.username.trim(),
            password: form.password,
          }),
        });
        if (data.success) {
          localStorage.setItem('token', data.token);
          localStorage.setItem('user', JSON.stringify(data.user));
          onLoginSuccess(data.user);
        }
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-wrapper">
      <div className="card auth-card">
        <h1>Job Application Tracker</h1>
        <p className="subtitle">Track every internship &amp; job application in one place.</p>

        <div className="tabs">
          <button
            type="button"
            className={mode === 'login' ? 'tab active' : 'tab'}
            onClick={() => {
              setMode('login');
              setError('');
              setMessage('');
            }}
          >
            Login
          </button>
          <button
            type="button"
            className={mode === 'register' ? 'tab active' : 'tab'}
            onClick={() => {
              setMode('register');
              setError('');
              setMessage('');
            }}
          >
            Register
          </button>
        </div>

        {error && <div className="alert error">{error}</div>}
        {message && <div className="alert success">{message}</div>}

        <form onSubmit={handleSubmit} className="form">
          {mode === 'register' && (
            <>
              <label>
                Full Name (min 3 chars)
                <input
                  name="name"
                  type="text"
                  required
                  minLength={3}
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Shatha T"
                />
              </label>

              <label>
                Email
                <input
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="shatha@example.com"
                />
              </label>

              <div className="row">
                <label>
                  Age (18–65)
                  <input
                    name="age"
                    type="number"
                    required
                    min={18}
                    max={65}
                    value={form.age}
                    onChange={handleChange}
                    placeholder="21"
                  />
                </label>

                <label>
                  Phone (10 digits)
                  <input
                    name="phone"
                    type="text"
                    required
                    pattern="\d{10}"
                    title="Phone number must be exactly 10 digits"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="9876543210"
                  />
                </label>
              </div>
            </>
          )}

          <label>
            Username
            <input
              name="username"
              type="text"
              required
              minLength={3}
              value={form.username}
              onChange={handleChange}
              placeholder="shatha_t"
            />
          </label>

          <label>
            Password (min 6 chars)
            <input
              name="password"
              type="password"
              required
              minLength={6}
              value={form.password}
              onChange={handleChange}
              placeholder="••••••"
            />
          </label>

          <button type="submit" className="btn primary" disabled={loading}>
            {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
}