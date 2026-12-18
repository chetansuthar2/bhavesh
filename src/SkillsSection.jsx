import React from 'react';
import {
  PenTool,
  BookOpen,
  PlayCircle,
  Layers,
  Package,
  Share2,
  Heart,
} from 'lucide-react';
import projBrandstyleImg from './assets/iamges/proj-brandstyle.jpg';
import projBrochureImg from './assets/iamges/proj-brochure.jpg';
import projInteriorImg from './assets/iamges/proj-interior.jpg';
import projMasoorImg from './assets/iamges/proj-masoor.jpg';
import projTeaImg from './assets/iamges/proj-tea.jpg';
import videoSceneImg from './assets/iamges/image copy.png';
import './skillsSection.css';

const CAPABILITIES = [
  {
    id: 'logo',
    title: 'Logo Design',
    icon: PenTool,
    type: 'photo',
    image: projBrandstyleImg,
    featuredGoldEdge: true,
    fromX: '-120px',
    fromY: '0px',
    delay: '0.16s',
  },
  {
    id: 'brochure',
    title: 'Brochure Design',
    icon: BookOpen,
    type: 'photo',
    image: projBrochureImg,
    fromX: '0px',
    fromY: '-105px',
    delay: '0.24s',
  },
  {
    id: 'video',
    title: 'Video Editing',
    icon: PlayCircle,
    type: 'video-studio',
    fromX: '120px',
    fromY: '0px',
    delay: '0.32s',
  },
  {
    id: 'uiux',
    title: 'UI/UX Design',
    icon: Layers,
    type: 'photo',
    image: projInteriorImg,
    fromX: '-120px',
    fromY: '28px',
    delay: '0.36s',
  },
  {
    id: 'packaging',
    title: 'Packaging Design',
    icon: Package,
    type: 'photo',
    image: projMasoorImg,
    fromX: '0px',
    fromY: '110px',
    delay: '0.44s',
  },
  {
    id: 'social',
    title: 'Social Creatives',
    icon: Share2,
    type: 'social-studio',
    fromX: '120px',
    fromY: '28px',
    delay: '0.52s',
  },
];

