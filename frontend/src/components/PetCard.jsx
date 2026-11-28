import { Link } from 'react-router-dom';
export default function PetCard({ pet, favourite, onFavourite }) {
  return <article className="pet-card">
    <div className="pet-photo">
      {pet.photoUrl ? <img src={pet.photoUrl} alt={pet.name} onError={e => { e.currentTarget.style.display = 'none'; }} /> : <div className="photo-placeholder">🐾</div>}
      {onFavourite && <button className={`heart ${favourite ? 'active' : ''}`} onClick={() => onFavourite(pet)} aria-label="Toggle favourite">{favourite ? '♥' : '♡'}</button>}
      <span className="pet-tag">{pet.species}</span>
    </div>
    <div className="pet-info">
      <div className="pet-title-row"><h3>{pet.name}</h3><span>{pet.age} {pet.age === 1 ? 'year' : 'years'}</span></div>
      <p>{pet.breed} · {pet.gender || 'Unknown'}</p>
      <p className="muted">{pet.shelter?.name ? `Listed by ${pet.shelter.name}` : 'Waiting for a home'}</p>
      <Link className="text-link" to={`/pets/${pet._id}`}>Meet {pet.name} <span>→</span></Link>
    </div>
  </article>;
}
