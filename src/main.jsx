import React, { useState, useRef, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowRight, ArrowLeft, Menu, X, Instagram, Dribbble, Mail, Volume2, VolumeX } from 'lucide-react';
import SimplePortfolio from './SimplePortfolio';
import AboutSection from './AboutSection';
import ProjectsSection from './ProjectsSection';
import ExperienceSection from './ExperienceSection';
import bhaveshLogo from './assets/iamges/Pirate Skull BHAVESH Logo (1).png';
import bannerVideo from './assets/iamges/BHAVESH BG video_11.mp4';
import './style.css';

function HeroBanner(){
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  const toggleSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section className="hero-banner-section" id="top">
      <div className="hero-banner-container">
        <video
          ref={videoRef}
          className="hero-banner-video"
          src={bannerVideo}
          autoPlay
          loop
          muted={isMuted}
          playsInline
        />
        <div className="hero-banner-vignette" />
        <button
          className="banner-audio-btn"
          onClick={toggleSound}
          aria-label={isMuted ? "Unmute video" : "Mute video"}
          title={isMuted ? "Unmute audio" : "Mute audio"}
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        <div className="hero-scroll-pill">
          <span /> SCROLL TO EXPLORE
        </div>
      </div>
    </section>
  );
}

function Header({onSwitchToSimple}){const [open,setOpen]=useState(false);return <header className="header"><a className="brand-logo-link" href="#top" aria-label="Bhavesh Home"><img src={bhaveshLogo} alt="Bhavesh" className="brand-logo-img"/></a><nav className={open?'nav nav-open':'nav'}><a href="#work" onClick={()=>setOpen(false)}>Work</a><a href="#about" onClick={()=>setOpen(false)}>About</a><a href="#skills" onClick={()=>setOpen(false)}>Skills</a><a href="#contact" onClick={()=>setOpen(false)}>Contact</a></nav><div className="header-right-actions"><button type="button" className="mode-switch-simple-btn" onClick={onSwitchToSimple}><ArrowLeft size={14}/> Simple Portfolio</button><a className="header-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a></div><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button></header>}
function App(){
  const [portfolioMode, setPortfolioMode] = useState('simple');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [portfolioMode]);

  if (portfolioMode === 'simple') {
    return <SimplePortfolio onSwitchToAnimated={() => setPortfolioMode('animated')} />;
  }

  return <><div className="grain"/><Header onSwitchToSimple={() => setPortfolioMode('simple')}/><main id="top"><HeroBanner/>
<AboutSection/>
<ProjectsSection/>
<ExperienceSection/>
<section className="contact section-wrap" id="contact"><span className="section-kicker">04 / HAVE A GOOD ONE IN MIND?</span><div className="contact-content"><h2>Let’s make<br/><em>it mean something.</em></h2><a className="contact-circle" href="mailto:hello@bhaveshvag.com" aria-label="Email Bhavesh"><ArrowUpRight size={34}/></a></div><a className="contact-email" href="mailto:hello@bhaveshvag.com">hello@bhaveshvag.com</a><div className="contact-bottom"><span>GOOD IDEAS START WITH A HELLO.</span><span>INDIA · WORKING WORLDWIDE</span></div></section></main><footer className="footer"><a className="brand-logo-link" href="#top" aria-label="Bhavesh Home"><img src={bhaveshLogo} alt="Bhavesh" className="brand-logo-img brand-logo-footer"/></a><span>© 2026 BHAVESH VAG. MADE WITH INTENTION.</span><div className="socials"><a href="https://instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17}/></a><a href="https://dribbble.com/" target="_blank" rel="noreferrer" aria-label="Dribbble"><Dribbble size={17}/></a><a href="mailto:hello@bhaveshvag.com" aria-label="Email"><Mail size={17}/></a></div><a className="back-top" href="#top">BACK TO TOP ↑</a></footer></>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
