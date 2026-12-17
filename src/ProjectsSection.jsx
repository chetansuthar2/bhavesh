import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight, ExternalLink, Github, Globe, Laptop, Sparkles, Layers, Play, Pause } from 'lucide-react';
import './projects.css';

// Faceted 3D Ruby / Magenta Gemstone Corner matching the user's sample image
function GemstoneCorner({ position = "tl" }) {
  const transforms = {
    tl: "rotate(0deg)",
    tr: "rotate(90deg)",
    br: "rotate(180deg)",
    bl: "rotate(270deg)",
  };

  return (
    <svg
      className={`gemstone-corner gem-${position}`}
      style={{ transform: transforms[position] }}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer bezel backing */}
      <polygon points="0,0 40,0 26,14 14,26 0,40" fill="#4c0519" opacity="0.9" />
      {/* Upper facet: Bright ruby pink */}
      <polygon points="4,4 36,4 26,14 14,14" fill="#fb7185" />
      {/* Left facet: Mid crimson */}
      <polygon points="4,4 14,14 14,26 4,36" fill="#f43f5e" />
      {/* Center peak facet: Ultra-bright diamond sparkle */}
      <polygon points="14,14 26,14 20,20" fill="#fff1f2" />
      <polygon points="14,14 20,20 14,26" fill="#fecdd3" />
      {/* Lower right facets: Deep ruby shadow */}
      <polygon points="26,14 36,4 36,36 20,20" fill="#e11d48" />
      <polygon points="14,26 20,20 36,36 4,36" fill="#be123c" />
      {/* Specular highlight lines */}
      <line x1="4" y1="4" x2="20" y2="20" stroke="#ffffff" strokeWidth="1.2" opacity="0.8" />
      <line x1="36" y1="4" x2="20" y2="20" stroke="#fecdd3" strokeWidth="0.8" opacity="0.6" />
    </svg>
  );
}

// Visual Artwork Mockups for each project
function ProjectScreen({ project }) {
  switch (project.id) {
    case 'shiv-safar':
      return (
        <div className="screen-art screen-shiv-safar">
          <div className="art-sky">
            <div className="art-sun-glow" />
            <div className="art-airplane">
              <svg viewBox="0 0 60 24" fill="none" className="airplane-svg">
                <path d="M4 14 L24 13 L34 3 L40 3 L35 12 L54 11 C57 11 59 13 57 15 L50 16 L53 22 L49 22 L44 17 L24 17 L20 22 L16 22 L18 16 Z" fill="#ffffff" />
              </svg>
            </div>
            <div className="art-mountains" />
            <div className="art-mountains-front" />
          </div>
          <div className="art-road">
            <div className="art-bus">
              <div className="bus-body">
                <div className="bus-windshield" />
                <div className="bus-windows">
                  <span /><span /><span /><span />
                </div>
                <div className="bus-headlights" />
              </div>
            </div>
          </div>
          <div className="art-overlay-text">
            <span className="art-brand-badge">Shiv Safar Holidays</span>
            <h3>Making Every<br /><span className="gold-text">Trip Special</span></h3>
            <span className="art-cta-mini">Explore · Travel · Discover</span>
          </div>
        </div>
      );

    case 'aura':
      return (
        <div className="screen-art screen-aura">
          <div className="art-earbuds-scene">
            <div className="earbud-glow-cyan" />
            <div className="earbud-glow-pink" />
            <div className="earbuds-case">
              <div className="case-lid" />
              <div className="case-glow-ring" />
            </div>
            <div className="earbud-left">
              <div className="bud-head" />
              <div className="bud-stem" />
            </div>
            <div className="earbud-right">
              <div className="bud-head" />
              <div className="bud-stem" />
            </div>
          </div>
          <div className="art-overlay-text">
            <span className="art-brand-badge">Aura Sound</span>
            <h3>Premium<br /><span className="cyan-text">Audio Experience</span></h3>
            <span className="art-cta-mini">Hi-Res Wireless · Active ANC</span>
          </div>
        </div>
      );

    case 'sikhar-fleet':
      return (
        <div className="screen-art screen-fleet">
          <div className="fleet-dashboard-mockup">
            <div className="fleet-stat-row">
              <div className="fleet-stat-pill">
                <span className="pill-lbl">Vehicles</span>
                <strong>42</strong>
              </div>
              <div className="fleet-stat-pill">
                <span className="pill-lbl">Active</span>
                <strong className="green-txt">38</strong>
              </div>
              <div className="fleet-stat-pill">
                <span className="pill-lbl">Alerts</span>
                <strong className="pink-txt">4</strong>
              </div>
            </div>
            <div className="fleet-chart-wave">
              <svg viewBox="0 0 240 60" fill="none" className="chart-svg">
                <path d="M0,45 Q40,15 80,35 T160,20 T240,10 L240,60 L0,60 Z" fill="url(#chartGrad)" opacity="0.4" />
                <path d="M0,45 Q40,15 80,35 T160,20 T240,10" stroke="#c084fc" strokeWidth="2.5" fill="none" />
                <defs>
                  <linearGradient id="chartGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#c084fc" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#581c87" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className="fleet-donut-ring" />
          </div>
          <div className="art-overlay-text">
            <span className="art-brand-badge">Sikhar Fleet</span>
            <h3>Fleet<br /><span className="purple-text">Intelligence</span></h3>
            <span className="art-cta-mini">Real-Time Telemetry &amp; Routes</span>
          </div>
        </div>
      );

    case 'kamui':
      return (
        <div className="screen-art screen-kamui">
          <div className="kamui-art-backdrop">
            <div className="kamui-blood-moon" />
            <div className="kamui-temple-silhouette" />
            <div className="kamui-rune-circle" />
            <div className="kamui-sparks">✦ ✧ ✦</div>
          </div>
          <div className="art-overlay-text">
            <span className="art-brand-badge">神の世界 · KAMUI</span>
            <h3>Beyond The<br /><span className="pink-text">Spirit Veil</span></h3>
            <span className="art-cta-mini">WebGL Experience · Art Direction</span>
          </div>
        </div>
      );

    case 'mythos':
      return (
        <div className="screen-art screen-mythos">
          <div className="mythos-art-backdrop">
            <div className="mythos-constellation" />
            <div className="mythos-tarot-duo">
              <div className="mythos-card-a" />
              <div className="mythos-card-b" />
            </div>
          </div>
          <div className="art-overlay-text">
            <span className="art-brand-badge">MYTHOS ARCANA</span>
            <h3>Card<br /><span className="gold-text">Universe</span></h3>
            <span className="art-cta-mini">Dark Fantasy Identity &amp; System</span>
          </div>
        </div>
      );

    default:
      return null;
  }
}

