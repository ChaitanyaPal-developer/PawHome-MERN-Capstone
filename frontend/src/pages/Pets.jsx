import { useEffect, useState } from 'react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import PetCard from '../components/PetCard';

export default function Pets() {
  const { user } = useAuth();
  const [filters, setFilters] = useState({ search: '', species: '', breed: '', minAge: '', maxAge: '' });
  const [pets, setPets] = useState([]);
  const [favs, setFavs] = useState([]);
  const [error, setError] = useState('');
  const load = () => {
    const q = new URLSearchParams(Object.entries(filters).filter(([,v]) => v !== '')).toString();
    api.get(`/pets?${q}`).then(d => setPets(d.pets)).catch(e => setError(e.message));
  };
  useEffect(() => { load(); }, []);
  useEffect(() => { if (user?.role === 'adopter') api.get('/favourites').then(d => setFavs(d.favourites.map(f => f.pet?._id))).catch(() => {}); }, [user]);
  const toggle = async pet => {
    if (!user) return setError('Please log in to save favourites.');
    try {
      if (favs.includes(pet._id)) { await api.delete(`/favourites/${pet._id}`); setFavs(favs.filter(id => id !== pet._id)); }
      else { await api.post(`/favourites/${pet._id}`, {}); setFavs([...favs, pet._id]); }
    } catch (e) { setError(e.message); }
  };
  return <section className="page-wrap"><div className="page-heading"><div><span className="eyebrow">Your next chapter starts here</span><h1>Find a friend</h1><p>Meet the lovely pets waiting for a home.</p></div><span className="result-count">{pets.length} pets shown</span></div>
    <div className="filter-panel"><input placeholder="Search name or breed…" value={filters.search} onChange={e => setFilters({...filters, search:e.target.value})} onKeyDown={e => e.key === 'Enter' && load()} /><select value={filters.species} onChange={e => setFilters({...filters, species:e.target.value})}><option value="">All species</option>{['Dog','Cat','Bird','Rabbit','Other'].map(x=><option key={x}>{x}</option>)}</select><input placeholder="Breed" value={filters.breed} onChange={e=>setFilters({...filters,breed:e.target.value})}/><input type="number" min="0" placeholder="Min age" value={filters.minAge} onChange={e=>setFilters({...filters,minAge:e.target.value})}/><input type="number" min="0" placeholder="Max age" value={filters.maxAge} onChange={e=>setFilters({...filters,maxAge:e.target.value})}/><button className="button" onClick={load}>Search</button></div>
    {error && <div className="alert">{error}</div>}
    {pets.length ? <div className="pet-grid">{pets.map(p=><PetCard key={p._id} pet={p} favourite={favs.includes(p._id)} onFavourite={user?.role==='adopter'?toggle:null}/>)}</div> : <div className="empty-state"><span>🐾</span><h3>No pets found just yet</h3><p>Try changing your filters or check back soon.</p></div>}
  </section>;
}
