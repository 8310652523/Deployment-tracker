import { useState } from 'react';
import { api } from './api.js';

export default function Login({ onLogin }) {
  const [isNew, setIsNew] = useState(false);
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target));
    try {
      const { token } = await api(isNew ? '/auth/register' : '/auth/login', { method: 'POST', body });
      onLogin(token);
    } catch (err) { setError(err.message); }
  }

  return (
    <main className="narrow">
      <h1>Deployment Tracker</h1>
      <form onSubmit={submit}>
        <input name="email" type="email" placeholder="Email" required />
        <input name="password" type="password" placeholder="Password (8+ characters)" minLength="8" required />
        <button>{isNew ? 'Create account' : 'Log in'}</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <button className="link" onClick={() => setIsNew(!isNew)}>
        {isNew ? 'I already have an account' : 'Create a new account'}
      </button>
    </main>
  );
}
