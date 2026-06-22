"use client";

import Effects from "@/components/Effects";
import "@/styles/midu-base.css";
import "@/styles/how-we-work.css";

const SCRIPTS = [
  {
    "src": "/Creative-CO/assets/js/midu-interactions.js"
  }
];

export default function HowWeWorkBody() {
  return (
    <>
      <nav className="nav" data-hero>
            <a className="brand" href="/Creative-CO/" data-hero-item>
              <img
                src="/Creative-CO/assets/img/hww/LClSDH76ChufJcmBVdog6jee2u0.svg"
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
                  <img src="/Creative-CO/assets/img/hww/HVEzUHO0RDXpLFrojZj9gAReEc.png" alt="" />
                </a>
                <a className="mp-row" href="#">
                  <span>Pricing</span>
                  <img src="/Creative-CO/assets/img/hww/Nva10bvDxcxcb3Un6WUxfrgbpWs.png" alt="" />
                </a>
                <a className="mp-row" href="/Creative-CO/how-we-work/">
                  <span>How we work</span>
                  <img src="/Creative-CO/assets/img/hww/mg8XTPCJgObyTwFR3XSzVzgjc.png" alt="" />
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
      
          
          <header className="hww-hero" data-hero>
            <div className="hero-inner">
              <h1 data-hero-item>Midu Studio Design Process Overview</h1>
              <div className="hero-row">
                <div className="hero-icons" data-hero-item data-marquee>
                  <div className="pm-track">
                    <figure className="pm-item" data-name="Blueprint">
                      <img
                        src="/Creative-CO/assets/img/hww/MYY7iJFVXPXPlETSbYByado4MA.png"
                        alt="Blueprint" />
                    </figure>
                    <figure className="pm-item" data-name="Spark">
                      <img
                        src="/Creative-CO/assets/img/hww/bPkYNwwF9T5QP2TY6ptX5ubcOQ.png"
                        alt="Spark" />
                    </figure>
                    <figure className="pm-item" data-name="Build">
                      <img
                        src="/Creative-CO/assets/img/hww/swcAe1hpWzC67O0Eeyt94Zh2I.png"
                        alt="Build" />
                    </figure>
                    <figure className="pm-item" data-name="Blueprint">
                      <img
                        src="/Creative-CO/assets/img/hww/MYY7iJFVXPXPlETSbYByado4MA.png"
                        alt="Blueprint" />
                    </figure>
                    <figure className="pm-item" data-name="Spark">
                      <img
                        src="/Creative-CO/assets/img/hww/bPkYNwwF9T5QP2TY6ptX5ubcOQ.png"
                        alt="Spark" />
                    </figure>
                    <figure className="pm-item" data-name="Build">
                      <img
                        src="/Creative-CO/assets/img/hww/swcAe1hpWzC67O0Eeyt94Zh2I.png"
                        alt="Build" />
                    </figure>
                  </div>
                  <span className="pm-label">• <b>Blueprint</b></span>
                </div>
                <p className="hero-lede" data-hero-item>
                  From research to launch in three phases:
                  <b>Blueprint, Spark, and Build.</b> See how the studio turns ideas
                  into polished digital products with a research-first approach.
                </p>
              </div>
            </div>
          </header>
      
          
          <section className="process">
            <div className="wrap">
              <div className="process-panel" data-reveal="50">
                <div className="process-head">
                  <h2>
                    Three phases. One team. <br />
                    <span className="dim">No handoff gaps.</span>
                  </h2>
                </div>
      
                <div
                  className="map"
                  data-graph
                  data-conns='[["brief","research"],["studio","research"],["research","moodboard"],["research","concepts"],["moodboard","wireframes"],["concepts","wireframes"],["wireframes","designsystem"],["wireframes","final"]]'
                  data-conns-mobile='[["brief","research"],["brief","moodboard"],["research","wireframes"],["moodboard","wireframes"],["wireframes","final"],["studio","final"]]'
                >
                  <svg
                    className="wires"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  ></svg>
                  <svg
                    className="wires-top"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  ></svg>
      
                  <div className="gnode" data-node="brief" style={{ left: '14%', top: '13%' }}>
                    <img
                      className="gnode-img"
                      src="/Creative-CO/assets/img/hww/Ont6knj8pPD2qpkahtGRBLLidEU.png"
                      width="150"
                      alt="Design brief" />
                    <div className="gnode-cap">Design Brief</div>
                    <img
                      className="gnode-badge"
                      src="/Creative-CO/assets/img/hww/jatqKLYc66zpnjPJ6yFLbLQAzZ8.png"
                      alt="" />
                  </div>
      
                  <div className="gnode" data-node="studio" style={{ left: '14%', top: '90%' }}>
                    <div className="gnode-studio">
                      <img
                        src="/Creative-CO/assets/img/hww/HwtHwcHTsWUUbrz9KdjxmWjRe7o.png"
                        alt="" />
                    </div>
                    <div className="gnode-cap">Midu Studio</div>
                  </div>
      
                  <div className="gnode" data-node="research" style={{ left: '28%', top: '60%' }}>
                    <div className="gnode-research">
                      <div className="r-ttl">User interview<br />&amp; insights</div>
                      <div className="r-big">38%</div>
                      <div className="r-sub">Navigation issues</div>
                    </div>
                    <div className="gnode-cap">Research</div>
                    <img
                      className="gnode-badge"
                      src="/Creative-CO/assets/img/hww/jatqKLYc66zpnjPJ6yFLbLQAzZ8.png"
                      alt="" />
                  </div>
      
                  <div
                    className="gnode"
                    data-node="moodboard"
                    style={{ left: '45%', top: '33%' }}
                  >
                    <img
                      className="gnode-img"
                      src="/Creative-CO/assets/img/hww/WjyG7FtEiL4xYBOMRI0uevfLjM.png"
                      width="118"
                      alt="Moodboard" />
                    <div className="gnode-cap">Moodboard</div>
                    <img
                      className="gnode-badge"
                      src="/Creative-CO/assets/img/hww/jatqKLYc66zpnjPJ6yFLbLQAzZ8.png"
                      alt="" />
                  </div>
      
                  <div className="gnode" data-node="concepts" style={{ left: '52%', top: '71%' }}>
                    <img
                      className="gnode-img"
                      src="/Creative-CO/assets/img/hww/a0DKYY1wjicWlfZZvoyrl5VPrQ.png"
                      width="131"
                      alt="Design concepts" />
                    <div className="gnode-cap">Design Concepts</div>
                    <img
                      className="gnode-badge"
                      src="/Creative-CO/assets/img/hww/jatqKLYc66zpnjPJ6yFLbLQAzZ8.png"
                      alt="" />
                  </div>
      
                  <div
                    className="gnode"
                    data-node="wireframes"
                    style={{ left: '69%', top: '43%' }}
                  >
                    <img
                      className="gnode-img"
                      src="/Creative-CO/assets/img/hww/lBvquL9fBaIYpTtdaLkTAtXju4.png"
                      width="112"
                      alt="Wireframes" />
                    <div className="gnode-cap">Wireframes</div>
                    <img
                      className="gnode-badge"
                      src="/Creative-CO/assets/img/hww/jatqKLYc66zpnjPJ6yFLbLQAzZ8.png"
                      alt="" />
                  </div>
      
                  <div
                    className="gnode"
                    data-node="designsystem"
                    style={{ left: '84%', top: '16%' }}
                  >
                    <img
                      className="gnode-img"
                      src="/Creative-CO/assets/img/hww/wYj4zGkdz1Hn4YWaZxyXJvj1HP4.png"
                      width="120"
                      alt="Design system" />
                    <div className="gnode-cap">Design System</div>
                    <img
                      className="gnode-badge"
                      src="/Creative-CO/assets/img/hww/jatqKLYc66zpnjPJ6yFLbLQAzZ8.png"
                      alt="" />
                  </div>
      
                  <div className="gnode" data-node="final" style={{ left: '88%', top: '78%' }}>
                    <img
                      className="gnode-img"
                      src="/Creative-CO/assets/img/hww/P2SPgOOW9DmlSIY1azpypWGhh0.png"
                      width="114"
                      alt="Final result" />
                    <div className="gnode-cap">Final Result</div>
                    <img
                      className="gnode-badge"
                      src="/Creative-CO/assets/img/hww/jatqKLYc66zpnjPJ6yFLbLQAzZ8.png"
                      alt="" />
                  </div>
                </div>
      
                <p className="process-foot" data-reveal>
                  Our process has three stages, and each builds on the last. The same
                  team that runs the research designs the screens and, when needed,
                  builds the site — no handoffs, no lost context.
                </p>
              </div>
            </div>
          </section>
      
          
          <section className="phase">
            <div className="wrap">
              <div className="phase-pill" data-reveal>
                <img src="/Creative-CO/assets/img/hww/MYY7iJFVXPXPlETSbYByado4MA.png" alt="" />
                <span className="pp-name">Blueprint</span>
                <span className="pp-dot">•</span>
                <span className="pp-dur">1–2 weeks</span>
                <span className="pp-bars" data-bars><i></i><i></i></span>
              </div>
              <p className="phase-lead left" data-reveal>
                Research, strategy, and the plan that makes everything else possible.
                <span className="dim"
                  >Before we open Figma, we open our research tools. We analyze your
                  competitors, study the market, and define your users and their
                  needs. The result is a clear strategy that answers a key
                  question:</span
                >
              </p>
              <div className="phase-chips" data-reveal>
                <span className="q-chip">what should this product</span>
                <span className="q-chip">actually do, and htmlFor whom?</span>
              </div>
      
              
              <div className="jtbd" data-reveal="50">
                
                <img
                  className="jt-tablet"
                  src="/Creative-CO/assets/img/hww/nAKmZ3CHpj3Le3YuzuWvhENIhg.png"
                  alt="Product team meeting"
                  data-parallax="16" />
      
                
                <div className="jt-card jt-chat" data-parallax="44">
                  <span className="ico">···</span>
                  Can we simplify this flow?
                  <span className="arrow">↗</span>
                </div>
                <img
                  className="jt-thread-img"
                  src="/Creative-CO/assets/img/hww/WWm2oYPiAfsMt4qEBFXCSh4RBc.png"
                  alt="Team chat — Olesia, Julia"
                  data-parallax="30" />
                <div className="jt-card jt-wire" data-parallax="-22">
                  <div className="wrow">
                    <div className="wcol">
                      <div className="ln"></div>
                      <div className="ln s"></div>
                    </div>
                    <div className="wcol">
                      <div className="ln"></div>
                      <div className="ln s"></div>
                    </div>
                  </div>
                  <div className="sel">
                    <div className="ln"></div>
                    <div className="ln s"></div>
                    <div className="julia"><span>Julia</span></div>
                  </div>
                </div>
      
                
                <img
                  className="jt-sitemap-img"
                  src="/Creative-CO/assets/img/hww/WPzzSpNbW21pl6o8tuIegLq2t9k.png"
                  alt="Onboarding sitemap"
                  data-parallax="-40" />
                <div className="jt-card jt-framework" data-parallax="34">
                  <span className="fw-label">JTBD Framework</span>
                  <div className="fw-card c1">
                    <span className="dot red"></span>Hard to stay motivated with saving or
                    budgeting
                  </div>
                  <div className="fw-card c2">
                    <span className="dot purple"></span>
                    <div>
                      Digital polish<small
                        >Expecting beautiful, smooth, mobile-optimized design as a
                        minimum standard</small
                      >
                    </div>
                  </div>
                  <div className="fw-card c3">
                    <span className="dot yellow"></span>To use convenient and beautifully
                    designed apps
                  </div>
                </div>
              </div>
      
              <div className="deliver" data-reveal="40">
                <div className="deliver-eyebrow">Blueprint deliverables</div>
                <h3>What you get at the end of this phase</h3>
                <div className="deliver-grid" data-reveal-stagger>
                  <div className="deliver-item">
                    <div className="ico">
                      <svg viewBox="0 0 24 24">
                        <path d="M4 20V8m5 12V4m5 16v-7m5 7V10" />
                      </svg>
                    </div>
                    <p>Competitor analysis report, JTBD Framework</p>
                  </div>
                  <div className="deliver-item">
                    <div className="ico">
                      <svg viewBox="0 0 24 24">
                        <rect x="3" y="3" width="7" height="7" rx="1.5" />
                        <rect x="14" y="3" width="7" height="7" rx="1.5" />
                        <rect x="3" y="14" width="7" height="7" rx="1.5" />
                        <path d="M17.5 14v7M14 17.5h7" />
                      </svg>
                    </div>
                    <p>Product requirements and feature definition</p>
                  </div>
                  <div className="deliver-item">
                    <div className="ico">
                      <svg viewBox="0 0 24 24">
                        <circle cx="12" cy="8" r="4" />
                        <path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" />
                      </svg>
                    </div>
                    <p>User persona and journey mapping</p>
                  </div>
                  <div className="deliver-item">
                    <div className="ico">
                      <svg viewBox="0 0 24 24">
                        <rect x="9" y="3" width="6" height="5" rx="1.2" />
                        <path d="M12 8v5M6 21v-4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4" />
                      </svg>
                    </div>
                    <p>Information architecture and sitemap</p>
                  </div>
                  <div className="deliver-item">
                    <div className="ico">
                      <svg viewBox="0 0 24 24">
                        <path d="M4 4h16v12H4z" />
                        <path d="M4 20h16" />
                      </svg>
                    </div>
                    <p>A strategy brief that explains every design decision</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
      
          
          <section className="phase">
            <div className="wrap">
              
              <div className="sg">
                <div className="spark-pin">
                  <div className="phase-pill" data-reveal>
                    <img src="/Creative-CO/assets/img/hww/bPkYNwwF9T5QP2TY6ptX5ubcOQ.png" alt="" />
                    <span className="pp-name">Spark</span>
                    <span className="pp-dot">•</span>
                    <span className="pp-dur">1–2 weeks</span>
                    <span className="pp-bars" data-bars><i></i><i></i></span>
                  </div>
                  <p className="phase-lead spark-lead" data-reveal>
                    Concepts, moodboards, and the creative exploration that gives your
                    product its identity.
                    <span className="dim"
                      >This is where research meets creativity. We turn insights from
                      the Blueprint phase into visual direction, explore concepts, and
                      shape the experience — with you involved in every
                      decision.</span
                    >
                  </p>
                </div>
                <img
                  className="sg-item sg-wave"
                  src="/Creative-CO/assets/img/hww/e8cGgmrhDdkhvy2GsuWpELRhcWs.png"
                  alt="Audio waveform"
                  style={{ left: '7.03%', top: '11.2%', width: '12.28%' }}
                  data-parallax="24" />
                <div
                  className="sg-item"
                  style={{ left: '6.56%', top: '13.91%', width: '17%' }}
                  data-parallax="50"
                >
                  <img
                    src="/Creative-CO/assets/img/hww/WXKx26vqrAI7XfrXAgsHkTeOeV0.webp"
                    alt="Headphones" />
                </div>
                <img
                  className="sg-item"
                  src="/Creative-CO/assets/img/hww/ePG8HB2ZLla7xf6kcXbDgf0KPHE.png"
                  alt="MedLab transaction card"
                  style={{ left: '67.94%', top: '2.23%', width: '18.89%' }}
                  data-parallax="-20" />
                <img
                  className="sg-item"
                  src="/Creative-CO/assets/img/hww/3dHSb1ZUdUIlGHmXUNdPFBCPbI.png"
                  alt="Brand colors"
                  style={{ left: '78.81%', top: '5.08%', width: '6.61%' }}
                  data-parallax="40" />
                <div
                  className="sg-item"
                  style={{ left: '10.33%', top: '30.98%', width: '7.56%' }}
                  data-parallax="-30"
                >
                  <img
                    src="/Creative-CO/assets/img/hww/HxHl9lbP80Jonr53p6yTCoWxmSY.png"
                    alt="App concept" />
                </div>
                <div className="sg-label" style={{ left: '20%', top: '33%' }} data-parallax="36">
                  impact outside.
                </div>
                <div
                  className="sg-item"
                  style={{ left: '22.14%', top: '37.26%', width: '14.17%' }}
                  data-parallax="36"
                >
                  <img
                    src="/Creative-CO/assets/img/hww/EnMgaS0B5tgYBtr1NW3MHDMUxoU.png"
                    alt="Brand mood" />
                </div>
                <div className="sg-type" style={{ left: '74%', top: '22%' }} data-parallax="-28">
                  <div className="t-name">PP Neue Montreal</div>
                  <div className="t-sub">Aa Bb Cc</div>
                  <div className="t-aa">Aa</div>
                </div>
      
                <img
                  className="sg-item"
                  src="/Creative-CO/assets/img/hww/wkOE1QQqGrUyAbWhLwcF5o4lbw.png"
                  alt="Cashback card"
                  style={{ left: '70.69%', top: '51.34%', width: '15.28%' }}
                  data-parallax="-26" />
                <img
                  className="sg-item"
                  src="/Creative-CO/assets/img/hww/1G5Z6FqrJj4cy48Q3anAlrTQnwA.png"
                  alt=""
                  style={{ left: '84.44%', top: '55.6%', width: '6.67%' }}
                  data-parallax="44" />
                <img
                  className="sg-item"
                  src="/Creative-CO/assets/img/hww/zEJTqG68w2pQC7F3DEI0FZ4mnUM.png"
                  alt="Open new cards"
                  style={{ left: '5.61%', top: '64.7%', width: '11.33%' }}
                  data-parallax="52" />
                <video
                  className="sg-item"
                  src="/Creative-CO/assets/video/product-meeting.webm"
                  autoPlay
                  loop
                  muted
                  playsInline
                  style={{ left: '12.58%', top: '68.7%', width: '12.5%', borderRadius: '14px' }}
                  data-parallax="30"
                ></video>
                <img
                  className="sg-item"
                  src="/Creative-CO/assets/img/hww/bHhDmIurp3UauG9QOgEPsmLwapw.png"
                  alt="Visual direction"
                  style={{ left: '37.25%', top: '78.8%', width: '21.72%' }}
                  data-parallax="22" />
              </div>
      
              <div className="deliver" data-reveal="40">
                <div className="deliver-eyebrow">Spark deliverables</div>
                <h3>What you get at the end of this phase</h3>
                <div className="deliver-grid" data-reveal-stagger>
                  <div className="deliver-item">
                    <div className="ico">
                      <svg viewBox="0 0 24 24">
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
                      </svg>
                    </div>
                    <p>Visual concept explorations (2 to 3 directions)</p>
                  </div>
                  <div className="deliver-item">
                    <div className="ico">
                      <svg viewBox="0 0 24 24">
                        <path d="M12 2 2 7l10 5 10-5z" />
                        <path d="m2 12 10 5 10-5" />
                      </svg>
                    </div>
                    <p>A design direction that's been validated, not guessed</p>
                  </div>
                  <div className="deliver-item">
                    <div className="ico">
                      <svg viewBox="0 0 24 24">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <path d="M3 9h18M9 9v12" />
                      </svg>
                    </div>
                    <p>Moodboard with typography, color and style references</p>
                  </div>
                  <div className="deliver-item">
                    <div className="ico">
                      <svg viewBox="0 0 24 24">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <rect x="8" y="8" width="8" height="8" rx="1" />
                      </svg>
                    </div>
                    <p>Wireframes htmlFor key screens</p>
                  </div>
                  <div className="deliver-item">
                    <div className="ico">
                      <svg viewBox="0 0 24 24">
                        <circle cx="13.5" cy="6.5" r="1.3" />
                        <circle cx="17" cy="11" r="1.3" />
                        <circle cx="8" cy="7" r="1.3" />
                        <circle cx="6.5" cy="12" r="1.3" />
                        <path
                          d="M12 2a10 10 0 0 0 0 20c1 0 1.6-.7 1.6-1.6 0-.4-.2-.8-.5-1.1-.2-.3-.4-.6-.4-1 0-.9.7-1.6 1.6-1.6H16a6 6 0 0 0 6-6c0-4.4-4.5-8-10-8Z"
                        />
                      </svg>
                    </div>
                    <p>Key screens designed at high fidelity</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
      
          
          <section className="phase">
            <div className="wrap">
              <div className="phase-pill" data-reveal>
                <img src="/Creative-CO/assets/img/hww/swcAe1hpWzC67O0Eeyt94Zh2I.png" alt="" />
                <span className="pp-name">Build</span>
                <span className="pp-dot">•</span>
                <span className="pp-dur">2–4 weeks</span>
                <span className="pp-bars" data-bars><i></i><i></i><i></i></span>
              </div>
              <p className="phase-lead" data-reveal>
                Polished UI, prototyping, and everything your developer needs to ship.
                <span className="dim"
                  >Once the direction is locked, we design every screen, state, and
                  interaction, build responsive layouts and component libraries in
                  Figma, and prepare files ready htmlFor development. If needed, we also
                  build the front end in Framer, so your product can go live without
                  delays.</span
                >
              </p>
      
              <div className="build-hero" data-build>
                <img
                  src="/Creative-CO/assets/img/hww/mYvNgkrW8XxSkJYbbuX3OhAGgwQ.webp"
                  alt="Product launch" />
                <div className="build-overlay" aria-hidden="true"></div>
                <div className="build-phone">
                  <img
                    className="bp-screen"
                    src="/Creative-CO/assets/img/hww/fY4ffOmv4Nl3zmSHI961hJfmHV4.png"
                    alt="" />
                  <div className="bp-overlay">
                    <h4>Plan your day without overwhelm</h4>
                    <span className="bp-btn">Join the waitlist</span>
                  </div>
                </div>
              </div>
      
              <div className="deliver" data-reveal="40">
                <div className="deliver-eyebrow">Build deliverables</div>
                <h3>What you get at the end of this phase</h3>
                <div className="deliver-grid" data-reveal-stagger>
                  <div className="deliver-item">
                    <div className="ico">
                      <svg viewBox="0 0 24 24">
                        <rect x="2" y="4" width="14" height="10" rx="1.5" />
                        <rect x="17" y="8" width="5" height="10" rx="1.2" />
                      </svg>
                    </div>
                    <p>
                      Complete UI design htmlFor all screens (mobile, desktop, tablet)
                    </p>
                  </div>
                  <div className="deliver-item">
                    <div className="ico">
                      <svg viewBox="0 0 24 24">
                        <rect x="3" y="3" width="7" height="7" rx="1.5" />
                        <rect x="14" y="3" width="7" height="7" rx="1.5" />
                        <rect x="3" y="14" width="7" height="7" rx="1.5" />
                        <rect x="14" y="14" width="7" height="7" rx="1.5" />
                      </svg>
                    </div>
                    <p>Figma component library with a design system</p>
                  </div>
                  <div className="deliver-item">
                    <div className="ico">
                      <svg viewBox="0 0 24 24">
                        <path d="M8 6 2 12l6 6M16 6l6 6-6 6" />
                      </svg>
                    </div>
                    <p>Developer handoff with specs, assets, and annotations</p>
                  </div>
                  <div className="deliver-item">
                    <div className="ico">
                      <svg viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="9" />
                        <path d="m10 8 6 4-6 4z" />
                      </svg>
                    </div>
                    <p>Interactive prototype</p>
                  </div>
                  <div className="deliver-item">
                    <div className="ico">
                      <svg viewBox="0 0 24 24">
                        <path d="M12 2 2 7l10 5 10-5z" />
                        <path d="m2 12 10 5 10-5M2 17l10 5 10-5" />
                      </svg>
                    </div>
                    <p>Framer build (optional, quoted separately)</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
      
          
          <section className="constant">
            <div className="wrap">
              <h2 data-reveal>What stays constant across every project.</h2>
              <p className="c-sub" data-reveal>
                No matter the scope or budget, these things are always true when you
                work with us:
              </p>
              <div className="const-grid" data-reveal-stagger>
                <div className="const-card">
                  <div className="cc-visual">
                    <img
                      src="/Creative-CO/assets/img/hww/bfAZtbswo3HpGyTuZ4ZKx9VcHI.png"
                      alt="Direct client-to-team connection" />
                  </div>
                  <h3 className="cc-title">You talk to the people doing the work.</h3>
                  <p className="cc-desc">
                    No middlemen. The same team researches your market and designs
                    your product.
                  </p>
                </div>
                <div className="const-card">
                  <div className="cc-visual">
                    <img
                      src="/Creative-CO/assets/img/hww/BRLsKTwqHnESNiq5yzvHichfziE.png"
                      alt="Work process calendar" />
                  </div>
                  <h3 className="cc-title">You see progress constantly.</h3>
                  <p className="cc-desc">
                    No disappearing htmlFor weeks. We share work early and often, so there
                    are no surprises.
                  </p>
                </div>
                <div className="const-card">
                  <div className="cc-visual">
                    <img
                      src="/Creative-CO/assets/img/hww/2Sqh0cGyFXsYBMzg2bAeWyAx8Vw.png"
                      alt="Design tokens and components" />
                  </div>
                  <h3 className="cc-title">Files are always production-ready.</h3>
                  <p className="cc-desc">
                    Developers don't have to guess. Specs, assets, spacing, and
                    components are all there.
                  </p>
                </div>
              </div>
            </div>
          </section>
      
          
          <section className="contact-cta" id="contact">
            <div className="wrap contact-grid">
              <div className="contact-lead" data-reveal>
                <h2>Let's build the future of your brand.</h2>
                <p>
                  Contact us and we'll immediately send you an email with the next
                  steps, so you can move forward without delay.
                </p>
              </div>
              <form className="contact-form" data-reveal="40" onSubmit={(e) => e.preventDefault()}>
                <div className="cf-group">
                  <span className="cf-label">Select type</span>
                  <div className="cf-toggle" data-cf-toggle>
                    <button type="button" className="cf-seg active" data-seg="project">
                      Project based
                    </button>
                    <button type="button" className="cf-seg" data-seg="retainer">
                      Retainer model
                    </button>
                  </div>
                </div>
                
                <div className="cf-group cf-variant" data-variant="retainer" hidden>
                  <div className="cf-label-row">
                    <span className="cf-label">Select plan</span>
                    <a className="cf-about" href="#">About plans</a>
                  </div>
                  <div className="cf-chips" data-cf-chips data-single>
                    <button type="button" className="cf-chip active">
                      Standard plan
                    </button>
                    <button type="button" className="cf-chip">Pro plan</button>
                  </div>
                </div>
                <div className="cf-group">
                  <span className="cf-label">Personal info</span>
                  <div className="cf-row">
                    <input type="text" placeholder="Your name" />
                    <input type="email" placeholder="Email" />
                  </div>
                </div>
                
                <div className="cf-variant" data-variant="project">
                  <div className="cf-group">
                    <span className="cf-label">What we build?</span>
                    <div className="cf-chips" data-cf-chips>
                      <button type="button" className="cf-chip">Website</button>
                      <button type="button" className="cf-chip">Mobile App</button>
                      <button type="button" className="cf-chip">Branding</button>
                      <button type="button" className="cf-chip">Corporate</button>
                      <button type="button" className="cf-chip">Other</button>
                    </div>
                  </div>
                  <div className="cf-group">
                    <span className="cf-label">Project budget range</span>
                    <div className="cf-chips" data-cf-chips>
                      <button type="button" className="cf-chip">3-5k</button>
                      <button type="button" className="cf-chip">5-10k</button>
                      <button type="button" className="cf-chip">10k+</button>
                      <button type="button" className="cf-chip">Other</button>
                    </div>
                  </div>
                </div>
                <div className="cf-group">
                  <span className="cf-label">Project details</span>
                  <textarea
                    placeholder="Feel free to share your goals, expectations, concerns and any you have. The more you give us on the challenge, the better we can understand how to assist you."
                  ></textarea>
                </div>
                <button type="submit" className="cf-submit">Submit</button>
                <p className="cf-note">
                  By signing up, you're agreeing to our
                  <a href="#">privacy policy.</a>
                </p>
              </form>
            </div>
          </section>
      
          
          <footer className="site-footer">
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
                  <a className="btn-light" href="#contact">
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
