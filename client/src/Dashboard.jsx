import { useCallback, useEffect, useState } from 'react';
import { api } from './api.js';

const ENVIRONMENTS = ['development', 'staging', 'production'];
const STATUSES = ['pending', 'success', 'failed', 'rolled-back'];
const options = (list) => list.map((v) => <option key={v}>{v}</option>);

export default function Dashboard({ token, onLogout }) {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState({ environment: '', status: '' });
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setItems(await api(`/deployments?${new URLSearchParams(filter)}`, { token }));
      setError('');
    } catch (err) {
      err.status === 401 ? onLogout() : setError(err.message);
    }
  }, [filter, token]);

  useEffect(() => { load(); }, [load]);

  async function change(path, method, body) {
    try {
      await api(path, { method, body, token });
      await load();
      return true;
    } catch (err) {
      err.status === 401 ? onLogout() : setError(err.message);
      return false;
    }
  }

  async function add(e) {
    e.preventDefault();
    const form = e.target;
    if (await change('/deployments', 'POST', Object.fromEntries(new FormData(form)))) form.reset();
  }

  return (
    <main>
      <header><h1>Deployment Tracker</h1><button onClick={onLogout}>Log out</button></header>
      <form className="row" onSubmit={add}>
        <input name="app" placeholder="Application" maxLength="60" required />
        <input name="version" placeholder="Version" maxLength="30" required />
        <select name="environment">{options(ENVIRONMENTS)}</select>
        <input name="notes" placeholder="Notes (optional)" maxLength="500" />
        <button>Record deployment</button>
      </form>
      <div className="row">
        {[['environment', ENVIRONMENTS], ['status', STATUSES]].map(([key, list]) => (
          <select key={key} aria-label={`Filter by ${key}`} value={filter[key]}
            onChange={(e) => setFilter({ ...filter, [key]: e.target.value })}>
            <option value="">Every {key}</option>{options(list)}
          </select>
        ))}
      </div>
      {error && <p role="alert">{error}</p>}
      {items.length === 0 && <p>No deployments to show. Record one above.</p>}
      <ul>
        {items.map((d) => (
          <li key={d._id} className={d.status}>
            <div>
              <strong>{d.app} {d.version}</strong>
              <small>{d.environment}, {new Date(d.createdAt).toLocaleString()}</small>
              {d.notes && <small>{d.notes}</small>}
            </div>
            <select aria-label="Status" value={d.status}
              onChange={(e) => change(`/deployments/${d._id}`, 'PATCH', { status: e.target.value })}>
              {options(STATUSES)}
            </select>
            <button onClick={() => confirm('Delete this record?') && change(`/deployments/${d._id}`, 'DELETE')}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