// 5 Curated Projects matching user's requested sample aesthetic
const projectsList = [
  {
    id: 'shiv-safar',
    indexStr: '01 / 05',
    category: 'Business Website',
    catIcon: Globe,
    title: 'Shiv Safar Holidays',
    desc: 'A travel website for booking holiday packages with stunning UI and smooth booking experience.',
    link: '#contact',
    github: 'https://github.com/',
  },
  {
    id: 'aura',
    indexStr: '02 / 05',
    category: 'Web Application',
    catIcon: Laptop,
    title: 'E-Commerce Platform',
    desc: 'A modern e-commerce solution with product management, custom audio visualizer, cart, and secure checkout.',
    link: '#contact',
    github: 'https://github.com/',
  },
  {
    id: 'sikhar-fleet',
    indexStr: '03 / 05',
    category: 'Web Application',
    catIcon: Laptop,
    title: 'Fleet Management System',
    desc: 'A fleet operations platform to manage vehicles, trips, live route telemetry, fuel, and revenues.',
    link: '#contact',
    github: 'https://github.com/',
  },
  {
    id: 'kamui',
    indexStr: '04 / 05',
    category: 'Digital Experience',
    catIcon: Sparkles,
    title: 'KAMUI — The Spirit World',
    desc: 'An immersive interactive art experience blending Japanese dark folklore with cutting-edge 3D animation.',
    link: '#contact',
    github: 'https://github.com/',
  },
  {
    id: 'mythos',
    indexStr: '05 / 05',
    category: 'Game Identity',
    catIcon: Layers,
    title: 'Mythos — Card Universe',
    desc: 'Full visual design system, celestial card identity, and typography for a dark fantasy universe.',
    link: '#contact',
    github: 'https://github.com/',
  },
];

