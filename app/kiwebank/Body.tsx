"use client";

import Effects from "@/components/Effects";
import "@/styles/midu-base.css";
import "@/styles/kiwebank.css";

const SCRIPTS = [
  {
    "src": "/Creative-CO/assets/js/midu-interactions.js"
  },
  {
    "src": "/Creative-CO/page/kiwebank/01.js"
  }
];

export default function KiwebankBody() {
  return (
    <>
      <nav className="nav" data-hero>
            <a className="brand" href="/Creative-CO/" data-hero-item>
              <img
                src="/Creative-CO/assets/img/kiwe/LClSDH76ChufJcmBVdog6jee2u0.svg"
                alt=""
                onError={(e) => { (e.currentTarget as HTMLElement).style.display = 'none'; }} />
              midu
            </a>
      
            <div className="nav-menu" data-hero-item>
              <button
                className="nm-head"
                type="button"
                aria-expanded="false"
                aria-haspopup="true"
              >
                <span className="menu">
                  <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
                    <circle cx="5" cy="3.5" r="1.5" />
                    <circle cx="11" cy="3.5" r="1.5" />
                    <circle cx="5" cy="8" r="1.5" />
                    <circle cx="11" cy="8" r="1.5" />
                    <circle cx="5" cy="12.5" r="1.5" />
                    <circle cx="11" cy="12.5" r="1.5" />
                  </svg>
                  <span className="nm-label-menu">Menu</span>
                  <span className="nm-label-midu">Midu</span>
                  <span className="nm-label-close">Close</span>
                </span>
                <span className="slots">4/5 slots htmlFor June</span>
              </button>
      
              <div className="nm-body">
                <a className="mp-row" href="/Creative-CO/">
                  <span>Home</span>
                  <img src="/Creative-CO/assets/img/kiwe/5XQcO9A28cp5z3KfrBn08sPP24.png" alt="" />
                </a>
                <a className="mp-row" href="#">
                  <span>Pricing</span>
                  <img
                    src="/Creative-CO/assets/img/kiwe/b2SEM0rsdYcIPCHhhQMj7iwdtXw.webp"
                    alt="" />
                </a>
                <a className="mp-row" href="/Creative-CO/how-we-work/">
                  <span>How we work</span>
                  <img
                    src="/Creative-CO/assets/img/kiwe/naYzhRwF2Ao8hnIaAuP3QGV861Q.webp"
                    alt="" />
                </a>
                <div className="mp-sep"></div>
                <div className="mp-foot">
                  <div className="mp-social">
                    <p className="mp-soc-label">Social media</p>
                    <a href="#">Behance</a>
                    <a href="#">LinkedIn</a>
                    <a href="#">The X</a>
                  </div>
                  <a className="btn-light mp-cta" href="#contact">
                    <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
                      <path
                        d="M8 0l1.6 4.8L14.4 6 9.6 7.6 8 12.4 6.4 7.6 1.6 6l4.8-1.2z"
                      />
                    </svg>
                    Get in touch
                  </a>
                </div>
              </div>
            </div>
      
            <a className="btn-light nav-cta" href="#contact" data-hero-item>
              <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
                <path d="M8 0l1.6 4.8L14.4 6 9.6 7.6 8 12.4 6.4 7.6 1.6 6l4.8-1.2z" />
              </svg>
              Get in touch
            </a>
          </nav>
          <div className="menu-scrim" aria-hidden="true"></div>
      
          
          <header className="kb-hero" data-hero>
            <canvas className="kb-bg" id="kbBg" aria-hidden="true"></canvas>
            <div className="wrap-wide">
              <div className="kb-herotext">
                <h1 data-hero-item>Kiwe Bank</h1>
                <div className="kb-tags" data-hero-item>
                  <span>Banking, Fintech</span><span className="dot">•</span
                  ><span>2025</span>
                </div>
                <div className="kb-intro" data-hero-item>
                  <p>
                    A next-generation mobile banking application designed htmlFor young,
                    tech-savvy users — fast, friendly, and built around how people
                    actually move money.
                  </p>
                  <p>
                    The platform brings frictionless payments, smart cards, savings
                    tools and a transparent approach to personal finance into one
                    calm, unified experience.
                  </p>
                </div>
              </div>
              <div className="kb-herocard">
                <img
                  src="/Creative-CO/assets/img/kiwe/5XQcO9A28cp5z3KfrBn08sPP24.png"
                  alt="Kiwe Bank app hero — mobile and card mockup" />
              </div>
            </div>
          </header>
      
          
          <section className="case">
            <div className="wrap-wide grid">
              
              <aside className="case-rail" id="rail">
                <div className="tab active" data-tab="overview">
                  <div className="tab-label">Overview</div>
                  <div className="tab-body">
                    <h2>Designing a unified banking experience</h2>
                    <p>
                      A digital-first financial product focused on simplicity and
                      trust. We partnered with the team to design both the mobile app
                      and the marketing website — one unified experience across every
                      touchpoint.
                    </p>
                  </div>
                </div>
                <div className="tab" data-tab="challenge">
                  <div className="tab-label">The Challenge</div>
                  <div className="tab-body">
                    <h2>Turning complexity into clarity</h2>
                    <p>
                      Banking is complex by nature. The goal was to simplify key
                      interactions, make the product intuitive from first use, and
                      build a design system that scales across both app and web.
                    </p>
                  </div>
                </div>
                <div className="tab" data-tab="product">
                  <div className="tab-label">Product Design</div>
                  <div className="tab-body">
                    <h2>A banking app people actually understand</h2>
                    <p>
                      Clear structure, fast navigation, and transparent financial
                      data. An interface that reduces cognitive load and helps users
                      grasp their money at a glance.
                    </p>
                  </div>
                </div>
                <div className="tab" data-tab="web">
                  <div className="tab-label">Marketing Website</div>
                  <div className="tab-body">
                    <h2>Extending the product experience to the web</h2>
                    <p>
                      The website continues the product. We translated the app's
                      visual language into a web experience that explains the product
                      and builds trust before sign-up.
                    </p>
                  </div>
                </div>
              </aside>
      
              
              <div className="case-main">
                <div className="block" id="overview">
                  <h3>Overview</h3>
                  <div className="show brandcard">
                    <div className="kiwe-word">Kiwe</div>
                    <img
                      src="/Creative-CO/assets/img/kiwe/naYzhRwF2Ao8hnIaAuP3QGV861Q.webp"
                      alt="Kiwe marketing website mockup" />
                  </div>
                  <div className="show">
                    <img
                      src="/Creative-CO/assets/img/kiwe/TGcjGwxpmsSc8XXxBCeo53Iiupg.webp"
                      alt="Kiwe Bank mobile app screens" />
                  </div>
                  <div className="show">
                    <img
                      src="/Creative-CO/assets/img/kiwe/b2SEM0rsdYcIPCHhhQMj7iwdtXw.webp"
                      alt="Kiwe Visa physical cards" />
                  </div>
                </div>
      
                <div className="block" id="challenge">
                  <h3>The challenge</h3>
                  <div className="show">
                    <img
                      src="/Creative-CO/assets/img/kiwe/FMQxH8BpGVEwNzEjGGMUMokua1Y.webp"
                      alt="Kiwe Bank app wireframes" />
                  </div>
                </div>
      
                <div className="block" id="product">
                  <h3>Product design</h3>
                  <div className="show">
                    <img
                      src="/Creative-CO/assets/img/kiwe/eUoN0Zxv5KItZIFgM0uM9vKnD0M.webp"
                      alt="Early design explorations" />
                  </div>
                  <div className="show">
                    <img
                      src="/Creative-CO/assets/img/kiwe/ZoULtJyMkBgY1USG6euToS75g8s.webp"
                      alt="Home screen widgets" />
                  </div>
                  <div className="show">
                    <img
                      src="/Creative-CO/assets/img/kiwe/iAW9Ob6hkDIvDkxavyLqO39byQ.webp"
                      alt="Figma design system" />
                  </div>
                </div>
      
                <div className="block" id="web">
                  <h3>Marketing website</h3>
                  <div className="show">
                    <img
                      src="/Creative-CO/assets/img/kiwe/4Wh4HJDCZM6l3VJQacFhwygdo.webp"
                      alt="Person viewing Kiwe Bank website" />
                  </div>
                  <div className="show">
                    <img
                      src="/Creative-CO/assets/img/kiwe/7kMkl7kqqlr3TvtLLj1pEKZI.webp"
                      alt="Card showcase page" />
                  </div>
                  <div className="show">
                    <img
                      src="/Creative-CO/assets/img/kiwe/iXMpiG3TLamGkkR3jLCgQJbsdxo.webp"
                      alt="Website features section" />
                  </div>
                </div>
              </div>
            </div>
          </section>
      
          
          <footer className="site-footer" id="contact">
            <div className="wrap-wide">
              <div className="f-top">
                <div className="f-lead">
                  <div className="f-time" id="footerClock" data-clock>
                    <svg className="f-clock-ic" viewBox="0 0 16 16" aria-hidden="true">
                      <circle cx="8" cy="8" r="6.6" />
                      <path d="M8 4.2V8l2.6 1.6" />
                    </svg>
                    <span data-clock-text>London, UK</span>
                  </div>
                  <h2 data-reveal>
                    Design htmlFor those who want to become a better version of
                    themselves.
                  </h2>
                  <a className="btn-light" href="mailto:hello@creativeand.co">
                    <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
                      <path
                        d="M8 0l1.6 4.8L14.4 6 9.6 7.6 8 12.4 6.4 7.6 1.6 6l4.8-1.2z"
                      />
                    </svg>
                    Get in touch
                  </a>
                </div>
                <div className="f-cols">
                  <div className="f-col">
                    <h4>Explore</h4>
                    <a href="/Creative-CO/">Home</a>
                    <a href="#">Pricing</a>
                    <a href="/Creative-CO/how-we-work/">How we work</a>
                  </div>
                  <div className="f-col">
                    <h4>Socials</h4>
                    <a href="#">Behance</a>
                    <a href="#">LinkedIn</a>
                    <a href="#">The X</a>
                  </div>
                </div>
              </div>
              <div className="f-bottom">
                <span className="f-copy">2026 Midu Studio,<br />All rights reserved</span>
                <span className="f-legal"
                  ><a href="#">Terms</a><a href="#">Privacy Policy</a></span
                >
              </div>
            </div>
            <div className="footer-wordmark" aria-hidden="true">MIDU</div>
          </footer>
      <Effects scripts={SCRIPTS} />
    </>
  );
}
