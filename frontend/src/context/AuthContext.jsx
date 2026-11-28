import { createContext, useContext, useEffect, useState } from 'react';
import { api, setAccessToken } from '../api';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const token = localStorage.getItem('pawhome_access');
    if (token) setAccessToken(token);
    api.post('/auth/refresh', {}).then(data => {
      setAccessToken(data.accessToken); setUser(data.user);
    }).catch(() => {
      setAccessToken(null); setUser(null);
    }).finally(() => setLoading(false));
  }, []);
  const login = async credentials => {
    const data = await api.post('/auth/login', credentials);
    setAccessToken(data.accessToken); setUser(data.user); return data.user;
  };
  const register = async details => {
    const data = await api.post('/auth/register', details);
    setAccessToken(data.accessToken); setUser(data.user); return data.user;
  };
  const logout = async () => {
    try { await api.post('/auth/logout', {}); } finally { setAccessToken(null); setUser(null); }
  };
  return <AuthContext.Provider value={{ user, loading, login, register, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