export default function ProjectsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const total = projectsList.length;

  const sectionRef = useRef(null);
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const [scrollDir, setScrollDir] = useState('down'); // 'down' or 'up'

  const nextProject = () => setActiveIdx((prev) => (prev + 1) % total);
  const prevProject = () => setActiveIdx((prev) => (prev - 1 + total) % total);

  // 1. Direction-aware scroll detection (Down vs Up)
  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > lastY + 5) {
        setScrollDir('down');
      } else if (currentY < lastY - 5) {
        setScrollDir('up');
      }
      lastY = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. IntersectionObserver: Does NOT animate on refresh at top; ONLY animates when user enters section!
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSectionVisible(entry.isIntersecting);
      },
      {
        threshold: 0.18, // Triggers only when user genuinely arrives at this section
      }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // 3. Relaxed, Calm Automatic Rotation: 5.0 seconds per card so user can admire details peacefully
  useEffect(() => {
    if (!isAutoPlay || isHovered || !isSectionVisible) return;
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlay, isHovered, isSectionVisible, total]);

  // 4. Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextProject();
      if (e.key === 'ArrowLeft') prevProject();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Entrance Y offset based on scroll direction:
  // Coming down from top -> cards rise up from bottom (y: +220)
  // Coming up from bottom -> cards descend from top (y: -220)
  const entryY = scrollDir === 'down' ? 220 : -220;
  const entryRotX = scrollDir === 'down' ? 32 : -32;

  return (
    <section className="projects-showcase-section" id="work" ref={sectionRef}>
      {/* Dark Mystic Atmosphere Glows & Drifting Embers */}
      <div className="mystic-ambient-mist" />
      <div className="mystic-pulse-orb orb-left" />
      <div className="mystic-pulse-orb orb-right" />

      {/* Floating Mystic Spirit Sparks */}
      <div className="mystic-embers-layer">
        <span className="ember e1">✦</span>
        <span className="ember e2">✧</span>
        <span className="ember e3">◈</span>
        <span className="ember e4">✦</span>
        <span className="ember e5">✧</span>
      </div>

      <div className="projects-inner-container">
        {/* Section Header */}
        <div className="projects-header">
          <motion.span
            className="portfolio-kicker"
            initial={{ opacity: 0, y: 14 }}
            animate={isSectionVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.8 }}
          >
            PORTFOLIO
          </motion.span>

          <motion.div
            className="projects-title-row"
            initial={{ opacity: 0, y: 24 }}
            animate={isSectionVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.9, delay: 0.1 }}
          >
            <span className="bracket-accent">›</span>
            <h2 className="projects-main-title">My Projects</h2>
            <span className="bracket-accent">‹</span>
          </motion.div>

          <motion.p
            className="projects-subtitle"
            initial={{ opacity: 0, y: 18 }}
            animate={isSectionVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            A curated collection of real-world projects I’ve designed and developed.
          </motion.p>
        </div>

        {/* 3D Coverflow Stage with Direction-Aware Staggered 3D Entrance */}
        <div
          className="coverflow-stage"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="coverflow-track">
            {projectsList.map((project, idx) => {
              // Calculate relative offset from activeIdx (-2, -1, 0, 1, 2)
              let offset = idx - activeIdx;
              if (offset > Math.floor(total / 2)) offset -= total;
              if (offset < -Math.floor(total / 2)) offset += total;

              const isMiddle = offset === 0;
              const isLeft = offset === -1;
              const isRight = offset === 1;
              const isHidden = Math.abs(offset) > 1;

              // 3D destination positioning
              let xPos = 0;
              let scale = 0.85;
              let rotY = 0;
              let zIndex = 5;
              let targetOpacity = 0.72;
              let cardDelay = isMiddle ? 0.25 : isLeft ? 0.08 : 0.42;

              if (isMiddle) {
                xPos = 0;
                scale = 1.09;
                rotY = 0;
                zIndex = 20;
                targetOpacity = 1;
              } else if (isLeft) {
                xPos = -345;
                scale = 0.86;
                rotY = 14;
                zIndex = 8;
                targetOpacity = 0.74;
              } else if (isRight) {
                xPos = 345;
                scale = 0.86;
                rotY = -14;
                zIndex = 8;
                targetOpacity = 0.74;
              } else {
                xPos = offset < 0 ? -620 : 620;
                targetOpacity = 0;
                scale = 0.6;
              }

              return (
                <motion.div
                  key={project.id}
                  className={`coverflow-card ${isMiddle ? 'card-center-big' : 'card-side-back'}`}
                  onClick={() => {
                    if (isLeft) prevProject();
                    if (isRight) nextProject();
                  }}
                  initial={false}
                  animate={
                    isSectionVisible
                      ? {
                          x: xPos,
                          y: 0,
                          scale: scale,
                          rotateX: 0,
                          rotateY: rotY,
                          opacity: targetOpacity,
                          zIndex: zIndex,
                        }
                      : {
                          x: xPos,
                          y: entryY,
                          scale: scale * 0.9,
                          rotateX: entryRotX,
                          rotateY: rotY,
                          opacity: 0,
                          zIndex: zIndex,
                        }
                  }
                  transition={{
                    duration: 1.35, // Calm, generous, majestic duration
                    delay: isSectionVisible ? cardDelay : 0,
                    ease: [0.16, 1, 0.3, 1], // Smooth cinematic deceleration
                  }}
                  style={{
                    pointerEvents: isHidden ? 'none' : 'auto',
                  }}
                >
                  <div className="gemstone-card-frame">
                    {/* 4 Corner Gemstone Crystals */}
                    <GemstoneCorner position="tl" />
                    <GemstoneCorner position="tr" />
                    <GemstoneCorner position="bl" />
                    <GemstoneCorner position="br" />

                    {/* Metallic Frame Bevel Highlights */}
                    <div className="frame-bevel-top" />
                    <div className="frame-bevel-bottom" />
                    <div className="frame-side-tab tab-left" />
                    <div className="frame-side-tab tab-right" />

                    {/* Top Center Index Tag (e.g. 01 / 05) */}
                    <div className="card-top-index-pill">
                      <span>{project.indexStr}</span>
                    </div>

                    {/* Inner Card Content */}
                    <div className="card-inner-canvas">
                      {/* Top Visual Screen Preview */}
                      <div className="card-screen-wrap">
                        <ProjectScreen project={project} />
                      </div>

                      {/* Bottom Info Section */}
                      <div className="card-meta-wrap">
                        {/* Category Pill */}
                        <div className="category-pill-tag">
                          <project.catIcon size={13} className="pill-icon" />
                          <span>{project.category}</span>
                        </div>

                        {/* Title */}
                        <h3 className="project-title-text">{project.title}</h3>

                        {/* Description */}
                        <p className="project-desc-text">{project.desc}</p>

                        {/* Action Buttons Row */}
                        <div className="project-actions-row">
                          <div className="icon-btns-group">
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              className="circle-act-btn"
                              aria-label="View Source Code"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <Github size={15} />
                            </a>
                            <a
                              href={project.link}
                              className="circle-act-btn"
                              aria-label="Preview Project"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <ExternalLink size={15} />
                            </a>
                          </div>

                          <span className="actions-divider" />

                          <a
                            href={project.link}
                            className="view-project-link"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <span>View Project</span>
                            <ArrowRight size={15} className="arrow-svg" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 3D Floor Shadow under the Card */}
                  <div className={`card-floor-depth-shadow ${isMiddle ? 'shadow-middle-big' : ''}`} />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Carousel Navigation Controls */}
        <motion.div
          className="carousel-controls-bar"
          initial={{ opacity: 0, y: 20 }}
          animate={isSectionVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.9, delay: 0.5 }}
        >
          {/* Previous Button */}
          <button
            className="carousel-nav-btn btn-prev"
            onClick={prevProject}
            aria-label="Previous Project"
          >
            <span className="btn-icon-box">
              <ChevronLeft size={16} />
            </span>
            <span className="btn-label-text">PREVIOUS</span>
          </button>

          {/* Center Progress Dashes & Auto-Play Status Indicator */}
          <div className="carousel-center-ctrls">
            <div className="carousel-dashes-track">
              {projectsList.map((_, i) => (
                <button
                  key={i}
                  className={`dash-pill ${activeIdx === i ? 'dash-active' : ''}`}
                  onClick={() => setActiveIdx(i)}
                  aria-label={`Jump to project ${i + 1}`}
                />
              ))}
            </div>

            {/* Play / Pause Toggle Button */}
            <button
              className="autoplay-toggle-btn"
              onClick={() => setIsAutoPlay(!isAutoPlay)}
              title={isAutoPlay ? "Pause Auto-Rotation" : "Resume Auto-Rotation"}
              aria-label={isAutoPlay ? "Pause Auto-Rotation" : "Resume Auto-Rotation"}
            >
              {isAutoPlay ? <Pause size={12} /> : <Play size={12} />}
              <span className="autoplay-status-dot" style={{ background: isAutoPlay ? '#ec4899' : '#6b7280' }} />
            </button>
          </div>

          {/* Next Button */}
          <button
            className="carousel-nav-btn btn-next"
            onClick={nextProject}
            aria-label="Next Project"
          >
            <span className="btn-label-text">NEXT</span>
            <span className="btn-icon-box">
              <ChevronRight size={16} />
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
