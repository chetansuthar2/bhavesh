import React, { useState, useRef, useCallback, useEffect } from 'react';
import projBrandstyleImg from './assets/iamges/proj-brandstyle.jpg';
import projInteriorImg from './assets/iamges/proj-interior.jpg';
import projMasoorImg from './assets/iamges/proj-masoor.jpg';
import projTeaImg from './assets/iamges/proj-tea.jpg';
import projBoothImg from './assets/iamges/proj-booth.jpg';
import projMobileAppImg from './assets/iamges/proj-mobile-app.jpg';
import projBrochureImg from './assets/iamges/proj-brochure.jpg';
import projDashboardImg from './assets/iamges/proj-dashboard.jpg';
import './selectedProjects.css';

const MOSAIC_PROJECTS = [
  {
    id: 'branding',
    title: 'Brand Identity & Logo Design',
    subtitle: 'Brandstyle Stationery Suite',
    image: projBrandstyleImg,
    aspectW: 4,
    aspectH: 3,
    layout: { x: 0, y: 27, w: 23.8, h: 35.5 },
  },
  {
    id: 'website',
    title: 'Website UI/UX Design',
    subtitle: 'Modern Interior Studio',
    image: projInteriorImg,
    aspectW: 4,
    aspectH: 3,
    layout: { x: 24.7, y: 17, w: 24.2, h: 34.5 },
  },
  {
    id: 'mobile',
    title: 'Mobile App Design',
    subtitle: 'Vrat Smaran App UI',
    image: projMobileAppImg,
    aspectW: 4,
    aspectH: 3,
    layout: { x: 24.7, y: 52.9, w: 23.2, h: 44.5 },
  },
  {
    id: 'packaging',
    title: 'Packaging Design',
    subtitle: 'Organic Masoor Dal Pouch',
    image: projMasoorImg,
    aspectW: 4,
    aspectH: 3,
    layout: { x: 49.8, y: 7, w: 20.8, h: 42.5 },
  },
  {
    id: 'social',
    title: 'Social Media Creatives',
    subtitle: 'Premium Tea Blend Campaign',
    image: projTeaImg,
    aspectW: 4,
    aspectH: 3,
    layout: { x: 71.5, y: 0, w: 22.2, h: 32.5 },
  },
  {
    id: 'exhibition',
    title: 'Exhibition & Marketing Design',
    subtitle: '3D Pavilion Booth Design',
    image: projBoothImg,
    aspectW: 16,
    aspectH: 9,
    layout: { x: 71.5, y: 33.9, w: 28.5, h: 30 },
  },
  {
    id: 'brochure',
    title: 'Brochure & Print Design',
    subtitle: 'The Ridgeway Villa Spread',
    image: projBrochureImg,
    aspectW: 4,
    aspectH: 3,
    layout: { x: 48.8, y: 50.9, w: 21.8, h: 40.5 },
  },
  {
    id: 'dashboard',
    title: 'Dashboard UI Design',
    subtitle: 'Analytics SaaS Platform',
    image: projDashboardImg,
    aspectW: 4,
    aspectH: 3,
    layout: { x: 71.5, y: 65.3, w: 24.5, h: 32.1 },
  },
];

