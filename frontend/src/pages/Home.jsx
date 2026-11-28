import { Link } from 'react-router-dom';
export default function Home() {
  return <div className="home-page">
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow">A little love changes everything</span>
        <h1>Find your new<br/><em>best friend.</em></h1>
        <p>Meet wonderful pets from caring shelters and give a deserving companion a place to call home.</p>
        <div className="hero-actions"><Link className="button" to="/pets">Explore adoptable pets <span>→</span></Link><Link className="button button-outline" to="/register">Join our community</Link></div>
        <div className="hero-note"><span>♥</span> Adopt with kindness. Make room for love.</div>
      </div>
      <div className="hero-art">
        <div className="hero-blob"></div>
        <img src="https://images.unsplash.com/photo-1552053831-71594a27632d?w=900&auto=format&fit=crop" alt="Happy golden retriever" />
        <div className="floating-note"><span>🐶</span><div><strong>Meet your match</strong><small>Love is waiting here</small></div></div>
      </div>
    </section>
    <section className="value-strip"><div><strong>01</strong><span>Browse pets</span></div><div><strong>02</strong><span>Meet your match</span></div><div><strong>03</strong><span>Apply to adopt</span></div><div><strong>04</strong><span>Bring love home</span></div></section>
    <section className="home-cta"><div><span className="eyebrow">For shelters & rescuers</span><h2>Every pet deserves<br/>a loving home.</h2><p>Help your pets get discovered by people ready to welcome them.</p></div><Link className="button" to="/register">Register your shelter →</Link></section>
  </div>;
}
