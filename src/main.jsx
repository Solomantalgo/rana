import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/instrument-sans/standard.css';
import '@fontsource-variable/fraunces/wght.css';
import '@fontsource-variable/fraunces/wght-italic.css';
import './styles.css';

// Motion only runs for visitors who have not asked their system to reduce it.
// Without this class, every element renders in its final, static state.
if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) document.documentElement.classList.add('motion-ok');

const asset = (name) => `/assets/${name}`;

// Replay section entrances when visitors scroll away and return.
function useArrivals() {
  useEffect(() => {
    if (!document.documentElement.classList.contains('motion-ok')) return undefined;
    const targets = document.querySelectorAll('.journey-site main h2, .journey-contact-story');
    if (!('IntersectionObserver' in window)) { targets.forEach((target) => target.classList.add('is-in')); return undefined; }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      entry.target.classList.toggle('is-in', entry.isIntersecting);
    }), { rootMargin: '0px 0px -12% 0px', threshold: 0.2 });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);
}
const care = [
  { number: '01', name: 'Companionship', slug: 'companionship', text: 'Good company can change the shape of a day.', image: 'web/companion-restored.webp' },
  { number: '02', name: 'Personal care', slug: 'personal-care', text: 'Thoughtful help with the routines that matter.', image: 'web/live-in-restored.webp' },
  { number: '03', name: 'Dementia care', slug: 'dementia-care', text: 'Familiar rhythms, patience, and dignity at home.', image: 'web/hero-documentary.jpg' },
  { number: '04', name: 'Transition home', slug: 'transition-home', text: 'A helping hand after a hospital or rehab stay.', image: 'web/transport-restored.webp' },
];

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow-glyph">{diagonal ? '↗' : '→'}</span>;
}

function ButtonLink({ children, href, light = false, className = '' }) {
  return <a className={`pill-link ${light ? 'pill-link-light' : ''} ${className}`} href={href}><span>{children}</span><span className="pill-link-icon"><Arrow diagonal /></span></a>;
}

function Header({ contactPage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [compact, setCompact] = useState(() => window.scrollY > 140);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setCompact((current) => current ? y > 100 : y > 160);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    const onKey = (event) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <div className="scroll-progress" aria-hidden="true" />
    <header className={`site-header ${contactPage ? '' : 'site-header-home'} ${compact ? 'is-compact' : ''}`}>
      <a className="brand" href="/" aria-label="Rana Home Health Care, home"><img src={asset('rana-logo.png')} alt="Rana Home Health Care" /></a>
      <nav className="desktop-nav" aria-label="Main navigation">
        <a href="/" aria-current={!contactPage ? 'page' : undefined}>Home</a>
        <a href="/#services">Our care</a>
        <a href="/#about">Our approach</a>
        <a href="/contact.html" aria-current={contactPage ? 'page' : undefined}>Contact</a>
      </nav>
      <ButtonLink href="/contact.html" className="header-cta">{contactPage ? 'Contact us' : "Let's talk"}</ButtonLink>
      <button className={`menu-toggle ${menuOpen ? 'is-open' : ''}`} type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)}><span /><span /><span /></button>
    </header>
    <nav id="mobile-nav" className={`mobile-nav ${contactPage ? '' : 'mobile-nav-home'} ${compact ? 'is-header-compact' : ''} ${menuOpen ? 'is-open' : ''}`} aria-label="Mobile navigation" hidden={!menuOpen}>
      <a href="/" onClick={() => setMenuOpen(false)}>Home <Arrow diagonal /></a>
      <a href="/#services" onClick={() => setMenuOpen(false)}>Our care <Arrow diagonal /></a>
      <a href="/#about" onClick={() => setMenuOpen(false)}>Our approach <Arrow diagonal /></a>
      <a href="/contact.html" onClick={() => setMenuOpen(false)}>Contact <Arrow diagonal /></a>
    </nav>
  </>;
}

function CurtainOverlay() {
  const [visible, setVisible] = useState(true);
  const [opening, setOpening] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setOpening(true));
    return () => cancelAnimationFrame(frame);
  }, []);
  useEffect(() => {
    if (!opening) return undefined;
    const fallback = window.setTimeout(() => setVisible(false), 1400);
    return () => window.clearTimeout(fallback);
  }, [opening]);
  if (!visible) return null;
  function finishOpening(event) {
    if (event.target !== event.currentTarget) setVisible(false);
  }
  return <div className={`curtain-overlay ${opening ? 'is-opening' : ''}`} aria-hidden="true" onAnimationEnd={finishOpening}>
    <div className="curtain-panel curtain-panel-left" />
    <div className="curtain-panel curtain-panel-right" />
  </div>;
}