export default function SelectedProjectsSection({ stateClass = '', isActive = true }) {
  const [hoveredId, setHoveredId] = useState(null);
  const [displayProject, setDisplayProject] = useState(MOSAIC_PROJECTS[0]);
  const [prevProject, setPrevProject] = useState(null);
  const [transitionKey, setTransitionKey] = useState(0);
  const leaveTimerRef = useRef(null);

  useEffect(() => {
    if (!isActive) {
      setHoveredId(null);
    }
  }, [isActive]);

  useEffect(() => {
    return () => {
      if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    };
  }, []);

  const activateProject = useCallback(
    (project) => {
      if (leaveTimerRef.current) {
        clearTimeout(leaveTimerRef.current);
        leaveTimerRef.current = null;
      }
      setHoveredId(project.id);
      if (displayProject.id !== project.id) {
        setPrevProject(displayProject);
        setDisplayProject(project);
        setTransitionKey((k) => k + 1);
      }
    },
    [displayProject]
  );

  const handleBoardLeave = useCallback(() => {
    if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    leaveTimerRef.current = setTimeout(() => {
      setHoveredId(null);
    }, 65);
  }, []);

  const handleBoardEnter = useCallback(() => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  }, []);

  const handleTileClick = useCallback(
    (project) => {
      // Enables tap-to-preview toggle on touch / mobile devices
      if (hoveredId === project.id) {
        setHoveredId(null);
      } else {
        activateProject(project);
      }
    },
    [hoveredId, activateProject]
  );

  const isExpanded = hoveredId !== null;

  return (
    <section
      className={`sp-slide sp-slide-work ${stateClass}`}
      aria-label="Selected Projects"
      aria-hidden={!isActive}
    >
      <div className="sp-work-stage">
        {/* Left Editorial Column: Top Heading + Interactive Index + Bottom Title */}
        <aside className="sp-work-left-col">
          <header className="sp-work-head">
            <div className="sp-work-kicker">
              <span className="sp-work-kicker-bar" />
              <span>03 / PORTFOLIO</span>
            </div>
            <h2 className="sp-work-title">
              Selected <span>Projects</span>
            </h2>
            <p className="sp-work-sub">A CURATED COLLECTION OF OUR WORK</p>
          </header>

          {/* Interactive Synced Project Index */}
          <nav
            className="sp-work-index"
            aria-label="Project categories"
            onMouseEnter={handleBoardEnter}
            onMouseLeave={handleBoardLeave}
          >
            {MOSAIC_PROJECTS.map((project, idx) => {
              const isItemActive = hoveredId === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  className={`sp-work-idx-item ${isItemActive ? 'is-active' : ''}`}
                  style={{ '--idx-i': idx }}
                  onMouseEnter={() => activateProject(project)}
                  onClick={() => handleTileClick(project)}
                >
                  <span className="sp-work-idx-num">0{idx + 1}</span>
                  <span className="sp-work-idx-name">{project.title}</span>
                </button>
              );
            })}
          </nav>

          {/* Bottom-Left Stacked Label */}
          <div className="sp-work-side-label">
            <div className="sp-work-side-stack">
              <span>GRAPHIC</span>
              <span className="sp-work-side-copper">DESIGN</span>
              <span>PROJECTS</span>
            </div>
            <span className="sp-work-side-bar" />
          </div>
        </aside>

        {/* Asymmetric Mosaic Gallery */}
        <div
          className={`sp-mosaic-board ${isExpanded ? 'is-expanded' : ''}`}
          onMouseEnter={handleBoardEnter}
          onMouseLeave={handleBoardLeave}
        >
          {/* Editorial Vector Drafting Lines, Bezier Handles & Pen-Tool Illustration */}
          <svg
            className="sp-mosaic-lines"
            viewBox="0 0 1000 600"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="draftLineGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#c99a6b" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#8a6540" stopOpacity="0.45" />
              </linearGradient>
            </defs>

            {/* Top-left subtle architectural frame line above Brandstyle */}
            <polyline
              points="0,154 64,102 238,102"
              stroke="url(#draftLineGrad)"
              strokeWidth="1.2"
              fill="none"
            />
            <circle cx="64" cy="102" r="2.8" fill="#fbf8f4" stroke="#b88452" strokeWidth="1.3" />

            {/* Smooth Illustrator Bezier Curve + Anchor Handles leading to Pen Nib */}
            <path
              d="M 285 96 C 335 30, 425 22, 496 38"
              stroke="url(#draftLineGrad)"
              strokeWidth="1.3"
              strokeDasharray="4 4"
              fill="none"
            />
            {/* Bezier Handle Tangent Line */}
            <line x1="322" y1="54" x2="432" y2="18" stroke="#c59565" strokeWidth="1" opacity="0.7" />
            <circle cx="322" cy="54" r="2.8" fill="#ffffff" stroke="#b88452" strokeWidth="1.3" />
            <circle cx="432" cy="18" r="2.8" fill="#ffffff" stroke="#b88452" strokeWidth="1.3" />
            <rect x="373" y="33" width="6" height="6" fill="#182838" stroke="#ffffff" strokeWidth="1" />

            {/* Bottom-center clean stepped guide between Mobile App & Brochure */}
            <polyline
              points="482,568 538,546 706,546"
              stroke="url(#draftLineGrad)"
              strokeWidth="1.2"
              fill="none"
            />
            <circle cx="538" cy="546" r="2.8" fill="#fbf8f4" stroke="#b88452" strokeWidth="1.3" />

            {/* Clean L-corner registration frame on bottom-right */}
            <polyline
              points="962,592 996,592 996,546"
              stroke="#b88452"
              strokeWidth="1.4"
              fill="none"
              opacity="0.7"
            />
          </svg>

          {/* Creative Pen-Tool Nib Illustration */}
          <div className="sp-mosaic-pen-nib" aria-hidden="true">
            <svg viewBox="0 0 56 56" width="42" height="42" fill="none">
              <g transform="rotate(42 28 28)">
                <path
                  d="M28 5 L39 25 L34 39 L22 39 L17 25 Z"
                  stroke="#9c7248"
                  strokeWidth="1.45"
                  fill="#ffffff"
                />
                <line x1="28" y1="5" x2="28" y2="23" stroke="#9c7248" strokeWidth="1.3" />
                <circle cx="28" cy="24.5" r="2.3" fill="#b88452" />
                <rect
                  x="21"
                  y="39"
                  width="14"
                  height="5.5"
                  rx="1.2"
                  stroke="#182838"
                  strokeWidth="1.3"
                  fill="#182838"
                />
              </g>
            </svg>
          </div>

          {/* Refined Minimal Geometric Accents (Hairline Frames + Soft Tinted Blocks + Dot Grid) */}
          <div className="sp-mosaic-dotgrid sp-dotgrid-tr" aria-hidden="true" />
          <div className="sp-mosaic-dotgrid sp-dotgrid-bl" aria-hidden="true" />

          <div className="sp-mosaic-accent sp-acc-1" aria-hidden="true">
            <span />
          </div>
          <div className="sp-mosaic-accent sp-acc-2" aria-hidden="true">
            <span />
          </div>
          <div className="sp-mosaic-accent sp-acc-3" aria-hidden="true">
            <span />
          </div>
          <div className="sp-mosaic-accent sp-acc-4" aria-hidden="true">
            <span />
          </div>

          {/* 8 Asymmetric Mosaic Tiles (stay hover-active to switch smoothly) */}
          {MOSAIC_PROJECTS.map((project, idx) => {
            const { x, y, w, h } = project.layout;
            const isTileHovered = hoveredId === project.id;

            return (
              <figure
                key={project.id}
                className={`sp-mosaic-tile ${isTileHovered ? 'is-hovered' : ''}`}
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  width: `${w}%`,
                  height: `${h}%`,
                  '--tile-i': idx,
                }}
                onMouseEnter={() => activateProject(project)}
                onClick={() => handleTileClick(project)}
              >
                <div className="sp-mosaic-tile-card">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="sp-mosaic-base-img"
                  />
                </div>
              </figure>
            );
          })}

          {/* Seamless, Gap-Free, Uncut Full-Frame Showcase on Hover */}
          <div className="sp-mosaic-unified" aria-hidden={!isExpanded}>
            <div
              className="sp-mosaic-unified-frame"
              style={{
                '--proj-ar-w': displayProject.aspectW,
                '--proj-ar-h': displayProject.aspectH,
              }}
            >
              {prevProject && (
                <img
                  src={prevProject.image}
                  alt=""
                  className="sp-mosaic-unified-img sp-mosaic-unified-prev"
                />
              )}
              <img
                key={`${displayProject.id}-${transitionKey}`}
                src={displayProject.image}
                alt={displayProject.title}
                className="sp-mosaic-unified-img sp-mosaic-unified-curr"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
