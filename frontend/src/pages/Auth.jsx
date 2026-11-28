import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Auth({ mode }) {
  const isRegister = mode === 'register';
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'adopter', phone: '', address: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault(); setError(''); setBusy(true);
    try {
      const user = isRegister ? await register(form) : await login({ email: form.email, password: form.password });
      navigate(user.role === 'shelter' || user.role === 'admin' ? '/dashboard' : '/pets');
    } catch (err) { setError(err.message); } finally { setBusy(false); }
  };
  return <section className="auth-wrap"><div className="auth-aside"><span className="eyebrow">Welcome to the family</span><h1>{isRegister ? 'Make room for a little more love.' : 'Good to see you again.'}</h1><p>{isRegister ? 'Create an account to discover pets, save favourites and start your adoption journey.' : 'Sign in to continue your journey with PawHome.'}</p><div className="auth-paw">🐾</div></div>
    <form className="form-card" onSubmit={submit}><span className="eyebrow">{isRegister ? 'Get started' : 'Your account'}</span><h2>{isRegister ? 'Create account' : 'Log in'}</h2>
      {error && <div className="alert">{error}</div>}
      {isRegister && <label>Full name<input name="name" value={form.name} onChange={change} required minLength="2" /></label>}
      <label>Email address<input type="email" name="email" value={form.email} onChange={change} required /></label>
      <label>Password<input type="password" name="password" value={form.password} onChange={change} required minLength="8" /></label>
      {isRegister && <><label>Account type<select name="role" value={form.role} onChange={change}><option value="adopter">I want to adopt</option><option value="shelter">I represent a shelter</option></select></label><label>Phone (optional)<input name="phone" value={form.phone} onChange={change} /></label><label>Address (optional)<input name="address" value={form.address} onChange={change} /></label></>}
      <button className="button full" disabled={busy}>{busy ? 'Please wait…' : isRegister ? 'Create my account' : 'Log in'}</button>
      <p className="form-foot">{isRegister ? 'Already have an account?' : 'New to PawHome?'} <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Log in' : 'Create an account'}</Link></p>
    </form></section>;
}