function SkillCardVisual({ item }) {
  if (item.type === 'video-studio') {
    return (
      <div className="sp-sk-studio sp-sk-video-studio">
        <div className="sp-sk-desk-surface" />

        {/* Sleek Aluminum Studio Display */}
        <div className="sp-sk-monitor">
          <div className="sp-sk-monitor-bezel">
            <div className="sp-sk-monitor-screen">
              <div className="sp-sk-nle-bar">
                <span /><span /><span />
              </div>
              <div className="sp-sk-nle-top">
                <div className="sp-sk-nle-bins">
                  <i /><i /><i /><i />
                </div>
                <div className="sp-sk-nle-preview">
                  <img src={videoSceneImg} alt="Color graded scene preview" />
                </div>
                <div className="sp-sk-nle-scopes">
                  <span className="sp-scope-wave" />
                  <span className="sp-scope-bars" />
                </div>
              </div>
              <div className="sp-sk-nle-timeline">
                <div className="sp-sk-track sp-trk-1" />
                <div className="sp-sk-track sp-trk-2" />
                <div className="sp-sk-track sp-trk-3" />
                <span className="sp-sk-playhead" />
              </div>
            </div>
          </div>
          <div className="sp-sk-monitor-chin" />
          <div className="sp-sk-monitor-stand" />
        </div>

        {/* Sleek Matte Clapperboard */}
        <div className="sp-sk-clapper">
          <div className="sp-sk-clapper-top" />
          <div className="sp-sk-clapper-body">
            <span />
            <div className="sp-sk-clapper-meta">
              <i /><i />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (item.type === 'social-studio') {
    return (
      <div className="sp-sk-studio sp-sk-social-studio">
        {/* Titanium Smartphone Mockup */}
        <div className="sp-sk-soc-phone">
          <div className="sp-sk-soc-island" />
          <div className="sp-sk-soc-head">
            <span className="sp-sk-soc-avatar" />
            <div className="sp-sk-soc-meta"><i /><i /></div>
          </div>
          <div className="sp-sk-soc-post">
            <img src={projTeaImg} alt="Campaign social post" />
          </div>
          <div className="sp-sk-soc-actions">
            <span className="sp-soc-dot" />
            <span className="sp-soc-dot" />
            <span className="sp-soc-dot" />
          </div>
          <div className="sp-sk-soc-glass" />
        </div>

        {/* Glossy 3D Floating Social App Tiles */}
        <div className="sp-sk-badge-ig" aria-hidden="true">
          <span />
        </div>
        <div className="sp-sk-badge-heart" aria-hidden="true">
          <Heart size={15} fill="#ffffff" color="#ffffff" />
        </div>
        <div className="sp-sk-badge-fb" aria-hidden="true">f</div>
        <div className="sp-sk-badge-in" aria-hidden="true">in</div>
      </div>
    );
  }

  return (
    <img
      src={item.image}
      alt={item.title}
      className="sp-sk-photo"
    />
  );
}

export default function SkillsSection({ stateClass = '', isActive = true }) {
  return (
    <section
      className={`sp-slide sp-slide-skills ${stateClass}`}
      aria-label="Capabilities and Craft"
      aria-hidden={!isActive}
    >
      {/* Flowing Gold & Cream Silk Wave Ribbons */}
      <svg
        className="sp-skills-waves"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="silkGoldLeft" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d89b46" />
            <stop offset="45%" stopColor="#f2d6ab" />
            <stop offset="100%" stopColor="#faf3e8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="silkCreamRight" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0dcc3" />
            <stop offset="60%" stopColor="#f8efe3" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#fcfaf7" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="silkGoldCorner" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f1cf9b" />
            <stop offset="100%" stopColor="#e2aa5b" />
          </linearGradient>
        </defs>

        {/* Top-left flowing gold wave */}
        <path
          d="M0 0 L280 0 C220 120, 120 195, 0 265 Z"
          fill="url(#silkGoldLeft)"
          opacity="0.72"
        />
        <path
          d="M0 195 C88 155, 165 95, 215 0"
          stroke="#d7973c"
          strokeWidth="3.5"
          fill="none"
          opacity="0.7"
        />

        {/* Top-right sweeping warm silk fold */}
        <path
          d="M930 0 L1440 0 L1440 410 C1275 345, 1140 190, 930 0 Z"
          fill="url(#silkCreamRight)"
        />
        <path
          d="M1190 0 C1255 110, 1340 195, 1440 245 L1440 0 Z"
          fill="url(#silkGoldCorner)"
          opacity="0.48"
        />

        {/* Bottom-right soft warm arc */}
        <path
          d="M1040 900 C1195 855, 1335 785, 1440 675 L1440 900 Z"
          fill="#f1dfc9"
          opacity="0.65"
        />
      </svg>

      <div className="sp-skills-stage">
        {/* Centered Header */}
        <header className="sp-skills-header">
          <div className="sp-skills-kicker">
            <span className="sp-skills-kicker-bar" />
            <span>04 / EXPERTISE</span>
          </div>
          <h2 className="sp-skills-title">
            Capabilities &amp; <span>Craft</span>
          </h2>
          <p className="sp-skills-sub">
            DESIGN <b>·</b> CREATE <b>·</b> DELIVER
          </p>
        </header>

        {/* 6 Slanted Parallelogram Skill Cards (3x2 Grid) */}
        <div className="sp-skills-mosaic-grid">
          {CAPABILITIES.map((item) => {
            const Icon = item.icon;
            return (
              <article
                className={`sp-sk-card ${item.featuredGoldEdge ? 'has-gold-edge' : ''}`}
                key={item.id}
                style={{
                  '--sk-x': item.fromX,
                  '--sk-y': item.fromY,
                  '--sk-delay': item.delay,
                }}
              >
                <div className="sp-sk-card-anim">
                  <div className="sp-sk-frame">
                    <div className="sp-sk-media-unskew">
                      <SkillCardVisual item={item} />
                    </div>
                  </div>

                  {/* Floating Slanted White Label Badge */}
                  <div className="sp-sk-pill">
                    <div className="sp-sk-pill-inner">
                      <span className="sp-sk-pill-icon">
                        <Icon size={18} strokeWidth={1.9} />
                      </span>
                      <span className="sp-sk-pill-title">{item.title}</span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
