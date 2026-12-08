import React, { useState } from 'react';
import { ArrowUpRight, ArrowRight, X, Menu, Instagram, CheckCircle2 } from 'lucide-react';

const photos = {
  counter: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1500&q=85',
  cake: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=85',
  pastry: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=85'
};

function OrderModal({ onClose }) {
  const [form, setForm] = useState({ name: '', phone: '', date: '', occasion: '', message: '' });
  const [status, setStatus] = useState('idle');
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setStatus('sending');
    try {
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (!response.ok) throw new Error('Request failed');
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <button className="close-btn" onClick={onClose} aria-label="Close"><X size={20}/></button>
        {status === 'success' ? (
          <div className="success-state">
            <CheckCircle2 size={42}/>
            <p className="eyebrow">THANK YOU</p>
            <h2>Your story starts <em>with cake.</em></h2>
            <p>We've received your enquiry. We'll be in touch soon to discuss the details.</p>
            <button className="button button-dark" onClick={onClose}>Back to the good stuff</button>
          </div>
        ) : (
          <>
            <p className="eyebrow">LET'S MAKE SOMETHING LOVELY</p>
            <h2>Start an <em>order.</em></h2>
            <p className="modal-intro">Tell us a little about what you're celebrating.</p>
            <form onSubmit={submit} className="order-form">
              <label>Your name<input name="name" value={form.name} onChange={update} required placeholder="Name"/></label>
              <label>Phone number<input name="phone" value={form.phone} onChange={update} required placeholder="Your number" /></label>
              <div className="form-row">
                <label>Celebration date<input type="date" name="date" value={form.date} onChange={update}/></label>
                <label>Occasion<select name="occasion" value={form.occasion} onChange={update}><option value="">Choose one</option><option>Birthday</option><option>Wedding</option><option>Anniversary</option><option>Just because</option><option>Other</option></select></label>
              </div>
              <label>What are you dreaming of?<textarea name="message" value={form.message} onChange={update} rows="3" placeholder="Flavours, size, design or any little details..."/></label>
              {status === 'error' && <p className="form-error">We couldn't send your enquiry right now. Please try again or contact the bakery directly.</p>}
              <button className="button button-dark form-submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send an enquiry'} <ArrowUpRight size={16}/></button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [orderOpen, setOrderOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <main>
      <div className="announcement">HANDCRAFTED IN SMALL BATCHES <span>✳</span> MADE FOR YOUR MOMENTS <span>✳</span> ALWAYS A LITTLE EXTRA</div>
      <header className="site-header">
        <a className="wordmark" href="#top" onClick={(e) => {e.preventDefault(); goTo('top')}}>ESPRESSO<span>CAKES.</span></a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <button onClick={() => goTo('story')}>Our story</button>
          <button onClick={() => goTo('bakes')}>The good stuff</button>
          <button onClick={() => goTo('visit')}>Find us</button>
        </nav>
        <button className="header-order" onClick={() => setOrderOpen(true)}>Start an order <ArrowUpRight size={15}/></button>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <section className="hero dark-section" id="top">
        <div className="hero-copy">
          <p className="eyebrow">01 / THE POINT OF IT ALL</p>
          <h1>Because ordinary<br/><em>isn't on the menu.</em></h1>
        </div>
        <div className="hero-aside">
          <p>We are more than bakers. We are artists with a whisk, turning premium ingredients into celebrations, surprise endings and memories worth keeping.</p>
          <button className="text-link" onClick={() => goTo('story')}>Read our story <ArrowUpRight size={14}/></button>
        </div>
        <div className="hero-bottom-note">A LITTLE JOY, FRESH FROM THE OVEN <span>↓</span></div>
      </section>

      <section className="feature-grid dark-section" id="story">
        <div className="feature-photo image-wrap">
          <img src={photos.counter} alt="Freshly baked pastries displayed in a bakery" />
          <span className="image-caption">01 / Fresh from the oven</span>
        </div>
        <div className="feature-card">
          <p className="eyebrow">02 / WHAT WE MAKE</p>
          <h2>Big feelings.<br/><em>Beautifully iced.</em></h2>
          <p>Birthdays, wedding days, breaks in the routine. The best desserts are more than a treat — they're a reason to gather.</p>
          <button className="text-link" onClick={() => goTo('bakes')}>See everything <ArrowUpRight size={14}/></button>
        </div>
        <div className="small-photo image-wrap">
          <img src={photos.cake} alt="A beautifully decorated celebration cake"/>
          <span className="image-caption">02 / A little indulgence</span>
        </div>
      </section>

      <section className="bakes-section dark-section" id="bakes">
        <div className="section-heading">
          <div><p className="eyebrow">03 / MADE WITH FEELING</p><h2>A good day<br/>starts with <em>something sweet.</em></h2></div>
          <p>Slow-made, thoughtfully finished, and always worth the last bite. Find your new favourite in our little world of bakes.</p>
        </div>
        <div className="bake-cards">
          <article className="bake-card">
            <div className="bake-image"><img src={photos.cake} alt="Celebration cake"/></div>
            <div className="bake-meta"><span>01 / CELEBRATE</span><span>↗</span></div>
            <h3>Celebration cakes</h3><p>Made for the candles, the wishes and the photos.</p>
          </article>
          <article className="bake-card">
            <div className="bake-image"><img src={photos.pastry} alt="Fresh bakery pastries"/></div>
            <div className="bake-meta"><span>02 / EVERYDAY JOY</span><span>↗</span></div>
            <h3>Little sweet things</h3><p>Small-batch treats for your everyday kind of lovely.</p>
          </article>
        </div>
        <div className="center-cta"><button className="button button-lime" onClick={() => setOrderOpen(true)}>Make it a celebration <ArrowUpRight size={16}/></button></div>
      </section>

      <section className="visit-section" id="visit">
        <div><p className="eyebrow">COME SAY HELLO</p><h2>Find your<br/><em>next favourite.</em></h2></div>
        <div className="visit-details">
          <p><span>⌖</span> Your bakery address<br/><small>Update this with your shop location</small></p>
          <p><span>◷</span> Open daily<br/><small>Hours to be confirmed</small></p>
          <button className="text-link dark-link" onClick={() => setOrderOpen(true)}>Plan something sweet <ArrowUpRight size={14}/></button>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand"><a className="wordmark" href="#top">ESPRESSO<span>CAKES.</span></a><small>BAKED WITH LOVE · EST. 2024</small></div>
          <p className="footer-thought">Thoughtful cakes<br/><em>for full hearts.</em></p>
          <button className="button button-lime" onClick={() => setOrderOpen(true)}>Start an order <ArrowUpRight size={15}/></button>
        </div>
        <div className="footer-bottom"><span>© 2026 Espresso Cakes. Made with a little extra love.</span><span><a href="#top">Back to the top ↑</a></span></div>
      </footer>

      {orderOpen && <OrderModal onClose={() => setOrderOpen(false)}/>}
    </main>
  );
}