function QuickContact({ fullFrame = false }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (event) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return <div className="quick-contact">
    <div id="quick-options" className={`quick-options ${open ? 'is-open' : ''}`} hidden={!open}>
      <a href="/contact.html">Send an inquiry <Arrow diagonal /></a>
      <a href="tel:+17747193515">Call Rana <Arrow diagonal /></a>
      <a href="mailto:info@ranahomehealthcare.net">Email Rana <Arrow diagonal /></a>
    </div>
    <button className={`quick-toggle ${fullFrame ? 'quick-toggle-full-frame' : ''} ${open ? 'is-open' : ''}`} type="button" aria-controls="quick-options" aria-expanded={open} aria-label={open ? 'Close contact options' : 'Open contact options'} onClick={() => setOpen(!open)}><span className="quick-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.08 5.18 2 2 0 0 1 5.06 3h3a2 2 0 0 1 2 1.72l.38 2.65a2 2 0 0 1-.57 1.73L8.6 10.37a16 16 0 0 0 6.03 6.03l1.27-1.27a2 2 0 0 1 1.73-.57l2.65.38a2 2 0 0 1 1.72 1.98Z" /></svg></span><span className="quick-label">GET IN TOUCH</span></button>
  </div>;
}

function Footer() {
  return <footer className="site-footer">
    <div className="footer-main"><div className="footer-identity"><a className="footer-brand" href="/" aria-label="Rana Home Health Care, home"><img src={asset('rana-logo.png')} alt="Rana Home Health Care" /></a><span>CARE THAT FEELS CLOSE</span></div><div className="footer-message"><span className="section-label">RANA / HOME HEALTH CARE</span><p>Home feels different<br />when care feels <em>personal.</em></p></div></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Rana Home Health Care · Illustrative redesign concept</span><div><a href="/">Home</a><a href="/#services">Care</a><a href="/contact.html">Contact</a></div><a href="mailto:info@ranahomehealthcare.net">info@ranahomehealthcare.net</a></div>
  </footer>;
}

