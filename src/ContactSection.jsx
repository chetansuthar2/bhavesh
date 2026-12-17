import React from 'react';
import {
  ArrowUpRight,
  Mail,
  Gem,
  Zap,
  BadgeCheck,
  ExternalLink,
} from 'lucide-react';
import contactStudioBg from './assets/iamges/contact-studio-bg.jpg';
import './contactSection.css';

export default function ContactSection({ stateClass = '', isActive = true, onSwitchToAnimated }) {
  return (
    <section
      className={`sp-slide sp-slide-contact ${stateClass}`}
      aria-label="Contact"
      aria-hidden={!isActive}
    >
      {/* Studio Backdrop (Sweeping Navy & Gold Waves + Studio Desk Props) */}
      <div className="sp-ct-backdrop" aria-hidden="true">
        <img src={contactStudioBg} alt="" className="sp-ct-backdrop-img" />
        <div className="sp-ct-backdrop-veil" />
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
