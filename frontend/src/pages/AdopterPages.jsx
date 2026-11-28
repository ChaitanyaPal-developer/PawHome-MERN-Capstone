import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import PetCard from '../components/PetCard';
export function Favourites() {
  const [items,setItems]=useState([]);
  useEffect(()=>{api.get('/favourites').then(d=>setItems(d.favourites)).catch(()=>{});},[]);
  const remove=async pet=>{await api.delete(`/favourites/${pet._id}`);setItems(items.filter(x=>x.pet?._id!==pet._id));};
  return <section className="page-wrap"><div className="page-heading"><div><span className="eyebrow">Saved with love</span><h1>Your favourites</h1><p>Pets you would love to meet.</p></div></div>{items.length?<div className="pet-grid">{items.filter(x=>x.pet).map(x=><PetCard key={x._id} pet={x.pet} favourite onFavourite={remove}/>)}</div>:<div className="empty-state"><span>♡</span><h3>No favourites saved</h3><Link to="/pets" className="text-link">Explore pets →</Link></div>}</section>;
}
export function MyApplications() {
  const [items,setItems]=useState([]);
  useEffect(()=>{api.get('/applications/mine').then(d=>setItems(d.applications)).catch(()=>{});},[]);
  return <section className="page-wrap"><div className="page-heading"><div><span className="eyebrow">Your adoption journey</span><h1>My applications</h1><p>Keep track of your adoption requests.</p></div></div><div className="panel">{items.length?items.map(a=><div className="application-row" key={a._id}><div><strong>{a.pet?.name||'Pet'}</strong><p>{a.shelter?.name} · Applied {new Date(a.appliedAt).toLocaleDateString()}</p></div><span className={`status ${a.status}`}>{a.status}</span></div>):<p>You have not applied for a pet yet. <Link to="/pets">Browse pets</Link>.</p>}</div></section>;
}