function LegacyHome() {
  const [activeCare, setActiveCare] = useState('');
  useEffect(() => {
    const rows = document.querySelectorAll('.care-row');
    if (!('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver((entries) => {
      const centered = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => Math.abs(a.boundingClientRect.top + a.boundingClientRect.height / 2 - window.innerHeight / 2) - Math.abs(b.boundingClientRect.top + b.boundingClientRect.height / 2 - window.innerHeight / 2))[0];
      if (centered) setActiveCare(centered.target.dataset.service);
    }, { rootMargin: '-20% 0px -62% 0px', threshold: 0.15 });
    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  return <>
    <Header contactPage={false} />
    <CurtainOverlay />
    <main id="main">
      <section className="hero hero-full-frame" aria-labelledby="hero-heading">
        <picture className="hero-backdrop" aria-hidden="true"><source media="(max-width: 760px)" srcSet={asset('web/hero-full-frame-mobile.jpg')} /><img src={asset('web/hero-documentary.jpg')} alt="" fetchPriority="high" /></picture>
        <div className="hero-copy">
          <div className="hero-location"><svg className="hero-location-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.25" /></svg><span>ARLINGTON, MA</span><i aria-hidden="true" /></div>
          <span className="kicker"><i /> CARE THAT FEELS CLOSE</span>
          <div className="hero-title-frame"><h1 id="hero-heading"><span className="hero-line">More life.</span><span className="hero-line">More <em>home.</em></span></h1></div>
          <p>Compassionate support for the everyday moments that make a place feel like yours.</p>
          <div className="hero-actions"><ButtonLink href="/contact.html" className="hero-primary">Start a conversation</ButtonLink><a className="plain-link" href="#care">Explore our care <Arrow diagonal /></a></div>
        </div>
        <a href="#story" className="scroll-cue" aria-label="Scroll to discover more"><span>SCROLL TO DISCOVER</span><span className="scroll-cue-arrow">↓</span></a>
      </section>

      <section className="story-intro" id="story"><div className="story-num">[ THE IDEA ]</div><div className="story-copy"><p>Good care changes more than a routine. It changes how a day <em>feels.</em></p><span>At home, the little things are the big things.</span></div></section>

      <section className="image-story" aria-labelledby="image-story-heading"><div className="image-story-head"><span className="section-label">01 / A CLOSER LOOK</span><h2 id="image-story-heading">Room to be<br /><em>yourself.</em></h2><p>Familiar spaces. Familiar rhythms. Support that meets people where they are.</p></div><div className="reveal-stage"><img className="reveal-image" src={asset('web/reveal-documentary.jpg')} alt="Illustrative scene of an older man and a younger man looking through family photographs at home" /></div></section>

      <section className="services" id="care" aria-labelledby="care-heading"><div className="services-intro"><span className="section-label">02 / OUR CARE</span><h2 id="care-heading">For every<br /><em>kind of day.</em></h2><p>Care is personal. Find the support that makes sense for your family and the life you share.</p><ButtonLink href="/contact.html">Ask about care</ButtonLink></div><div className={`care-list ${activeCare ? 'has-active' : ''}`}>{care.map((item) => <a className={`care-row ${activeCare === item.slug ? 'is-active' : ''}`} href={`/contact.html?service=${item.slug}`} data-service={item.slug} key={item.slug} onFocus={() => setActiveCare(item.slug)} onMouseEnter={() => setActiveCare(item.slug)}><span className="care-number">{item.number}</span><div className="care-image"><img src={asset(item.image)} alt="" /></div><div className="care-text"><h3>{item.name}</h3><p>{item.text}</p></div><span className="care-arrow"><Arrow diagonal /></span></a>)}</div></section>

      <section className="steps steps-warm-welcome" aria-labelledby="steps-heading">
        <div className="steps-intro">
          <span className="section-label">03 / GETTING STARTED</span>
          <h2 id="steps-heading">The first step<br />is simply <em>hello.</em></h2>
          <p>There is no perfect way to begin. Tell us what is on your mind, and we can talk through what comes next.</p>
          <ButtonLink href="/contact.html" className="steps-cta">Send an inquiry</ButtonLink>
        </div>
        <div className="steps-photo-stage"><img className="steps-photo" src={asset('web/companion-restored.webp')} alt="An older woman and a home health caregiver talking together" /></div>
        <ol className="step-line">
          <li className="step-item"><span className="step-house"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M8 42 50 8l42 34v50H8z" /></svg><span className="step-number">01</span></span><h3>Tell us what matters</h3><p>Share the kind of help your family is looking for.</p></li>
          <li className="step-item"><span className="step-house"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M8 42 50 8l42 34v50H8z" /></svg><span className="step-number">02</span></span><h3>Talk it through</h3><p>Have a conversation about your needs and options.</p></li>
          <li className="step-item"><span className="step-house"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M8 42 50 8l42 34v50H8z" /></svg><span className="step-number">03</span></span><h3>Find a way forward</h3><p>Take the next step at a pace that feels right.</p></li>
        </ol>
      </section>

      <section className="approach" id="approach" aria-labelledby="approach-heading"><div className="approach-photo"><img src={asset('web/approach-documentary.jpg')} alt="Illustrative scene of an older woman and a younger woman sharing tea at home" /></div><div className="approach-content"><span className="section-label">04 / OUR APPROACH</span><h2 id="approach-heading">Care begins<br />with <em>listening.</em></h2><p>Every person has their own way of living. We believe support should make room for that, with respect in every interaction.</p><a className="underline-link" href="/contact.html">Get to know us <Arrow diagonal /></a><div className="approach-mark" aria-hidden="true">“</div></div></section>

      <section className="closing" aria-labelledby="closing-heading"><div className="closing-ring ring-one" aria-hidden="true" /><div className="closing-ring ring-two" aria-hidden="true" /><div className="closing-inner"><span className="section-label">THE NEXT CHAPTER STARTS HERE</span><h2 id="closing-heading">Let's make<br />room for <em>better days.</em></h2><p>Tell us what your family needs. We'll start with a conversation.</p><div className="closing-actions"><ButtonLink href="/contact.html" light>Start a conversation</ButtonLink><a href="tel:+17747193515">or call +1 (774) 719-3515 <Arrow diagonal /></a></div></div></section>
    </main>
    <Footer /><QuickContact fullFrame />
  </>;
}

function HouseMark({ className = '' }) {
  return <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M7 29 32 8l25 21v27H7V29Z" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function Home() {
  const featuredCare = care.slice(0, 3);
  return <div className="living-site">
    <Header contactPage={false} />
    <CurtainOverlay />
    <main id="main">
      <section className="living-hero" aria-labelledby="hero-heading">
        <img className="living-hero-image" src={asset('web/hero-documentary.jpg')} alt="" fetchPriority="high" />
        <div className="living-hero-shade" />
        <svg className="living-hero-outline" viewBox="0 0 720 415" preserveAspectRatio="none" aria-hidden="true"><path d="M24 190 Q24 175 40 164 L340 20 Q352 14 366 21 L490 106 M24 190 V390 Q24 398 34 398 H696" /></svg>
        <div className="living-hero-copy"><h1 id="hero-heading">More life.<br />More <em>home.</em></h1><p>Compassionate care that makes more room for life at home.</p><a href="/contact.html" className="living-hero-mobile-cta">Start a conversation <Arrow diagonal /></a></div>
      </section>

      <section className="living-care" id="care" aria-labelledby="living-care-heading">
        <div className="living-care-photo"><img src={asset('web/living-care.png')} alt="Illustrative image of two women sharing tea at home" /></div>
        <div className="living-care-copy"><span className="living-eyebrow">THE SUPPORT YOU NEED, IN THE PLACE YOU KNOW</span><h2 id="living-care-heading">Our care</h2><div className="living-care-items">{featuredCare.map(item => <a href={`/contact.html?service=${item.slug}`} key={item.slug} className="living-care-item"><HouseMark /><span><strong>{item.name}</strong><small>{item.text}</small></span><Arrow diagonal /></a>)}</div><a href="/contact.html" className="living-text-link">Let's talk about care <Arrow diagonal /></a></div>
      </section>

      <section className="living-process" aria-label="How care begins"><div className="living-process-inner">{['Tell us what matters', 'Talk it through', 'Find a way forward'].map((label, index) => <div className="living-process-step" key={label}><span className="living-step-icon"><HouseMark /><b>{index + 1}</b></span><span className="living-step-caption">{label}</span></div>)}</div></section>

      <section className="living-approach" id="approach" aria-labelledby="living-approach-heading"><div className="living-approach-copy"><span className="living-eyebrow">A MORE PERSONAL WAY TO CARE</span><h2 id="living-approach-heading">Our approach</h2><p>Care begins with listening. We make room for each person's routines, preferences, and the life they want to keep living.</p><a href="/contact.html" className="living-text-link">Start a conversation <Arrow diagonal /></a></div><div className="living-approach-photo"><img src={asset('web/living-hands.png')} alt="Illustrative image of hands held gently together at home" /></div></section>

      <section className="living-belief" aria-labelledby="living-belief-heading"><span className="living-eyebrow">WHAT HOME MAKES POSSIBLE</span><h2 id="living-belief-heading">The little things<br />are the <em>big things.</em></h2><p>Morning rituals. Favorite stories. A familiar place at the table. Good care makes room for the moments that make a day feel like yours.</p></section>

      <section className="living-moments" aria-labelledby="living-moments-heading"><div className="living-moments-intro"><span className="living-eyebrow">CARE IN REAL LIFE</span><h2 id="living-moments-heading">Support for<br /><em>everyday living.</em></h2><p>Care should fit around the person, the home, and the day ahead. Here are some of the ways we can help.</p></div><div className="living-moment-grid"><article className="living-moment"><div className="living-moment-image"><img src={asset('web/reveal-documentary.jpg')} alt="Illustrative image of an older man and companion sharing family photographs" loading="lazy" /></div><div><span>01 / CONNECTION</span><h3>Time together matters.</h3><p>Conversation, shared interests, and thoughtful companionship.</p></div></article><article className="living-moment"><div className="living-moment-image"><img src={asset('web/live-in-restored.webp')} alt="" loading="lazy" /></div><div><span>02 / DAILY ROUTINES</span><h3>Help that feels natural.</h3><p>Personal support that respects familiar routines and preferences.</p></div></article><article className="living-moment"><div className="living-moment-image"><img src={asset('web/transport-restored.webp')} alt="" loading="lazy" /></div><div><span>03 / FINDING YOUR WAY</span><h3>A smoother way home.</h3><p>Support as a loved one settles back into life at home.</p></div></article></div></section>

      <section className="living-invitation" aria-labelledby="living-invitation-heading"><div className="living-invitation-outline" aria-hidden="true"><HouseMark /></div><span className="living-eyebrow">THE NEXT STEP IS A CONVERSATION</span><h2 id="living-invitation-heading">Let's make more<br />room for <em>home.</em></h2><p>Tell us what matters to your family. We'll listen and explore what support could look like.</p><a href="/contact.html" className="living-invitation-button">Start a conversation <Arrow diagonal /></a></section>
    </main>
    <footer className="living-footer"><a href="/" className="living-footer-brand"><img src={asset('rana-logo.png')} alt="Rana Home Health Care" /></a><span>Care that feels close, right at home.</span><a href="/contact.html" className="living-footer-cta">Contact <Arrow diagonal /></a></footer>
    <QuickContact />
  </div>;
}

const journeyServices = [
  ['Companionship', 'Meaningful company and help with everyday moments.'],
  ['Personal care', 'Respectful support with daily routines.'],
  ['Dementia care', 'Patient care shaped around familiar routines.'],
  ['Live-in care', 'Care options for people who need ongoing support.'],
  ['Transportation', 'Help getting to appointments and everyday outings.'],
  ['Transition home', 'Support when returning from hospital or rehabilitation.'],
  ['Hospice care', 'Comfort-focused support for individuals and families.'],
];

const navSections = [['about', 'About'], ['services', 'Services'], ['how', 'How it works'], ['contact', 'Contact']];
const steps = [
  ['Reach out', 'Call, email, or send a short note about what is on your mind.'],
  ['Talk it through', 'We listen and talk through your family\'s needs and options.'],
  ['Find a way forward', 'Take the next step at a pace that feels right for you.'],
];
const pillars = [['Compassion', 'Listening with kindness.'], ['Respect', 'Making room for each person\'s choices.'], ['Connection', 'Helping familiar moments continue.']];

function PhoneIcon() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.08 5.18 2 2 0 0 1 5.06 3h3a2 2 0 0 1 2 1.72l.38 2.65a2 2 0 0 1-.57 1.73L8.6 10.37a16 16 0 0 0 6.03 6.03l1.27-1.27a2 2 0 0 1 1.73-.57l2.65.38a2 2 0 0 1 1.72 1.98Z" /></svg>;
}

