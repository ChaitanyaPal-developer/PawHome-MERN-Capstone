import { useEffect, useState } from 'react';
import { api } from '../api';
export default function Admin() {
  const [overview,setOverview]=useState(null); const [users,setUsers]=useState([]); const [error,setError]=useState('');
  const load=()=>Promise.all([api.get('/admin/overview'),api.get('/admin/users')]).then(([o,u])=>{setOverview(o);setUsers(u.users);}).catch(e=>setError(e.message));
  useEffect(()=>{load();},[]);
  const change=async(id,role)=>{try{await api.patch(`/admin/users/${id}/role`,{role});await load();}catch(e){setError(e.message);}};
  return <section className="page-wrap"><div className="page-heading"><div><span className="eyebrow">Platform control</span><h1>Admin overview</h1><p>Manage PawHome accounts and monitor adoption activity.</p></div></div>{error&&<div className="alert">{error}</div>}
    {overview&&<div className="stat-grid">{Object.entries(overview.totals).map(([k,v])=><div className="stat-card" key={k}><small>{k}</small><strong>{v}</strong></div>)}</div>}
    <div className="panel"><h2>Registered users</h2>{users.map(u=><div className="manage-row" key={u._id}><div><strong>{u.name}</strong><small>{u.email}</small></div><select value={u.role} onChange={e=>change(u._id,e.target.value)}><option value="adopter">Adopter</option><option value="shelter">Shelter</option><option value="admin">Admin</option></select></div>)}</div>
  </section>;
}
