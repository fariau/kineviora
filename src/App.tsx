import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  Check,
  CircleCheck,
  Dumbbell,
  HeartPulse,
  Mail,
  MapPin,
  Menu,
  MoveUpRight,
  Phone,
  ShieldCheck,
  Stethoscope,
  X,
} from 'lucide-react';

const phone = '923272721048';
const displayPhone = '0327 272 1048';
const whatsappBase = `https://wa.me/${phone}`;

const services = [
  {
    number: '01',
    title: 'Musculoskeletal care',
    text: 'Thoughtful support for pain, stiffness and movement limitations, with guidance shaped around your everyday life.',
    items: ['Neck and back pain', 'Shoulder and knee support', 'Joint mobility & range of motion'],
    icon: MoveUpRight,
  },
  {
    number: '02',
    title: 'Orthopaedic rehabilitation',
    text: 'Steady, practical rehabilitation support after injury or surgery, helping you rebuild confidence in movement.',
    items: ['Post-fracture support', 'Post-operative support', 'Functional movement training'],
    icon: ShieldCheck,
  },
  {
    number: '03',
    title: 'Neurological rehabilitation',
    text: 'Patient-paced mobility and balance support focused on safe movement and meaningful daily function.',
    items: ['Stroke rehabilitation support', 'Balance and mobility training', 'Functional movement exercises'],
    icon: HeartPulse,
  },
  {
    number: '04',
    title: 'Therapeutic support',
    text: 'Clear exercise guidance and supportive modalities to complement a consistent, informed rehabilitation routine.',
    items: ['Therapeutic exercise', 'TENS, EMS & ultrasound', 'Chest physiotherapy support'],
    icon: Dumbbell,
  },
];

const principles = [
  ['Pain & movement', 'Support for physical discomfort, joint mobility and range of motion.'],
  ['Strength & function', 'Therapeutic exercise that supports muscle strength and everyday activity.'],
  ['Education & guidance', 'Clear explanations and home exercise guidance for consistency.'],
  ['Individual attention', 'Respectful support shaped around your needs, abilities and pace.'],
];