function ContactFab() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (event) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);
  return <div className={`journey-fab ${open ? 'is-open' : ''}`}>
    {open && <div className="journey-fab-menu" id="quick-contact" role="group" aria-label="Quick contact options">
      <a href="tel:+17747193515"><PhoneIcon /><span>Call Rana<small>+1 (774) 719-3515</small></span></a>
      <a href="mailto:info@ranahomehealthcare.net"><span className="journey-fab-mail" aria-hidden="true">@</span><span>Email Rana<small>info@ranahomehealthcare.net</small></span></a>
      <a href="#contact" onClick={() => setOpen(false)}><span className="journey-fab-form" aria-hidden="true">↗</span><span>Send an inquiry<small>Go to the contact form</small></span></a>
    </div>}
    <button className="journey-fab-trigger" type="button" aria-label={open ? 'Close quick contact options' : 'Open quick contact options'} aria-expanded={open} aria-controls="quick-contact" onClick={() => setOpen(!open)}><PhoneIcon /><span>{open ? 'Close' : 'Get in touch'}</span></button>
  </div>;
}

function JourneyHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState('');
  const headerRef = useRef(null);
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-45% 0px -50% 0px' });
    navSections.forEach(([id]) => { const section = document.getElementById(id); if (section) observer.observe(section); });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => { if (event.key === 'Escape') setMenuOpen(false); };
    const onPointer = (event) => { if (headerRef.current && !headerRef.current.contains(event.target)) setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => { window.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onPointer); };
  }, [menuOpen]);
  return <header ref={headerRef} className={`journey-header ${compact ? 'is-compact' : ''}`}>
    <a href="#main" className="journey-logo" aria-label="Rana Home Healthcare Solutions, back to top"><img src={asset('rana-logo-mark.png')} alt="Rana" /><span>home healthcare solutions</span><small>Compassion in Every Mile, Care in Every Step</small></a>
    <nav id="journey-nav" className={menuOpen ? 'is-open' : ''} aria-label="Main navigation">{navSections.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? 'is-active' : ''} aria-current={active === id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
    <a className="journey-header-cta" href="#contact">Contact us <span>↗</span></a>
    <a className="journey-header-call" href="tel:+17747193515" aria-label="Call Rana at +1 (774) 719-3515"><PhoneIcon /></a>
    <button type="button" className={`journey-menu ${menuOpen ? 'is-open' : ''}`} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="journey-nav" onClick={() => setMenuOpen(!menuOpen)}><span /><span /><span /></button>
  </header>;
}

