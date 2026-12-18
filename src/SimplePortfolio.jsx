import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Mail,
  Layers,
  User,
  GraduationCap,
  Send,
  Phone,
  Globe,
} from 'lucide-react';
import SelectedProjectsSection from './SelectedProjectsSection';
import SkillsSection from './SkillsSection';
import ContactSection from './ContactSection';
import heroBannerImg from './assets/iamges/image copy 3.png';
import aboutBgImg from './assets/iamges/background.png';
import './simple.css';

const SLIDES = [
  { id: 'home', num: '01', label: 'Home' },
  { id: 'about', num: '02', label: 'About' },
  { id: 'work', num: '03', label: 'Work' },
  { id: 'skills', num: '04', label: 'Skills' },
  { id: 'contact', num: '05', label: 'Contact' },
];

const EXPERIENCE_LIST = [
  {
    role: 'Graphics & UI/UX Designer',
    org: 'Freelance / Independent',
    period: '2021 – Present',
  },
  {
    role: 'UI & Web Designer',
    org: 'Techno Mantra',
    period: '2019 – 2021',
  },
  {
    role: 'Graphic Designer (Intern)',
    org: 'Creative Studio',
    period: '2018 – 2019',
  },
];

const EDUCATION_LIST = [
  {
    title: 'B.Sc. in Computer Science',
    org: 'Maharaja College, Indore',
    period: '2018 – 2021',
  },
  {
    title: 'UI/UX Design Certification',
    org: 'Google UX Design',
    period: '2022',
  },
  {
    title: 'Advanced Graphic Design',
    org: 'Adobe Certified Professional',
    period: '2021',
  },
];

const SOFTWARES = [
  { id: 'figma', label: 'Figma', type: 'figma' },
  { id: 'ps', label: 'Photoshop', code: 'Ps', bg: '#001e36', fg: '#31a8ff', border: '#001e36' },
  { id: 'ai', label: 'Illustrator', code: 'Ai', bg: '#330000', fg: '#ff9a00', border: '#ff9a00' },
  { id: 'xd', label: 'Adobe XD', code: 'Xd', bg: '#470137', fg: '#ff61f6', border: '#470137' },
  { id: 'id', label: 'InDesign', code: 'Id', bg: '#49021f', fg: '#ff3366', border: '#49021f' },
  { id: 'ae', label: 'After Effects', code: 'Ae', bg: '#00005b', fg: '#9999ff', border: '#00005b' },
];

