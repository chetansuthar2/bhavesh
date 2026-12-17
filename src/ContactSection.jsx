import React from 'react';
import {
  ArrowUpRight,
  Mail,
  Gem,
  Zap,
  BadgeCheck,
  ExternalLink,
} from 'lucide-react';
import './contactSection.css';

export default function ContactSection({ onSwitchToAnimated }) {
  return (
    <section className="sp-slide sp-slide-contact" aria-label="Contact">
      {/* Sweeping Navy & Gold Corner Waves */}
      <svg
        className="sp-ct-waves"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ctGoldRibbon" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f5d08a" />
            <stop offset="48%" stopColor="#d9973b" />
            <stop offset="100%" stopColor="#a76920" />
          </linearGradient>
          <linearGradient id="ctNavyCorner" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1b2f48" />
            <stop offset="100%" stopColor="#0f1d2f" />
          </linearGradient>
          <linearGradient id="ctCreamWave" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fcf7f0" />
            <stop offset="100%" stopColor="#f2e5d6" />
          </linearGradient>
        </defs>

        {/* Soft diagonal warm cream layer */}
        <path
          d="M 880 0 L 1440 0 L 1440 900 L 440 900 C 570 620, 740 270, 880 0 Z"
          fill="url(#ctCreamWave)"
          opacity="0.7"
        />

        {/* Top-Right Gold Ribbon + Deep Navy Wave */}
        <path
          d="M 1060 0 C 1020 120, 990 220, 1020 340 L 1440 240 L 1440 0 Z"
          fill="url(#ctGoldRibbon)"
        />
        <path
          d="M 1110 0 C 1065 135, 1065 255, 1170 365 C 1270 465, 1380 420, 1440 360 L 1440 0 Z"
          fill="url(#ctNavyCorner)"
        />

        {/* Bottom-Right Gold Ribbon Edge */}
        <path
          d="M 1290 660 C 1335 585, 1390 540, 1440 515 L 1440 695 Z"
          fill="url(#ctGoldRibbon)"
        />
        <path
          d="M 1315 665 C 1355 605, 1400 568, 1440 548 L 1440 695 Z"
          fill="url(#ctNavyCorner)"
        />

        {/* Bottom-Left Gold Ribbon + Navy Corner */}
        <path
          d="M 0 775 C 95 790, 165 835, 215 900 L 0 900 Z"
          fill="url(#ctGoldRibbon)"
        />
        <path
          d="M 0 808 C 75 820, 132 854, 174 900 L 0 900 Z"
          fill="url(#ctNavyCorner)"
        />
      </svg>

      {/* Studio Desk Foreground (Notebooks, B Mug, Plant & Laptop Edge) */}
      <div className="sp-ct-desk-floor" aria-hidden="true">
        <svg
          className="sp-ct-desk-svg"
          viewBox="0 0 820 210"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="deskTop" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#efe4d7" />
              <stop offset="100%" stopColor="#d8cab9" />
            </linearGradient>
            <linearGradient id="mugNavy" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#21354f" />
              <stop offset="45%" stopColor="#142235" />
              <stop offset="100%" stopColor="#0c1522" />
            </linearGradient>
            <linearGradient id="goldMonogram" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f5cf87" />
              <stop offset="50%" stopColor="#d4933b" />
              <stop offset="100%" stopColor="#a7691e" />
            </linearGradient>
            <linearGradient id="macBody" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e5e7eb" />
              <stop offset="55%" stopColor="#b8bec7" />
              <stop offset="100%" stopColor="#7f8794" />
            </linearGradient>
            <filter id="deskShadow" x="-15%" y="-15%" width="140%" height="140%">
              <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#18120c" floodOpacity="0.22" />
            </filter>
          </defs>

          {/* Desk Surface Horizon */}
          <rect x="0" y="138" width="820" height="72" fill="url(#deskTop)" />
          <line x1="0" y1="138" x2="820" y2="138" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" />

          {/* Stacked Notebooks & Gold Pen */}
          <g filter="url(#deskShadow)">
            <rect x="82" y="142" width="188" height="12" rx="2" fill="#182230" />
            <rect x="86" y="144" width="180" height="4" fill="#f3eee6" opacity="0.85" />
            <rect x="78" y="130" width="194" height="12" rx="2" fill="#2a3544" />
            <rect x="82" y="132" width="186" height="4" fill="#ede4d7" opacity="0.9" />
            <rect x="115" y="125" width="96" height="4.5" rx="2.2" fill="url(#goldMonogram)" />
          </g>

          {/* Matte Navy B Mug */}
          <g filter="url(#deskShadow)">
            <path
              d="M368 106 C386 106, 390 120, 386 135 C383 145, 374 148, 366 146"
              stroke="#142235"
              strokeWidth="6.5"
              strokeLinecap="round"
              fill="none"
            />
            <rect x="296" y="92" width="74" height="70" rx="8" fill="url(#mugNavy)" />
            <ellipse cx="333" cy="94" rx="36" ry="5" fill="#1f3149" />
            <path
              d="M322 112 H338 C345 112 348 117 346 123 C345 127 341 128 338 129 C344 130 347 135 345 142 C343 147 337 149 330 149 H318 L322 112 Z M328 119 L327 126 H335 C338 126 340 124 340 122 C340 120 338 119 335 119 H328 Z M326 133 L325 142 H334 C337 142 339 140 339 137 C339 134 337 133 333 133 H326 Z"
              fill="url(#goldMonogram)"
            />
          </g>

          {/* Potted Green Plant */}
          <g filter="url(#deskShadow)">
            {/* Leaves */}
            <path d="M446 95 C444 65, 434 42, 418 28" stroke="#467322" strokeWidth="2.5" />
            <path d="M452 95 C454 62, 466 36, 482 24" stroke="#467322" strokeWidth="2.5" />
            <ellipse cx="422" cy="54" rx="16" ry="8" transform="rotate(-35 422 54)" fill="#588c2c" />
            <ellipse cx="476" cy="50" rx="17" ry="8" transform="rotate(30 476 50)" fill="#6aa339" />
            <ellipse cx="448" cy="34" rx="14" ry="8" transform="rotate(-8 448 34)" fill="#7ab344" />
            <ellipse cx="430" cy="76" rx="15" ry="7" transform="rotate(-18 430 76)" fill="#3f691d" />
            <ellipse cx="468" cy="74" rx="15" ry="7" transform="rotate(20 468 74)" fill="#538527" />
            {/* Cream Ceramic Pot */}
            <path d="M424 94 L474 94 L468 148 C467 152, 431 152, 430 148 Z" fill="#f3ece2" />
            <ellipse cx="449" cy="94" rx="25" ry="4" fill="#d9cebf" />
          </g>

          {/* Sleek Brushed-Silver Laptop Edge on Right */}
          <g filter="url(#deskShadow)">
            <polygon points="620,162 820,25 820,145 645,172" fill="#1b2028" />
            <polygon points="628,158 820,34 820,138 648,164" fill="#e2e8f0" opacity="0.22" />
            <polygon points="480,152 620,162 820,145 820,174 632,188 478,166" fill="url(#macBody)" />
            <rect x="528" y="164" width="38" height="3.5" rx="1.5" fill="#4b5563" />
          </g>
        </svg>
      </div>

      {/* Main Content Grid */}
      <div className="sp-ct-stage">
        {/* LEFT COLUMN */}
        <div className="sp-ct-left">
          <div className="sp-ct-kicker">
            <span className="sp-ct-kicker-bar" />
            <span>05 / LET&rsquo;S CONNECT</span>
          </div>

          <h2 className="sp-ct-title">
            Let&rsquo;s Turn Ideas
            <br />
            Into{' '}
            <span className="sp-ct-reality">
              Reality.
              <svg
                className="sp-ct-brush"
                viewBox="0 0 230 18"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M 4 13 Q 112 2 224 10"
                  stroke="url(#ctGoldBrush)"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="ctGoldBrush" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#c47f2a" />
                    <stop offset="65%" stopColor="#df9f46" />
                    <stop offset="100%" stopColor="#f0c87c" stopOpacity="0.4" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </h2>

          <p className="sp-ct-bio">
            Have a project, collaboration, or creative idea?
            <br />
            Let&rsquo;s talk and create something extraordinary together.
          </p>

          {/* 3 Value Highlights */}
          <div className="sp-ct-highlights">
            <div className="sp-ct-hl-item">
              <Gem size={17} strokeWidth={1.9} />
              <span>Creative Solutions</span>
            </div>
            <div className="sp-ct-hl-item">
              <Zap size={17} strokeWidth={1.9} />
              <span>Fast Response</span>
            </div>
            <div className="sp-ct-hl-item">
              <BadgeCheck size={17} strokeWidth={1.9} />
              <span>Reliable Support</span>
            </div>
          </div>

          {/* Primary Navy & Gold Pill CTA */}
          <a className="sp-ct-email-pill" href="mailto:hello@bhaveshvag.com">
            <span className="sp-ct-email-left">
              <Mail size={19} strokeWidth={2} />
              <span>hello@bhaveshvag.com</span>
            </span>
            <span className="sp-ct-email-arrow" aria-hidden="true">
              <ArrowUpRight size={19} strokeWidth={2.3} />
            </span>
          </a>
        </div>

        {/* RIGHT COLUMN: FLOATING FROSTED CARD */}
        <div className="sp-ct-card">
          <h3 className="sp-ct-card-title">Connect Elsewhere</h3>
          <p className="sp-ct-card-sub">
            Follow, explore, or get in touch through your preferred platform.
          </p>

          <div className="sp-ct-socials">
            <a
              className="sp-ct-soc-btn"
              href="https://instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              <span className="sp-ct-ig-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18">
                  <defs>
                    <linearGradient id="igGrad" x1="0" y1="1" x2="1" y2="0">
                      <stop offset="0%" stopColor="#f59e0b" />
                      <stop offset="50%" stopColor="#ec4899" />
                      <stop offset="100%" stopColor="#7c3aed" />
                    </linearGradient>
                  </defs>
                  <rect x="2" y="2" width="20" height="20" rx="6" fill="none" stroke="url(#igGrad)" strokeWidth="2.1" />
                  <circle cx="12" cy="12" r="4.2" fill="none" stroke="url(#igGrad)" strokeWidth="2" />
                  <circle cx="17.2" cy="6.8" r="1.3" fill="url(#igGrad)" />
                </svg>
              </span>
              <span>Instagram</span>
            </a>

            <a
              className="sp-ct-soc-btn"
              href="https://dribbble.com/"
              target="_blank"
              rel="noreferrer"
            >
              <span className="sp-ct-dr-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#ea4c89" strokeWidth="2">
                  <circle cx="12" cy="12" r="9.5" />
                  <path d="M8.5 3.4c3.4 4.2 5.4 8.6 6.6 17.2" />
                  <path d="M3 10.7c5.6 0 11.4-.9 16.5-3.4" />
                  <path d="M5.6 18.6c3.7-3.4 8-5.1 15.2-4.6" />
                </svg>
              </span>
              <span>Dribbble</span>
            </a>

            <a className="sp-ct-soc-btn" href="mailto:hello@bhaveshvag.com">
              <span className="sp-ct-mail-icon" aria-hidden="true">
                <Mail size={18} strokeWidth={2} />
              </span>
              <span>Email</span>
            </a>
          </div>

          <div className="sp-ct-card-divider" />

          <button
            type="button"
            className="sp-ct-portfolio-btn"
            onClick={onSwitchToAnimated}
          >
            <span className="sp-ct-port-left">
              <ExternalLink size={17} strokeWidth={2} />
              <span>See Complete Portfolio</span>
            </span>
            <ArrowUpRight size={19} strokeWidth={2.2} className="sp-ct-port-arrow" />
          </button>
        </div>
      </div>
    </section>
  );
}
