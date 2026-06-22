import type { CSSProperties } from "react";
import Effects from "@/components/Effects";
import "@/styles/home.css";

const SCRIPTS = [
  {
    "src": "/Creative-CO/page/home/01.js"
  },
  {
    "src": "/Creative-CO/page/home/02.js"
  },
  {
    "src": "/Creative-CO/page/home/03.js",
    "module": true
  },
  {
    "src": "/Creative-CO/page/home/04.js",
    "module": true
  },
  {
    "src": "/Creative-CO/page/home/05.js"
  },
  {
    "src": "/Creative-CO/page/home/06.js"
  }
];

export default function HomePage() {
  return (
    <>
      <div id="cc-field" aria-hidden="true"></div>
      
          
          <div id="cc-page">
          <section className="stage" id="stage">
            
            <nav className="nav">
              <img className="logo" src="/Creative-CO/assets/img/logo.jpg" alt="Creative & Co" />
              <button
                className="nav-toggle"
                id="navToggle"
                type="button"
                aria-expanded="false"
                aria-controls="ccMenu"
                aria-label="Open menu"
              >
                <span className="nt-glow" aria-hidden="true"></span>
                <span className="nt-embers" aria-hidden="true"><i></i><i></i><i></i></span>
                <span className="nt-icon" aria-hidden="true">
                  <span className="nt-bar"></span>
                  <span className="nt-bar"></span>
                  <span className="nt-bar"></span>
                </span>
                <span className="nt-label" aria-hidden="true">
                  <span className="nt-word-menu">Menu</span>
                  <span className="nt-word-close">Close</span>
                </span>
              </button>
              <span className="huly-wrap">
                <span className="huly-orange"></span>
                <span className="huly-haze"></span>
                <a className="huly-btn" href="#">
                  <span className="huly-btn__light"></span>
                  <span className="huly-btn__label">See in Action</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 17 9"
                    aria-hidden="true"
                  >
                    <path
                      fill="currentColor"
                      fillRule="evenodd"
                      d="m12.495 0 4.495 4.495-4.495 4.495-.99-.99 2.805-2.805H0v-1.4h14.31L11.505.99z"
                      clipRule="evenodd"
                    ></path>
                  </svg>
                </a>
              </span>
            </nav>
      
            
            <div className="hero">
              <h1>
                <span className="digital">Digital</span>
                <span className="studio">creative studio<span className="dot">.</span></span>
              </h1>
              <p className="lede">
                Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi.
                Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla.
              </p>
      
              <div className="stats-wrap">
                <div className="stats-label">Past Year Stats</div>
                <div className="stats-rule"></div>
                <div className="stats">
                  <div className="stat">
                    <div className="num">12,000+</div>
                    <div className="cap">Leads Generated</div>
                  </div>
                  <div className="stat">
                    <div className="num">320%</div>
                    <div className="cap">Revenue Growth</div>
                  </div>
                  <div className="stat">
                    <div className="num">4.5X</div>
                    <div className="cap">ROAS</div>
                  </div>
                </div>
              </div>
            </div>
      
            
            <div className="video-card">
              <img src="/Creative-CO/assets/img/thumb.jpg" alt="Branding video" />
              <div className="play"></div>
            </div>
          </section>
      
          
          
          <section className="void-section" id="void" aria-label="Creative & Co manifesto">
            <div className="void-sticky" id="voidSticky">
              <div className="void-bg"></div>
              
              <div className="void-vignette"></div>
              <div className="void-text">
                <p className="void-line" data-win="0.46,0.60">
                  <strong>We don&rsquo;t just execute.</strong> We build systems that
                  grow your business.
                </p>
                <p className="void-line" data-win="0.60,0.74">
                  No campaigns without purpose. No decisions without data. No metrics
                  without impact.
                </p>
                <p className="void-line" data-win="0.74,0.88">
                  <span className="hl">Only scalable, measurable growth.</span>
                </p>
                <p className="void-line void-payoff" data-win="0.88,1.00">
                  To Creativity and Beyond.
                </p>
              </div>
            </div>
          </section>
      
          
          <footer className="footer" id="footer">
            <div className="footer-container">
              <div className="footer-top">
                
                <div className="footer-left">
                  <div className="slogan" data-reveal>
                    <p>Let&rsquo;s</p>
                    <p>create</p>
                    <p className="slogan-words">
                      <span className="on">something</span>
                      <span>impact</span>
                      <span>stories</span>
                      <span>brands</span>
                    </p>
                    <p>together</p>
                  </div>
                  <div className="footer-contact" data-reveal style={{ transitionDelay: '0.15s' }}>
                    <p className="contact-label">Contact us</p>
                    <a className="roll contact-link" href="mailto:hello@creativeand.co">
                      <span className="roll-inner">
                        <span className="roll-text">hello@creativeand.co</span>
                        <span className="roll-clone" aria-hidden="true">hello@creativeand.co</span>
                      </span>
                    </a>
                  </div>
                </div>
      
                
                <div className="branches">
                  <div className="branch" data-tz="Africa/Cairo" data-reveal style={{ transitionDelay: '0.1s' }}>
                    <div className="clock" aria-hidden="true">
                      <div className="hand hand-hour"></div>
                      <div className="hand hand-minute"></div>
                    </div>
                    <div className="branch-info">
                      <p className="branch-country">Egypt</p>
                      <div className="branch-address">
                        <p>Fifth Settlement, New Cairo<br />Cairo</p>
                      </div>
                      <p className="branch-phone">+20 100 000 0000</p>
                    </div>
                  </div>
                  <div className="branch" data-tz="Asia/Dubai" data-reveal style={{ transitionDelay: '0.22s' }}>
                    <div className="clock" aria-hidden="true">
                      <div className="hand hand-hour"></div>
                      <div className="hand hand-minute"></div>
                    </div>
                    <div className="branch-info">
                      <p className="branch-country">UAE</p>
                      <div className="branch-address">
                        <p>Business Bay,<br />Dubai</p>
                      </div>
                      <p className="branch-phone">+971 50 000 0000</p>
                    </div>
                  </div>
                  <div className="branch" data-tz="Europe/London" data-reveal style={{ transitionDelay: '0.34s' }}>
                    <div className="clock" aria-hidden="true">
                      <div className="hand hand-hour"></div>
                      <div className="hand hand-minute"></div>
                    </div>
                    <div className="branch-info">
                      <p className="branch-country">UK</p>
                      <div className="branch-address">
                        <p>Shoreditch,<br />London</p>
                      </div>
                      <p className="branch-phone">+44 20 0000 0000</p>
                    </div>
                  </div>
                </div>
              </div>
      
              <div className="footer-bottom">
                <div className="socials" data-reveal>
                  <p className="socials-title">Follow us</p>
                  <ul className="socials-list">
                    <li>
                      <a className="roll" target="_blank" rel="noopener" href="https://www.facebook.com/">
                        <span className="roll-inner">
                          <span className="roll-text">Facebook</span>
                          <span className="roll-clone" aria-hidden="true">Facebook</span>
                        </span>
                      </a>
                    </li>
                    <li>
                      <a className="roll" target="_blank" rel="noopener" href="https://www.linkedin.com/">
                        <span className="roll-inner">
                          <span className="roll-text">LinkedIn</span>
                          <span className="roll-clone" aria-hidden="true">LinkedIn</span>
                        </span>
                      </a>
                    </li>
                    <li>
                      <a className="roll" target="_blank" rel="noopener" href="https://www.instagram.com/">
                        <span className="roll-inner">
                          <span className="roll-text">Instagram</span>
                          <span className="roll-clone" aria-hidden="true">Instagram</span>
                        </span>
                      </a>
                    </li>
                  </ul>
                </div>
                <p className="copyright" data-reveal style={{ transitionDelay: '0.15s' }}>
                  &copy; 2026 All rights reserved. Creative &amp; Co.
                </p>
              </div>
            </div>
          </footer>
          </div>
          
      
          
          <div className="cc-menu-veil" aria-hidden="true"></div>
          <div
            className="cc-menu"
            id="ccMenu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="cc-menu-bg" aria-hidden="true">
              <span className="cc-menu-grid"></span>
              <span className="cc-menu-embers"><i></i><i></i><i></i><i></i><i></i><i></i></span>
            </div>
            <div className="cc-menu-head">
              <img className="logo" src="/Creative-CO/assets/img/logo.jpg" alt="Creative & Co" />
              <button className="nav-toggle" id="ccMenuClose" type="button" aria-label="Close menu">
                <span className="nt-glow" aria-hidden="true"></span>
                <span className="nt-embers" aria-hidden="true"><i></i><i></i><i></i></span>
                <span className="nt-icon" aria-hidden="true">
                  <span className="nt-bar"></span>
                  <span className="nt-bar"></span>
                  <span className="nt-bar"></span>
                </span>
                <span className="nt-label" aria-hidden="true">
                  <span className="nt-word-menu">Menu</span>
                  <span className="nt-word-close">Close</span>
                </span>
              </button>
            </div>
            <div className="cc-menu-body">
              <nav className="cc-menu-nav" aria-label="Site sections">
                <ul className="cc-menu-list">
                  <li className="cc-menu-item" style={{ '--i': '0', '--o': '2' } as CSSProperties}>
                    <a className="cc-menu-link" href="#stage">
                      <span className="cc-menu-index" aria-hidden="true">01.</span>
                      <span className="cc-menu-word">
                        <span className="cc-menu-word-base">Home</span>
                        <span className="cc-menu-word-fill" aria-hidden="true">Home</span>
                      </span>
                    </a>
                  </li>
                  <li className="cc-menu-item" style={{ '--i': '1', '--o': '1' } as CSSProperties}>
                    <a className="cc-menu-link" href="#void">
                      <span className="cc-menu-index" aria-hidden="true">02.</span>
                      <span className="cc-menu-word">
                        <span className="cc-menu-word-base">Manifesto</span>
                        <span className="cc-menu-word-fill" aria-hidden="true">Manifesto</span>
                      </span>
                    </a>
                  </li>
                  <li className="cc-menu-item" style={{ '--i': '2', '--o': '0' } as CSSProperties}>
                    <a className="cc-menu-link" href="#footer">
                      <span className="cc-menu-index" aria-hidden="true">03.</span>
                      <span className="cc-menu-word">
                        <span className="cc-menu-word-base">Contact</span>
                        <span className="cc-menu-word-fill" aria-hidden="true">Contact</span>
                      </span>
                    </a>
                  </li>
                </ul>
              </nav>
              <div className="cc-menu-aside">
                <p className="cc-menu-tag">To Creativity and Beyond.</p>
                <div>
                  <p className="cc-menu-label">Contact us</p>
                  <a className="roll cc-menu-mail" href="mailto:hello@creativeand.co">
                    <span className="roll-inner">
                      <span className="roll-text">hello@creativeand.co</span>
                      <span className="roll-clone" aria-hidden="true">hello@creativeand.co</span>
                    </span>
                  </a>
                </div>
                <div>
                  <p className="cc-menu-label">Follow us</p>
                  <ul className="cc-menu-socials">
                    <li>
                      <a className="roll" target="_blank" rel="noopener" href="https://www.facebook.com/">
                        <span className="roll-inner">
                          <span className="roll-text">Facebook</span>
                          <span className="roll-clone" aria-hidden="true">Facebook</span>
                        </span>
                      </a>
                    </li>
                    <li>
                      <a className="roll" target="_blank" rel="noopener" href="https://www.linkedin.com/">
                        <span className="roll-inner">
                          <span className="roll-text">LinkedIn</span>
                          <span className="roll-clone" aria-hidden="true">LinkedIn</span>
                        </span>
                      </a>
                    </li>
                    <li>
                      <a className="roll" target="_blank" rel="noopener" href="https://www.instagram.com/">
                        <span className="roll-inner">
                          <span className="roll-text">Instagram</span>
                          <span className="roll-clone" aria-hidden="true">Instagram</span>
                        </span>
                      </a>
                    </li>
                  </ul>
                </div>
                <p className="cc-menu-loc">Cairo &middot; Dubai &middot; London</p>
              </div>
            </div>
          </div>
      <Effects scripts={SCRIPTS} />
    </>
  );
}