export default function SimplePortfolio({ onSwitchToAnimated }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const lockRef = useRef(false);
  const viewportRef = useRef(null);
  const touchStartRef = useRef({ x: 0, y: 0 });

  const goToSlide = useCallback((idx) => {
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, idx));
    setActiveSlide(clamped);
  }, []);

  const stepSlide = useCallback((delta) => {
    if (lockRef.current) return;
    lockRef.current = true;
    setActiveSlide((prev) => Math.max(0, Math.min(SLIDES.length - 1, prev + delta)));
    setTimeout(() => {
      lockRef.current = false;
    }, 680);
  }, []);

  // Subtle GPU-only ambient cursor light (--mx, --my) without re-renders
  const handlePointerMove = useCallback((e) => {
    if (!viewportRef.current) return;
    const rect = viewportRef.current.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * 100;
    const my = ((e.clientY - rect.top) / rect.height) * 100;
    viewportRef.current.style.setProperty('--mx', `${mx.toFixed(2)}%`);
    viewportRef.current.style.setProperty('--my', `${my.toFixed(2)}%`);
  }, []);

  // Mouse wheel / trackpad: vertical or horizontal scroll moves slides Right <-> Left
  useEffect(() => {
    const handleWheel = (e) => {
      const dominantDelta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(dominantDelta) < 12) return;
      e.preventDefault();
      stepSlide(dominantDelta > 0 ? 1 : -1);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [stepSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        stepSlide(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        stepSlide(-1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [stepSlide]);

  // Touch swipe support
  const handleTouchStart = (e) => {
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e) => {
    const dx = touchStartRef.current.x - e.changedTouches[0].clientX;
    const dy = touchStartRef.current.y - e.changedTouches[0].clientY;
    const dominant = Math.abs(dx) > Math.abs(dy) ? dx : dy;
    if (Math.abs(dominant) > 45) {
      stepSlide(dominant > 0 ? 1 : -1);
    }
  };

  const getSlideStateClass = (idx) => {
    if (idx === activeSlide) return 'is-active';
    return idx < activeSlide ? 'is-before' : 'is-after';
  };

  return (
    <div
      ref={viewportRef}
      className="sp-viewport"
      onPointerMove={handlePointerMove}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top Header with Floating Pill Nav + Gold Scroll Progress */}
      <header className="sp-header">
        <button className="sp-brand" onClick={() => goToSlide(0)}>
          <span className="sp-brand-mark" aria-hidden="true">B</span>
          <span className="sp-brand-text">
            BHAVESH VAGH <span className="sp-brand-year">&apos;26</span>
          </span>
        </button>

        <nav className="sp-nav" aria-label="Primary sections">
          {SLIDES.map((s, idx) => {
            const isItemActive = activeSlide === idx;
            return (
              <button
                key={s.id}
                className={`sp-nav-item ${isItemActive ? 'active' : ''}`}
                onClick={() => goToSlide(idx)}
              >
                {isItemActive && (
                  <motion.span
                    layoutId="spNavPill"
                    className="sp-nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="sp-nav-num">{s.num}</span>
                <span className="sp-nav-label">{s.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sp-header-actions">
          <button className="sp-animated-btn" onClick={onSwitchToAnimated}>
            <span className="sp-animated-dot" />
            <span>See Animated Portfolio</span>
            <span className="sp-animated-arrow" aria-hidden="true">
              <ArrowRight size={13} strokeWidth={2.4} />
            </span>
          </button>
        </div>

        <motion.div
          className="sp-header-progress"
          initial={false}
          animate={{ scaleX: (activeSlide + 1) / SLIDES.length }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        />
      </header>

      {/* Layered Depth Stage (replaces flat horizontal sidecard slider) */}
      <div className="sp-deck">
        {/* SLIDE 01: HERO BANNER */}
        <section
          className={`sp-slide sp-slide-hero ${getSlideStateClass(0)}`}
          aria-label="Home"
          aria-hidden={activeSlide !== 0}
        >
          <div className="sp-hero-layout">
            <div className="sp-hero-banner-wrap">
              <img
                src={heroBannerImg}
                alt="Bhavesh Vagh Portfolio '26"
                className="sp-hero-banner-img"
              />
            </div>

            <div className="sp-hero-footer-strip">
              <div className="sp-hero-role">
                <strong>Graphic &amp; UI/UX Designer</strong>
                <span>India · Available for Select Projects</span>
              </div>

              <div className="sp-hero-cta-group">
                <button className="sp-primary-btn" onClick={() => goToSlide(2)}>
                  Selected Work <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SLIDE 02: ABOUT (Left ID Card background.png + Right Resume Card Design) */}
        <section
          className={`sp-slide sp-slide-about ${getSlideStateClass(1)}`}
          aria-label="About"
          aria-hidden={activeSlide !== 1}
        >
          {/* Seamless Left Hanging ID Card from background.png */}
          <div className="sp-about-left-bg" aria-hidden="true">
            <div className="sp-about-lanyard-sway">
              <img src={aboutBgImg} alt="" className="sp-about-left-img" />
            </div>
          </div>

          {/* Decorative Organic Corner Waves (Right Side) */}
          <svg
            className="sp-about-waves"
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M1010 0 C1100 185, 1245 305, 1440 350 L1440 0 Z"
              fill="#e9cfb4"
              opacity="0.72"
            />
            <path
              d="M1185 0 C1245 140, 1340 225, 1440 262 L1440 0 Z"
              fill="#1d2b3a"
            />
            <path
              d="M820 900 C1040 865, 1265 815, 1440 730 L1440 900 Z"
              fill="#e6c4a2"
              opacity="0.78"
            />
          </svg>

          <div className="sp-slide-inner sp-about-shell">
            <div className="sp-about-split">
              {/* Left spacer over the hanging ID card */}
              <div className="sp-about-spacer" aria-hidden="true" />

              {/* Right Side: Exact Reference Layout */}
              <div className="sp-about-right-panel">
                {/* TOP INTRO */}
                <div className="sp-about-header-block">
                  <h2 className="sp-im-title">
                    I&rsquo;m <span>Bhavesh</span>
                  </h2>

                  <p className="sp-im-bio">
                    I am a Graphics &amp; UI/UX Designer and I design because I love solving problems, nurturing why, and making things feel right. I build clean, user-centric, and visually impactful designs that turn ideas into real, engaging experiences.
                  </p>
                </div>

                {/* MAIN WHITE CARD */}
                <div className="sp-resume-card">
                  {/* Column 1: EXPERIENCE */}
                  <div className="sp-resume-col sp-rc-col-1">
                    <div className="sp-skew-badge">
                      <span className="sp-skew-badge-inner">
                        <User size={13} strokeWidth={2.2} />
                        EXPERIENCE
                      </span>
                    </div>

                    <div className="sp-timeline">
                      {EXPERIENCE_LIST.map((item, idx) => (
                        <div
                          className="sp-tl-item"
                          key={item.role}
                          style={{ '--stagger-i': idx }}
                        >
                          <span className="sp-tl-dot" aria-hidden="true" />
                          <div className="sp-tl-title">{item.role}</div>
                          <div className="sp-tl-org">{item.org}</div>
                          <div className="sp-tl-period">{item.period}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Column 2: EDUCATION */}
                  <div className="sp-resume-col sp-rc-col-2">
                    <div className="sp-skew-badge">
                      <span className="sp-skew-badge-inner">
                        <GraduationCap size={14} strokeWidth={2.2} />
                        EDUCATION
                      </span>
                    </div>

                    <div className="sp-timeline">
                      {EDUCATION_LIST.map((item, idx) => (
                        <div
                          className="sp-tl-item"
                          key={item.title}
                          style={{ '--stagger-i': idx }}
                        >
                          <span className="sp-tl-dot" aria-hidden="true" />
                          <div className="sp-tl-title">{item.title}</div>
                          <div className="sp-tl-org">{item.org}</div>
                          <div className="sp-tl-period">{item.period}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Column 3: CONTACT & SOFTWARES */}
                  <div className="sp-resume-col sp-resume-col-last sp-rc-col-3">
                    <div>
                      <div className="sp-skew-badge">
                        <span className="sp-skew-badge-inner">
                          <Send size={12} strokeWidth={2.2} />
                          CONTACT
                        </span>
                      </div>

                      <div className="sp-rc-contact-list">
                        <a className="sp-rc-contact-row" href="mailto:bhavesh@technomantra.in">
                          <span className="sp-rc-icon">
                            <Mail size={14} strokeWidth={2.1} />
                          </span>
                          <span>bhavesh@technomantra.in</span>
                        </a>
                        <a className="sp-rc-contact-row" href="tel:+919876543210">
                          <span className="sp-rc-icon">
                            <Phone size={14} strokeWidth={2.1} />
                          </span>
                          <span>+91 98765 43210</span>
                        </a>
                        <a
                          className="sp-rc-contact-row"
                          href="https://www.linkedin.com/"
                          target="_blank"
                          rel="noreferrer"
                        >
                          <span className="sp-rc-icon sp-rc-in">in</span>
                          <span>linkedin.com/in/bhavesh</span>
                        </a>
                        <a
                          className="sp-rc-contact-row"
                          href="https://www.bhaveshdesigns.com"
                          target="_blank"
                          rel="noreferrer"
                        >
                          <span className="sp-rc-icon">
                            <Globe size={14} strokeWidth={2.1} />
                          </span>
                          <span>www.bhaveshdesigns.com</span>
                        </a>
                      </div>
                    </div>

                    <div className="sp-rc-sw-wrap">
                      <div className="sp-skew-badge">
                        <span className="sp-skew-badge-inner">
                          <Layers size={13} strokeWidth={2.2} />
                          SOFTWARES
                        </span>
                      </div>

                      <div className="sp-sw-row">
                        {SOFTWARES.map((sw, idx) =>
                          sw.type === 'figma' ? (
                            <span
                              className="sp-sw-icon sp-sw-plain"
                              key={sw.id}
                              title={sw.label}
                              style={{ '--sw-i': idx }}
                            >
                              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                                <path fill="#F24E1E" d="M8.5 3h3.5v6H8.5a3 3 0 1 1 0-6z" />
                                <path fill="#FF7262" d="M12 3h3.5a3 3 0 1 1 0 6H12V3z" />
                                <path fill="#A259FF" d="M8.5 9H12v6H8.5a3 3 0 1 1 0-6z" />
                                <path fill="#1ABCFE" d="M12 12a3 3 0 1 1 6 0 3 3 0 0 1-6 0z" />
                                <path fill="#0ACF83" d="M8.5 15H12v3a3 3 0 1 1-3.5-3z" />
                              </svg>
                            </span>
                          ) : (
                            <span
                              className="sp-sw-icon sp-sw-adobe"
                              key={sw.id}
                              title={sw.label}
                              style={{
                                '--sw-i': idx,
                                backgroundColor: sw.bg,
                                color: sw.fg,
                                border: `1.5px solid ${sw.border}`,
                              }}
                            >
                              {sw.code}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SLIDE 03: SELECTED PROJECTS (Asymmetric Mosaic Gallery) */}
        <SelectedProjectsSection stateClass={getSlideStateClass(2)} isActive={activeSlide === 2} />

        {/* SLIDE 04: SKILLS & EXPERTISE */}
        <SkillsSection stateClass={getSlideStateClass(3)} isActive={activeSlide === 3} />

        {/* SLIDE 05: CONTACT */}
        <ContactSection
          stateClass={getSlideStateClass(4)}
          isActive={activeSlide === 4}
          onSwitchToAnimated={onSwitchToAnimated}
        />
      </div>

      {/* Bottom Floating Studio Control Dock */}
      <footer className="sp-bottom-dock">
        <div className="sp-scroll-hint">
          <span className="sp-dock-badge">{SLIDES[activeSlide].num}</span>
          <span className="sp-dock-total">/ 0{SLIDES.length}</span>
          <span className="sp-dock-sep" aria-hidden="true" />
          <span className="sp-dock-section">{SLIDES[activeSlide].label}</span>
          <span className="sp-dock-cue">· Scroll</span>
        </div>

        <div className="sp-dots" role="tablist" aria-label="Slide progress">
          {SLIDES.map((s, idx) => (
            <button
              key={s.id}
              className={`sp-dot ${activeSlide === idx ? 'active' : ''}`}
              onClick={() => goToSlide(idx)}
              aria-label={`Go to ${s.label}`}
            />
          ))}
        </div>

        <div className="sp-arrows">
          <button
            className="sp-arrow-btn"
            onClick={() => goToSlide(activeSlide - 1)}
            disabled={activeSlide === 0}
            aria-label="Previous slide"
          >
            <ChevronLeft size={16} strokeWidth={2.2} />
          </button>
          <span className="sp-arrows-divider" aria-hidden="true" />
          <button
            className="sp-arrow-btn"
            onClick={() => goToSlide(activeSlide + 1)}
            disabled={activeSlide === SLIDES.length - 1}
            aria-label="Next slide"
          >
            <ChevronRight size={16} strokeWidth={2.2} />
          </button>
        </div>
      </footer>
    </div>
  );
}