function LogoSymbol({ className = '' }: { className?: string }) {
  return <span className={`logo-symbol ${className}`} aria-hidden="true"><img src="/IMG-20261102-WA0036.jpg" alt="" /></span>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formSent, setFormSent] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const submitAppointment = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      'Hello KINEVIORA, I would like to request an appointment.',
      '',
      `Patient name: ${data.get('name')}`,
      `Contact number: ${data.get('contact')}`,
      `Service: ${data.get('service')}`,
      `Area / location: ${data.get('area')}`,
      `Preferred date: ${data.get('date')}`,
      `Appointment type: ${data.get('type')}`,
      `Additional message: ${data.get('message') || 'None'}`,
    ].join('\n');
    window.open(`${whatsappBase}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setFormSent(true);
    event.currentTarget.reset();
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="header-brand" href="#home" onClick={closeMenu} aria-label="Kineviora home">
          <LogoSymbol className="header-symbol" />
          <span><strong>KINEVIORA</strong><small>Physiotherapy & Rehabilitation</small></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'}>
          {[
            ['Home', '#home'], ['About us', '#about'], ['Services', '#services'], ['Home visits', '#home-visits'], ['Contact', '#contact'],
          ].map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#appointment" onClick={closeMenu}>Book an appointment <ArrowRight size={16} /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Physiotherapy & Rehabilitation · Karachi</p>
            <div className="hero-identity">
              <LogoSymbol className="hero-symbol" />
              <div><h1>KINEVIORA</h1><p>Physiotherapy & Rehabilitation</p></div>
            </div>
            <p className="hero-lede">Professional physiotherapy and rehabilitation support, thoughtfully brought to you at home in Karachi.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#appointment">Book an appointment <ArrowRight size={17} /></a>
              <a className="button button-outline" href={whatsappBase} target="_blank" rel="noreferrer"><Phone size={16} /> WhatsApp us</a>
            </div>
            <div className="hero-note"><CircleCheck size={18} /> Home visits are our primary service</div>
          </div>
          <div className="hero-art" aria-label="A clean placeholder for a professional physiotherapy photograph">
            <div className="art-wash" />
            <div className="art-card"><span className="art-kicker">Care in motion</span><strong>Movement with<br />meaning.</strong><span className="art-line" /></div>
            <div className="art-caption"><span className="caption-dot" /><span>Authentic care. Individual attention.</span></div>
          </div>
        </section>

        <section className="trust-strip"><div><strong>01</strong><span>Patient-centred<br />support</span></div><div><strong>02</strong><span>Guidance for<br />real life</span></div><div><strong>03</strong><span>Care at<br />your doorstep</span></div><div><strong>04</strong><span>Respectful &<br />professional</span></div></section>

        <section className="intro section-pad" id="about">
          <div className="section-label">About <strong className="brand">Kineviora</strong> <span>01 — 03</span></div>
          <div className="intro-grid"><div><h2>Rehabilitation begins with <em>movement.</em></h2></div><div className="intro-text"><p>At <strong className="brand">KINEVIORA</strong>, our focus is supporting individuals experiencing pain, movement limitations and physical difficulties through appropriate physiotherapy guidance and rehabilitation exercises.</p><p>We work towards pain management, joint mobility, range of motion, muscle strengthening, functional movement and individualised home exercise programmes. Physiotherapy is more than simply performing exercises: it means understanding physical limitations and supporting progress through appropriate rehabilitation strategies. Alongside the physical work, patients receive clear education, respectful communication and guidance they can follow consistently.</p><a className="text-link" href="#contact">Meet your care provider <ArrowRight size={16} /></a></div></div>
          <div className="principles"><div className="principles-heading"><span>Our approach</span><p>Care designed around the person, not a one-size-fits-all routine.</p></div>{principles.map(([title, text]) => <div className="principle" key={title}><Check size={17} /><div><strong>{title}</strong><p>{text}</p></div></div>)}</div>
        </section>

        <section className="provider-section"><div className="provider-portrait"><div className="portrait-placeholder"><Stethoscope size={36} /><span>Professional care,<br />with a human touch.</span></div></div><div className="provider-copy"><p className="eyebrow light"><span /> Meet the professional behind <strong className="brand">Kineviora</strong></p><h2><em>Hiba Najm</em></h2><p className="provider-title">Physiotherapy Technician</p><p>Hiba Najm is a Physiotherapy Technician and service provider at <strong className="brand">KINEVIORA</strong>, dedicated to helping individuals improve their physical function, mobility and overall well-being. Her approach combines therapeutic exercise, rehabilitation assistance, functional movement, strengthening and patient education, with individualized care tailored to each patient's needs.</p><p>She believes effective rehabilitation goes beyond managing physical discomfort; it is about understanding individual challenges, restoring confidence and encouraging greater independence. <strong className="brand">KINEVIORA</strong> offers both home visits and in-person appointments.</p><div className="provider-sign"><strong>Hiba Najm</strong><span>Physiotherapy Technician · <strong className="brand">KINEVIORA</strong></span></div></div></section>

        <section className="services section-pad" id="services"><div className="section-label">What we support <span>02 — 03</span></div><div className="services-heading"><h2>Care that helps you<br /><em>move forward.</em></h2><p>Support for movement, mobility and rehabilitation — delivered with patience, clarity and professional responsibility.</p></div><div className="service-grid">{services.map(({ number, title, text, items, icon: Icon }) => <article className="service-card" key={title}><div className={`service-photo service-photo-${number}`}><span>Professional image placeholder</span></div><div className="service-top"><span>{number}</span><Icon size={23} /></div><h3>{title}</h3><p>{text}</p><ul>{items.map(item => <li key={item}><Check size={14} /> {item}</li>)}</ul></article>)}</div></section>

        <section className="home-visit" id="home-visits"><div className="visit-copy"><p className="eyebrow light"><span /> Our primary service</p><h2>Care that comes<br />to <em>you.</em></h2><p>Home Visit Physiotherapy Services in Karachi, arranged around your needs and appointment availability.</p><ul><li><CircleCheck size={18} /> Physiotherapy sessions at home</li><li><CircleCheck size={18} /> Individualised exercise programmes</li><li><CircleCheck size={18} /> Mobility, strengthening & education</li><li><CircleCheck size={18} /> Guidance for your home exercise routine</li></ul><a className="button button-light" href="#appointment">Arrange a home visit <ArrowRight size={17} /></a></div><div className="visit-visual"><div className="visit-mark"><HeartPulse size={32} /><span>At home,<br />with care.</span></div></div></section>

        <section className="appointment section-pad" id="appointment"><div className="section-label">Start a conversation <span>03 — 03</span></div><div className="appointment-grid"><div><h2>Let’s take the<br /><em>next step.</em></h2><p>Share a few details and we’ll help you begin the conversation on WhatsApp. Availability for home visits is confirmed directly.</p><div className="contact-mini"><a href={whatsappBase} target="_blank" rel="noreferrer"><Phone size={17} /><span><small>WhatsApp</small>{displayPhone}</span></a><a href="mailto:kineviora@gmail.com"><Mail size={17} /><span><small>Email</small>kineviora@gmail.com</span></a></div></div><form className="appointment-form" onSubmit={submitAppointment}><div className="form-row"><label>Patient name<input name="name" required placeholder="Your full name" /></label><label>Contact number<input name="contact" required placeholder="03XX XXX XXXX" /></label></div><div className="form-row"><label>Required service<select name="service" defaultValue=""><option value="" disabled>Select a service</option>{services.map(service => <option key={service.title}>{service.title}</option>)}</select></label><label>Area / location<input name="area" required placeholder="Karachi area" /></label></div><div className="form-row"><label>Preferred date<input name="date" type="date" required /></label><label>Appointment type<select name="type" defaultValue="Home Visit"><option>Home Visit</option><option>Appointment at our location</option></select></label></div><label>Additional message<textarea name="message" rows={3} placeholder="Tell us anything you would like us to know" /></label><button className="button button-dark" type="submit">Submit on WhatsApp <ArrowRight size={17} /></button>{formSent && <p className="form-success"><CircleCheck size={16} /> Your WhatsApp message is ready to send.</p>}</form></div></section>

        <section className="coverage"><div><p className="eyebrow"><span /> Service coverage</p><h2>Our Home Visit Service Areas in Karachi</h2><p>Home visit physiotherapy availability is offered in selected areas of Karachi, subject to location, travel distance and appointment arrangements. Contact us directly on WhatsApp to confirm availability in your area.</p></div><div className="areas"><span>Korangi Crossing</span><span>Korangi</span><span>Korangi Industrial Area</span><span>Allahwala Town</span><span>Darussalam Society</span><span>P&T Society</span><span>Lucknow Society</span><span>Landhi</span><span>DHA</span></div></section>

        <section className="contact-section section-pad" id="contact"><div className="contact-card"><div><p className="eyebrow light"><span /> Contact <strong className="brand">Kineviora</strong></p><h2>Here when you’re<br /><em>ready.</em></h2></div><div className="contact-details"><p>For appointments, questions or to confirm home visit availability in your area, get in touch directly.</p><a href={whatsappBase} target="_blank" rel="noreferrer"><Phone size={17} /> WhatsApp / {displayPhone}</a><a href="mailto:kineviora@gmail.com"><Mail size={17} /> kineviora@gmail.com</a><p className="location"><MapPin size={17} /> Karachi, Pakistan</p></div></div></section>
      </main>

      <footer className="site-footer"><div className="footer-brand"><LogoSymbol className="footer-symbol" /><div><strong>KINEVIORA</strong><span>Physiotherapy & Rehabilitation</span></div></div><p>Professional care. Individual attention.<br />© 2026 <strong className="brand">KINEVIORA</strong>. All rights reserved.</p><a href="#home" className="back-top">Back to top <ArrowRight size={15} /></a></footer>
    </div>
  );
}

export default App;