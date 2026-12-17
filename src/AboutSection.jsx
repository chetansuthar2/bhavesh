import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Palette, Monitor, Layers } from 'lucide-react';
import bgAboutUs from './assets/iamges/bg about us .png';
import './about.css';

// Pirate Ship Wheel / Helm Watermark SVG (Exact match to Sample Image 1)
function ShipHelmWatermark({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="helmWoodGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="50%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#92400e" />
        </radialGradient>
      </defs>
      {/* Outer Wooden Rim */}
      <circle cx="60" cy="60" r="33" stroke="url(#helmWoodGrad)" strokeWidth="4.5" opacity="0.9" />
      {/* Inner Rim */}
      <circle cx="60" cy="60" r="21" stroke="#b45309" strokeWidth="2.5" opacity="0.85" />
      {/* Central Hub */}
      <circle cx="60" cy="60" r="8" fill="#f59e0b" stroke="#78350f" strokeWidth="2" opacity="0.9" />
      {/* 8 Spokes with Rounded Knobs (0, 45, 90, 135, 180, 225, 270, 315 deg) */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 60 60)`}>
          {/* Spoke Shaft */}
          <line x1="60" y1="28" x2="60" y2="8" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />
          {/* Handle Grip Knob */}
          <circle cx="60" cy="6" r="4.5" fill="#f59e0b" stroke="#78350f" strokeWidth="1.5" />
        </g>
      ))}
    </svg>
  );
}

// Ornate Corner Filigree (Vintage Golden Scrollwork - Matching Image 1)
function CornerFiligree({ position = "tl" }) {
  const transforms = {
    tl: "none",
    tr: "scaleX(-1)",
    bl: "scaleY(-1)",
    br: "scale(-1, -1)",
  };
  return (
    <svg
      className={`filigree filigree-${position}`}
      style={{ transform: transforms[position] }}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer curved scroll */}
      <path
        d="M3,16 C3,8.8 8.8,3 16,3 M3,26 C3,13.3 13.3,3 26,3"
        stroke="#fbbf24"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.85"
      />
      {/* Baroque scroll spiral */}
      <path
        d="M6,6 C7.5,4 10.5,4 12,5.5 C13.5,7 12,10 9.5,9.5 C7,9 7.5,6.5 9,6.5"
        stroke="#f59e0b"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Corner Leaflets */}
      <path
        d="M4,11 C6,10 9,12 8,14 C7,16 5,14 4,11 Z"
        fill="#fde047"
        opacity="0.85"
      />
      <path
        d="M11,4 C10,6 12,9 14,8 C16,7 14,5 11,4 Z"
        fill="#fde047"
        opacity="0.85"
      />
      {/* Gold beads */}
      <circle cx="5" cy="5" r="1.5" fill="#fef08a" />
      <circle cx="18" cy="4" r="1" fill="#fcd34d" />
      <circle cx="4" cy="18" r="1" fill="#fcd34d" />
    </svg>
  );
}

// 5 Design Software Cards in Exact Image 1 Formation:
// Row 1 (Back, 2 Cards): Illustrator (Ai), After Effects (Ae)
// Row 2 (Front, 3 Cards): Premiere Pro (Pr), Photoshop (Ps - Center), Adobe XD (Xd)
const softwareCards = [
  {
    id: 1,
    name: 'Illustrator',
    category: 'VECTOR & BRANDING',
    code: 'Ai',
    row: 'back',
    glow: '#f97316',
    badgeStyle: {
      background: '#220e02',
      border: '2px solid #f97316',
      color: '#fb923c',
      boxShadow: '0 0 16px rgba(249, 115, 22, 0.75)',
    },
    // Back row left (nestled between Pr and Ps)
    layoutStyle: {
      left: 'calc(33% - 68px)',
      top: '10px',
    },
  },
  {
    id: 2,
    name: 'After Effects',
    category: 'MOTION & VFX',
    code: 'Ae',
    row: 'back',
    glow: '#c084fc',
    badgeStyle: {
      background: '#160524',
      border: '2px solid #c084fc',
      color: '#d8b4fe',
      boxShadow: '0 0 16px rgba(192, 132, 252, 0.75)',
    },
    // Back row right (nestled between Ps and Xd)
    layoutStyle: {
      left: 'calc(67% - 68px)',
      top: '10px',
    },
  },
  {
    id: 3,
    name: 'Premiere Pro',
    category: 'VIDEO & EDITING',
    code: 'Pr',
    row: 'front',
    glow: '#a855f7',
    badgeStyle: {
      background: '#160829',
      border: '2px solid #a855f7',
      color: '#c084fc',
      boxShadow: '0 0 16px rgba(168, 85, 247, 0.75)',
    },
    // Front row left
    layoutStyle: {
      left: 'calc(15% - 68px)',
      top: '142px',
    },
  },
  {
    id: 4,
    name: 'Photoshop',
    category: 'PHOTO & DESIGN',
    code: 'Ps',
    row: 'front',
    glow: '#38bdf8',
    badgeStyle: {
      background: '#031726',
      border: '2px solid #38bdf8',
      color: '#38bdf8',
      boxShadow: '0 0 20px rgba(56, 189, 248, 0.85)',
    },
    // Front row center
    layoutStyle: {
      left: 'calc(50% - 68px)',
      top: '142px',
    },
  },
  {
    id: 5,
    name: 'Adobe XD',
    category: 'UI/UX DESIGN',
    code: 'Xd',
    row: 'front',
    glow: '#f43f5e',
    badgeStyle: {
      background: '#28041c',
      border: '2px solid #f43f5e',
      color: '#fb7185',
      boxShadow: '0 0 16px rgba(244, 63, 94, 0.75)',
    },
    // Front row right
    layoutStyle: {
      left: 'calc(85% - 68px)',
      top: '142px',
    },
  },
];

// Left Side 3 Premium Service Badges
const premiumServices = [
  {
    no: '01',
    title: 'Branding',
    tag: 'Identity & Strategy',
    icon: Palette,
    accent: '#f59e0b',
  },
  {
    no: '02',
    title: 'UI Design',
    tag: 'Modern Interfaces',
    icon: Monitor,
    accent: '#38bdf8',
  },
  {
    no: '03',
    title: 'Digital Art',
    tag: 'Visual Storytelling',
    icon: Layers,
    accent: '#e879f9',
  },
];

export default function AboutSection() {
  // -1 means all cards are lying flat on the wooden floor (sleeping)
  // 0..4 means that specific card is standing up
  const [standingIdx, setStandingIdx] = useState(0);

  // Pure automatic sequential standing animation:
  // Card stands up -> stays for 2.4s -> sits back down onto the floor -> stays down for 700ms -> next card stands up!
  useEffect(() => {
    let cardIndex = 0;
    let isStanding = true;
    let timerId;

    const tick = () => {
      if (isStanding) {
        // It was standing; now make it sit back down on the floor!
        setStandingIdx(-1);
        isStanding = false;
        timerId = setTimeout(tick, 700); // 700ms to complete sitting down
      } else {
        // It has sat down; advance to the NEXT card and make it stand up!
        cardIndex = (cardIndex + 1) % softwareCards.length;
        setStandingIdx(cardIndex);
        isStanding = true;
        timerId = setTimeout(tick, 2400); // stays standing for 2.4s
      }
    };

    timerId = setTimeout(tick, 2400);
    return () => clearTimeout(timerId);
  }, []);

  return (
    <section className="about-me-hero" id="about">
      {/* Background artwork: Luffy, candles, lantern, dark purple wall and wooden floor */}
      <div
        className="about-bg-layer"
        style={{ backgroundImage: `url("${bgAboutUs}")` }}
      >
        <div className="about-vignette-overlay" />
      </div>

      <div className="about-stage-arena">
        {/* Left Column: UI Text & Premium Feature Cards */}
        <div className="about-left-col">
          {/* Subheading / Kicker */}
          <motion.div
            className="about-kicker-row"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span>GRAPHIC DESIGNER</span>
            <span className="pipe-sep">|</span>
            <span>UI/UX DESIGNER</span>
          </motion.div>

          {/* Big Title with Golden Curved Underline Stroke */}
          <motion.div
            className="about-title-box"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h2 className="about-heading">ABOUT ME</h2>

            {/* Glowing Golden Curved Underline */}
            <div className="about-stroke-wrap">
              <svg
                className="about-brush-stroke"
                viewBox="0 0 220 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="brushYellowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.25" />
                    <stop offset="30%" stopColor="#fbbf24" />
                    <stop offset="70%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#d97706" stopOpacity="0.35" />
                  </linearGradient>
                </defs>
                <path
                  d="M 5,14 Q 70,3 215,8"
                  stroke="url(#brushYellowGrad)"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </motion.div>

          {/* Bio Description with Bhavesh Vagh's Details */}
          <motion.div
            className="about-bio-wrap"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="about-bio">
              Hello, I'm <strong className="designer-name">Bhavesh Vagh</strong> — a passionate Graphic & UI/UX Designer who loves turning ambitious ideas into captivating visual stories.
            </p>
            <p className="about-bio-sub">
              I create meaningful, modern, and user-focused designs that blend artistic creativity with functional business purpose.
            </p>
            <div className="designer-chips">
              <span className="chip-item">✦ Visual Identity</span>
              <span className="chip-item">✦ Motion VFX</span>
              <span className="chip-item">✦ Modern UI/UX</span>
            </div>
          </motion.div>

          {/* 3 Premium Service Badges */}
          <motion.div
            className="premium-services-grid"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {premiumServices.map((s) => (
              <div
                className="premium-skill-card"
                key={s.no}
                style={{ '--accent-color': s.accent }}
              >
                <div
                  className="card-ambient-glow"
                  style={{
                    background: `radial-gradient(circle at top right, ${s.accent}2e 0%, transparent 70%)`,
                  }}
                />
                <div className="skill-card-inner">
                  <div className="skill-card-top">
                    <div className="skill-icon-jewel">
                      <s.icon size={19} strokeWidth={2.1} />
                    </div>
                    <span className="skill-numeral">{s.no}</span>
                  </div>
                  <div className="skill-card-bottom">
                    <div className="skill-title-row">
                      <span className="gold-bullet" />
                      <h4 className="skill-heading">{s.title}</h4>
                    </div>
                    <span className="skill-subtag">{s.tag}</span>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Dedicated Floor Stage: 5 Cards in Exact Image 1 Arrangement */}
        <motion.div
          className="wooden-floor-stage"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Candlelight floor reflection aura */}
          <div className="floor-ambient-glow" />

          {/* 3D Perspective Arena for the 5 Floor Cards */}
          <div className="floor-cards-perspective-arena">
            {softwareCards.map((sw, idx) => {
              const isStanding = standingIdx === idx;
              const isBackRow = sw.row === 'back';
              const baseScale = isBackRow ? 0.90 : 1.0;

              return (
                <motion.div
                  key={sw.id}
                  className={`floor-tarot-card ${isStanding ? 'card-standing' : 'card-sleeping'}`}
                  style={sw.layoutStyle}
                  onClick={() => setStandingIdx(idx)}
                  animate={
                    isStanding
                      ? {
                        y: -46,                   // Smoothly lifts up into standing position
                        rotateX: 0,               // Stands upright facing the user
                        rotateZ: 0,               // Parallel and clean
                        scale: isBackRow ? 1.08 : 1.22,
                        zIndex: 40,
                      }
                      : {
                        y: 0,                     // Sitting flat down on the wooden floor
                        rotateX: 48,              // Consistent 3D floor perspective angle
                        rotateZ: 0,               // Straight edges parallel to each other!
                        scale: baseScale,
                        zIndex: isBackRow ? 6 : 14,
                      }
                  }
                  transition={{
                    duration: 0.75,
                    ease: [0.25, 1, 0.4, 1],
                  }}
                >
                  <div className="floor-card-inner">
                    {/* Glowing golden outer & inner border */}
                    <div className="card-outer-gold" />
                    <div className="card-inner-gold" />

                    {/* Ornate corner filigrees (Exact Image 1 scrollwork) */}
                    <CornerFiligree position="tl" />
                    <CornerFiligree position="tr" />
                    <CornerFiligree position="bl" />
                    <CornerFiligree position="br" />

                    {/* Pirate Ship Helm / Steering Wheel Watermark (behind the badge) */}
                    <div className="card-helm-watermark">
                      <ShipHelmWatermark className="helm-svg" />
                    </div>

                    {/* Center Artwork: Software Symbol Badge & Ambient Glow */}
                    <div className="card-center-symbol">
                      {/* Ambient color halo */}
                      <div
                        className="badge-glow-halo"
                        style={{
                          background: `radial-gradient(circle, ${sw.glow}66 0%, transparent 70%)`,
                        }}
                      />
                      <div className="sw-symbol" style={sw.badgeStyle}>
                        <span className="sw-adobe-text">{sw.code}</span>
                      </div>
                    </div>

                    {/* Card Bottom: Software Name & Specialty */}
                    <div className="card-bottom-info">
                      <h4 className="card-sw-title">{sw.name}</h4>
                      <span className="card-sw-cat">{sw.category}</span>
                    </div>

                    {/* Standing State Highlight Burst */}
                    {isStanding && (
                      <motion.div
                        className="standing-aura-flare"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.4 }}
                      />
                    )}
                  </div>

                  {/* Floor Candlelight Shadow & Golden Reflection */}
                  <div className={`card-wooden-reflection ${isStanding ? 'reflection-lifted' : 'reflection-sleeping'}`} />
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