function JourneyHome() {
  const [services, setServices] = useState([]);
  const [serviceError, setServiceError] = useState(false);
  const [draft, setDraft] = useState(null);
  const [copied, setCopied] = useState(false);
  function prepareHomeInquiry(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!services.length) {
      setServiceError(true);
      form.querySelector('.journey-chip input')?.focus();
      return;
    }
    if (!form.reportValidity()) return;
    const fields = new FormData(form);
    const serviceLabel = interests.filter((item) => services.includes(item.value)).map((item) => item.label).join(', ');
    const summary = [`Name: ${String(fields.get('name')).trim()}`, `Email: ${String(fields.get('email')).trim()}`, `Phone: ${String(fields.get('phone')).trim() || 'Not provided'}`, `Care interest: ${serviceLabel}`, '', String(fields.get('message')).trim()].join('\n');
    const href = `mailto:info@ranahomehealthcare.net?subject=${encodeURIComponent(`Care inquiry — ${serviceLabel}`)}&body=${encodeURIComponent(summary)}`;
    setDraft({ href, summary });
    setCopied(false);
  }
  async function copyHomeSummary() { try { await navigator.clipboard.writeText(draft.summary); setCopied(true); } catch { setCopied(false); } }
  function chooseService(value) { setServices([value]); setServiceError(false); setDraft(null); }
  function toggleService(value) {
    setServiceError(false);
    setDraft(null);
    setServices((current) => current.includes(value) ? current.filter((item) => item !== value) : [...current, value]);
  }
  useArrivals();
  return <div className="journey-site">
    <a href="#main" className="skip-link">Skip to content</a>
    <JourneyHeader />
    <ContactFab />
    <main id="main">
      <section className="journey-hero" aria-labelledby="journey-heading"><div className="journey-hero-copy"><span className="journey-kicker">WELCOME TO RANA</span><h1 id="journey-heading"><span className="journey-hero-line">Care for the</span><br /><em>way home.</em></h1><p>Compassionate, personalized support for life at home and the journeys that matter.</p><div className="journey-hero-actions"><a className="journey-button" href="#contact">Start a conversation <span>↗</span></a><a href="tel:+17747193515">Call +1 (774) 719-3515</a></div><span className="journey-location">ARLINGTON, MASSACHUSETTS</span></div><div className="journey-hero-photo"><img src={asset('web/hero-restored.webp')} alt="A caregiver helping an older woman into a vehicle" fetchPriority="high" /></div><svg className="journey-wave" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M0 70 C180 8 260 98 430 55 S770 4 1000 65" /></svg></section>

      <section className="journey-about journey-section" id="about" aria-labelledby="journey-about-heading"><div className="journey-about-copy"><div className="journey-section-number">01 <span>ABOUT RANA</span></div><h2 id="journey-about-heading">Care made<br />personal.<br /><em>At every step.</em></h2><p>We begin with the person, their routines, and what matters most at home. Our aim is to make care feel grounded in respect, compassion, and the familiar comfort of home.</p><a className="journey-inline-link" href="#how">See how care starts <span>↗</span></a></div><div className="journey-about-collage"><span className="journey-about-line" aria-hidden="true" /><div className="journey-about-image journey-about-image-main"><img src={asset('web/live-in-restored.webp')} alt="A caregiver supporting an older woman with a walker" loading="lazy" /></div><div className="journey-about-image journey-about-image-small"><img src={asset('web/living-return.png')} alt="An older man and caregiver arriving home together" loading="lazy" /></div></div><ul className="journey-pillars" aria-label="What guides us">{pillars.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ul></section>

      <section className="journey-featured" aria-labelledby="featured-heading"><div className="journey-featured-intro journey-section"><div className="journey-section-number">02 <span>FEATURED SUPPORT</span></div><div className="journey-featured-lead"><h2 id="featured-heading">Here for the <em>everyday.</em></h2><p>Practical, personal support that helps people stay connected and comfortable at home.</p></div></div><div className="journey-featured-wall"><svg className="journey-featured-wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="featured-wave-fill"><stop offset="0%" stopColor="#fffaf4" /><stop offset="60%" stopColor="#fff7f1" /><stop offset="100%" stopColor="#ffeadc" /></linearGradient></defs><path d="M0 0 H1440 V43 C1180 20 960 54 720 61 C440 68 325 19 0 55 Z" fill="url(#featured-wave-fill)" /><path pathLength="1" d="M0 55 C325 19 440 68 720 61 C960 54 1180 20 1440 43" fill="none" stroke="#efbb9d" strokeWidth="2" /></svg><svg className="journey-featured-arc" viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M-40 465 C290 390 325 590 670 425 S1130 250 1480 305" /><path pathLength="1" d="M90 545 C310 510 430 575 610 535 M600 558 C790 525 885 580 1020 550 M1130 505 C1260 470 1350 520 1470 495" /></svg><div className="journey-featured-gallery journey-section"><a className="journey-featured-card" href="#contact" onClick={() => chooseService('companionship')}><img src={asset('web/living-care.png')} alt="Illustrative scene of an older woman and companion sharing tea" loading="lazy" /><span>Companionship <b>↗</b></span></a><a className="journey-featured-card" href="#contact" onClick={() => chooseService('transportation')}><img src={asset('web/transport-restored.webp')} alt="Illustrative restoration of a caregiver assisting an older person in a wheelchair" loading="lazy" /><span>Transportation <b>↗</b></span></a><a className="journey-featured-card" href="#contact" onClick={() => chooseService('personal-care')}><img src={asset('web/living-routines.png')} alt="Illustrative scene of a caregiver helping an older woman brush her hair" loading="lazy" /><span>Personal support <b>↗</b></span></a></div></div></section>

      <section className="journey-services journey-section" id="services" aria-labelledby="services-heading"><svg className="journey-services-curve" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H1440V33C1200 80 1030 84 795 55S315 12 0 56Z" fill="#1d223a"/><path d="M0 56C315 12 560 26 795 55S1200 80 1440 33" fill="none" stroke="#e79565" strokeWidth="2"/></svg><div className="journey-section-number">03 <span>THE CARE JOURNAL</span></div><div className="journey-services-head"><h2 id="services-heading">Care for every <em>kind of day.</em></h2><p>Explore support for different days and needs. Choose one to ask about it, and we can talk through what may fit your family.</p></div><a className="journey-service-feature" href="#contact" onClick={() => chooseService('companionship')}><div className="journey-service-feature-copy"><span>01</span><div><strong>Companionship</strong><p>Meaningful company and help with everyday moments.</p><i aria-hidden="true">⟶</i></div></div><img src={asset('web/companion-restored.webp')} alt="Older woman and caregiver sharing a warm moment" loading="lazy" /></a><div className="journey-service-list">{journeyServices.slice(1).map(([name, description], index) => <a href="#contact" onClick={() => chooseService(name.toLowerCase().replaceAll(' ', '-'))} key={name}><span>{String(index + 2).padStart(2, '0')}</span><strong>{name}</strong><small>{description}</small><b aria-hidden="true">⟶</b></a>)}</div></section>

      <section className="journey-how journey-section" id="how" aria-labelledby="how-heading"><div className="journey-how-intro"><div className="journey-section-number">04 <span>HOW CARE STARTS</span></div><h2 id="how-heading">The first step is<br /><em>a conversation.</em></h2><p>There is no perfect way to begin. Tell us what is on your mind, and we will talk through what comes next together.</p><a className="journey-button journey-button-dark" href="#contact">Start a conversation <span>↗</span></a></div><div className="journey-how-photo"><img src={asset('web/approach-documentary.jpg')} alt="Illustrative scene of two women sharing tea at home" loading="lazy" /></div><ol className="journey-steps">{steps.map(([title, text], index) => <li key={title}><span className="journey-step-number">{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{text}</p></li>)}</ol></section>

      <section className="journey-hospice journey-section" aria-labelledby="hospice-heading"><div className="journey-hospice-photo"><img src={asset('web/living-hands.png')} alt="A caregiver holding an older person’s hands" loading="lazy" /></div><div className="journey-hospice-copy"><div className="journey-section-number">05 <span>HOSPICE CARE</span></div><h2 id="hospice-heading">Comfort through<br /><em>every stage.</em></h2><p>Reach out to discuss your family's needs and the comfort-focused support available.</p><a className="journey-button journey-button-dark" href="#contact" onClick={() => chooseService('hospice-care')}>Ask about care <span>↗</span></a></div></section>

      <section className="journey-stories journey-section" aria-labelledby="stories-heading"><span className="journey-stories-mark" aria-hidden="true">“</span><div className="journey-section-number">06 <span>FAMILY STORIES</span></div><h2 id="stories-heading">Stories worth <em>sharing.</em></h2><p>Real words from families will live here after Rana approves them.</p><div className="journey-story-slots"><article><span>01 / FAMILY STORY</span><strong>Space for a family's experience</strong><p>Awaiting an approved story about everyday care and connection.</p></article><article><span>02 / FAMILY STORY</span><strong>Space for a family's experience</strong><p>Awaiting an approved story about finding support at home.</p></article></div></section>

      <section className="journey-care-details journey-section" aria-labelledby="care-details-heading"><div className="journey-care-details-intro"><span className="journey-section-number">CARE DETAILS TO CONFIRM</span><h2 id="care-details-heading">The details that help you <em>plan.</em></h2><p>Rana will confirm these practical details before the full site launches.</p></div><div className="journey-care-details-grid"><article><span>01</span><h3>Where we serve</h3><p>Confirm the complete service area beyond Arlington.</p></article><article><span>02</span><h3>When care is available</h3><p>Confirm office hours, response times, and care availability.</p></article><article><span>03</span><h3>Payment options</h3><p>Confirm accepted payment methods and service-specific terms.</p></article><article><span>04</span><h3>Care team & services</h3><p>Confirm team credentials and the exact scope of each service.</p></article></div><p className="journey-care-details-note">Illustrative imagery and family stories also need Rana's approval before publication.</p></section>

      <section className="journey-contact" id="contact" aria-labelledby="journey-contact-heading"><div className="journey-contact-heading journey-section"><div className="journey-section-number">07 <span>GET IN TOUCH</span></div><h2 id="journey-contact-heading">Let's talk about your <em>care needs.</em></h2></div><div className="journey-contact-body journey-section"><div className="journey-contact-story"><img src={asset('web/live-in-restored.webp')} alt="A caregiver helping an older woman with her walker" loading="lazy" /><div className="journey-contact-direct"><a href="tel:+17747193515">Call us <strong>+1 (774) 719-3515</strong></a><a href="mailto:info@ranahomehealthcare.net">Email us <strong>info@ranahomehealthcare.net</strong></a></div><p>Arlington, Massachusetts</p></div><div className="journey-inquiry"><form onSubmit={prepareHomeInquiry}><div className="journey-form-row"><label><span className="journey-field-label">Your name <b>*</b></span><input name="name" type="text" autoComplete="name" required /></label><label><span className="journey-field-label">Email address <b>*</b></span><input name="email" type="email" autoComplete="email" required /></label></div><label><span className="journey-field-label">Phone <small>(optional)</small></span><input name="phone" type="tel" autoComplete="tel" /></label><fieldset className={`journey-chips ${serviceError ? 'has-error' : ''}`} aria-describedby={serviceError ? 'chip-error' : undefined}><legend className="journey-field-label">Care interest <b>*</b> <small>(choose any that apply)</small></legend><div className="journey-chip-list">{interests.map((item) => <label className="journey-chip" key={item.value}><input type="checkbox" name="service" value={item.value} checked={services.includes(item.value)} onChange={() => toggleService(item.value)} /><span>{item.label}</span></label>)}</div>{serviceError && <p id="chip-error" className="journey-field-error" role="alert">Please choose at least one area of care, or “Not sure yet”.</p>}</fieldset><label><span className="journey-field-label">How can we help? <b>*</b></span><textarea name="message" rows="4" required /></label><button className="journey-button journey-button-dark" type="submit">Prepare my inquiry <span>↗</span></button><small className="journey-form-note">This demo prepares an email for you to review and send. Please do not include sensitive medical information.</small></form>{draft && <div className="journey-draft" role="status"><strong>Your draft is ready.</strong><p>Review it and press send in your email app. This demo has not sent your message.</p><a className="journey-button journey-button-dark" href={draft.href}>Open email draft <span>↗</span></a><button type="button" onClick={copyHomeSummary}>{copied ? 'Inquiry details copied ✓' : 'Copy inquiry details'}</button></div>}</div></div></section>
    </main>
    <footer className="journey-footer"><a className="journey-footer-brand" href="#main" aria-label="Rana Home Healthcare Solutions, back to top"><img src={asset('rana-logo-mark.png')} alt="Rana" /><span>home healthcare solutions</span><small>Compassion in Every Mile, Care in Every Step</small></a><nav aria-label="Footer navigation">{navSections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav><div><a href="tel:+17747193515">+1 (774) 719-3515</a><a href="mailto:info@ranahomehealthcare.net">info@ranahomehealthcare.net</a><span>Arlington, Massachusetts</span><small>Illustrative redesign concept</small></div><a className="journey-to-top" href="#main">Back to top <span aria-hidden="true">↑</span></a></footer>
  </div>;
}

const interests = [
  { value: 'companionship', label: 'Companionship' },
  { value: 'personal-care', label: 'Personal care' },
  { value: 'dementia-care', label: 'Dementia care' },
  { value: 'live-in-care', label: 'Live-in care' },
  { value: 'transportation', label: 'Transportation' },
  { value: 'transition-home', label: 'Transition home' },
  { value: 'hospice-care', label: 'Hospice care' },
  { value: 'not-sure', label: 'Not sure yet' },
];

createRoot(document.getElementById('root')).render(<JourneyHome />);
