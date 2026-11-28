import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
export default function PetDetails() {
  const { id } = useParams(); const { user } = useAuth();
  const [pet,setPet]=useState(null); const [message,setMessage]=useState(''); const [notice,setNotice]=useState('');
  useEffect(()=>{api.get(`/pets/${id}`).then(d=>setPet(d.pet)).catch(e=>setNotice(e.message));},[id]);
  const apply=async e=>{e.preventDefault();try{await api.post('/applications',{petId:id,message});setNotice('Your application has been submitted!');}catch(e){setNotice(e.message);}};
  if(!pet) return <div className="center-state">{notice || 'Loading pet…'}</div>;
  return <section className="detail-layout page-wrap"><div className="detail-photo">{pet.photoUrl?<img src={pet.photoUrl} alt={pet.name}/>:<span>🐾</span>}</div><div className="detail-copy"><span className="eyebrow">{pet.species} looking for a home</span><h1>Meet {pet.name}</h1><p className="lead">{pet.description || `${pet.name} is waiting to meet a loving family.`}</p><div className="detail-facts"><div><small>Breed</small><strong>{pet.breed}</strong></div><div><small>Age</small><strong>{pet.age} years</strong></div><div><small>Gender</small><strong>{pet.gender}</strong></div><div><small>Vaccination</small><strong>{pet.vaccinationStatus}</strong></div><div><small>Shelter</small><strong>{pet.shelter?.name}</strong></div></div>
    {notice && <div className="success-note">{notice}</div>}
    {user?.role==='adopter'?<form className="apply-box" onSubmit={apply}><label>Tell the shelter a little about why you'd like to adopt {pet.name}<textarea value={message} onChange={e=>setMessage(e.target.value)} rows="4" maxLength="1200" placeholder="Share a short introduction…"/></label><button className="button" disabled={pet.status!=='available'}>{pet.status==='available'?'Apply to adopt':'Already adopted'}</button></form>:!user?<p><Link to="/login">Log in</Link> as an adopter to apply for {pet.name}.</p>:null}
  </div></section>;
}
