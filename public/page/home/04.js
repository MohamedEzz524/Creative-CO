      import * as THREE from "https://unpkg.com/three@0.161.0/build/three.module.js";
      import { EffectComposer } from "https://unpkg.com/three@0.161.0/examples/jsm/postprocessing/EffectComposer.js";
      import { RenderPass } from "https://unpkg.com/three@0.161.0/examples/jsm/postprocessing/RenderPass.js";
      import { UnrealBloomPass } from "https://unpkg.com/three@0.161.0/examples/jsm/postprocessing/UnrealBloomPass.js";
      import { OutputPass } from "https://unpkg.com/three@0.161.0/examples/jsm/postprocessing/OutputPass.js";

      /* ============================================================
       *  TUNABLE CONSTANTS — art direction passes live here
       * ========================================================== */
      const MOBILE = window.matchMedia("(max-width: 820px)").matches;

      const particleCount     = MOBILE ? 16000 : 45000;
      const vpTopX            = MOBILE ? 0.525 : 0.53;  // ceiling VP (viewport fractions, y from top)
      const vpTopY            = MOBILE ? 0.34  : 0.32;
      const vpBottomX         = MOBILE ? 0.475 : 0.47;  // floor VP — offset from ceiling = the slant
      const vpBottomY         = MOBILE ? 0.66  : 0.68;
      const gridTilt          = 0;     // deg added on top of the VP-derived plane pitch
      const cameraRoll        = 3.0;   // deg — eases in with the morph, sells the asymmetry
      const longitudinalLines = 18;    // rails per plane, running toward each VP
      const rungDensity       = 22;    // transverse rungs along the corridor (streaming
                                       // particles; also sets the rail pulse spacing)
      const gridWidth         = MOBILE ? 10 : 14;       // world units
      const gridLength        = 40;    // corridor depth (world units)
      const gridNear          = 0.5;   // nearest rung distance — wraps offscreen
      const voidBandHeight    = MOBILE ? 0.72 : 0.8;    // half-gap between grids (world units)
      const baseIdleSpeed     = 0.55;  // units/s — resting forward drift
      const scrollSpeedGain   = 30;    // scroll velocity -> travel boost
      const maxBoost          = 15;    // units/s cap on the boost
      const momentumDecay     = 1.1;   // 1/s — glide decay after scroll stops
      const fogNear           = 3.5;   // distance where fog starts
      const fogFar            = 0.11;  // exponential fog density toward the VPs
      const nearFadeRange     = [0.9, 1.8]; // alpha ramp as embers pass the camera
      const twinkleAmount     = 0.28;  // per-particle alpha noise (matches hero)
      const bloomStrength     = 0.8, bloomRadius = 0.55, bloomThresh = 0.1;
      const FOV               = 62;    // vertical, degrees
      const planeDist         = 4.0;   // depth of the handed-off ∞ plane
      const splitAmount       = 0.34;  // design units the strands open during the unzip
      const bowHeight         = 0.42;  // world units — mid-morph paths arc over/under the
                                       // central void band (never through the text)
      const rungRatio         = 0.435; // share of embers that spark across to the rungs
                                       // once their rail has settled (alpha-dip hop, no scatter)
      const dustRatio         = 0.015; // faint motes drifting in the void band, restored
                                       // the same way after the morph completes
      const footerDim         = 0.55;  // dive-canvas dim behind the footer (0..1)
      const SCROLL_RUNWAY_VH  = 4.6;   // 460vh runway — normalises global scroll velocity

      /* scroll choreography (progress 0..1 across the 460vh pin) */
      const PH_SPLIT    = [0.05, 0.26]; // Phase A — unzip at the crossover
      const PH_MORPH    = [0.22, 0.46]; // Phase B — strands deform onto the rails
                                        // (overlaps the split so phases blend, never swap)
      const BG_FADE     = [0.02, 0.14]; // void bg + vignette fade-in
      const CANVAS_FADE = [0.002, 0.012]; // section canvas crossfade window
      const DIVE_AT     = 0.004;        // progress where the hero canvas hides

      /* hero ∞ — MUST mirror section 01 exactly for a seam-free handoff */
      const INF_CENTER = [0.57, 0.36];
      const INF_SCALE  = [0.66, 0.6];
      const INF_TILT   = 34;
      const FLOW_SPEED = 0.02;
      const CORE_WIDTH = 0.03, CORE_SIGMA = 0.013;
      const STRAY_SIGMA = 0.06, STRAY_RATIO = 0.16;
      const NOISE_SCALE = 3.5, NOISE_SPEED = 0.15, NOISE_AMP = 0.013;
      const HERO_COLOR  = "#F07822";
      /* depth palette — embers cool toward the vanishing points */
      const COL_CORE = "#FFC066", COL_MID = "#F2841C", COL_DEEP = "#7A3A12";

      /* ---------- helpers ---------- */
      const clamp01 = (x) => Math.min(1, Math.max(0, x));
      const lin = (p, a, b) => clamp01((p - a) / (b - a));
      const sstep = (a, b, x) => {
        const k = clamp01((x - a) / (b - a));
        return k * k * (3 - 2 * k);
      };
      const easeC = (k) =>
        k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      const gauss = () => {
        let u = 0, v = 0;
        while (u === 0) u = Math.random();
        while (v === 0) v = Math.random();
        return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
      };

      const sectionEl = document.getElementById("void");
      const stickyEl  = document.getElementById("voidSticky");
      const bgEl      = stickyEl.querySelector(".void-bg");
      const vigEl     = stickyEl.querySelector(".void-vignette");
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      /* ---------- text statements (real DOM, scrub-driven) ---------- */
      const lines = Array.from(
        sectionEl.querySelectorAll(".void-line")
      ).map((el) => {
        const [a, b] = el.dataset.win.split(",").map(Number);
        return { el, a, b, payoff: el.classList.contains("void-payoff"), on: false };
      });

      function updateText(p) {
        for (const L of lines) {
          const lp = (p - L.a) / (L.b - L.a);
          if (lp <= 0 || (!L.payoff && lp >= 1.06)) {
            if (L.on) {
              L.el.style.opacity = "0";
              L.el.style.visibility = "hidden";
              L.on = false;
            }
            continue;
          }
          const fIn = sstep(0, 0.2, lp);
          const fOut = L.payoff ? 1 : 1 - sstep(0.8, 1, lp); // payoff holds — it's the release
          const o = fIn * fOut;
          const dy = (1 - fIn) * 18 - (1 - fOut) * 14;
          L.el.style.visibility = "visible";
          L.el.style.opacity = o.toFixed(3);
          L.el.style.transform =
            "translate(-50%, calc(-50% + " + dy.toFixed(1) + "px))";
          L.el.style.filter =
            o > 0.985 ? "none" : "blur(" + ((1 - o) * 8).toFixed(2) + "px)";
          L.on = true;
        }
      }

      /* ---------- renderer (bail to flat layout if WebGL dies) ---------- */
      let renderer = null;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
        });
      } catch (e) {
        renderer = null;
      }

      const flat = reduceMotion || !renderer;
      if (flat) {
        document.documentElement.classList.add("cc-void-flat");
        // simple in-flow fade-ins for the statements
        const io = new IntersectionObserver(
          (entries) =>
            entries.forEach((e) => {
              if (e.isIntersecting) e.target.classList.add("rm-on");
            }),
          { threshold: 0.4 }
        );
        lines.forEach((L) => io.observe(L.el));
      }

      if (renderer) {
        const pixelRatio = Math.min(window.devicePixelRatio || 1, MOBILE ? 1.75 : 2);
        renderer.setPixelRatio(pixelRatio);
        renderer.setClearColor(0x000000, 0);
        if (flat) {
          // flat fallback: keep everything in-flow inside the section
          stickyEl.insertBefore(renderer.domElement, vigEl);
        } else {
          /* CONTINUOUS BACKGROUND — move the full particle stack into the
             fixed #cc-field so it persists behind every section, footer
             included. Paint order (bottom -> top): hero ∞ canvas, void bg,
             dive canvas, vignette. The hero module keeps animating its
             canvas after the move; only the DOM home changes. */
          const field = document.getElementById("cc-field");
          const heroCv = document.querySelector(".cc-hero-layer");
          if (heroCv) field.appendChild(heroCv);
          field.appendChild(bgEl);
          Object.assign(renderer.domElement.style, {
            position: "absolute",
            inset: "0",
            width: "100%",
            height: "100%",
            display: "block",
            opacity: "0",
          });
          field.appendChild(renderer.domElement);
          field.appendChild(vigEl);
        }

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 200);
        camera.position.set(0, 0, 0);
        camera.rotation.order = "ZXY";

        /* ---------- particle attributes ----------
         * RAILS, not a swarm: every particle owns a fixed parameter on the ∞
         * (aT0 — identical parametrisation to section 01) and is ALWAYS placed
         * on its strand at that parameter. The morph deforms the strand itself
         * (analytically, in the shader) from the ∞ into a serpentine that lays
         * down the grid's longitudinal rails — so particles glide with their
         * curve and can never scatter, crisscross, or teleport. No grid-target
         * attributes exist; everything is derived from aT0 in the shader. */
        const N = particleCount;
        const positions = new Float32Array(N * 3); // required, unused
        const aT0 = new Float32Array(N);
        const aOffset = new Float32Array(N);
        const aSize = new Float32Array(N);
        const aSeed = new Float32Array(N);
        const aRand = new Float32Array(N);
        /* post-morph home for rung/dust embers: (x, depth, y, kind)
           kind 0 = stays on its rail, 1 = transverse rung, 2 = void dust.
           These particles still ride the rails through the whole morph —
           the hop to their home happens behind a staggered alpha dip. */
        const aHome = new Float32Array(N * 4);

        for (let i = 0; i < N; i++) {
          aT0[i] = Math.random();
          const sigma = Math.random() < STRAY_RATIO ? STRAY_SIGMA : CORE_SIGMA;
          aOffset[i] = gauss() * sigma;
          aSize[i] = 1.4 + Math.random() * Math.random() * 3.4;
          aSeed[i] = Math.random() * 100;
          aRand[i] = Math.random();

          const roll = Math.random();
          if (roll < dustRatio) {
            // void-band dust: interpreted directly in world space
            aHome[i * 4]     = (Math.random() - 0.5) * 5.6;
            aHome[i * 4 + 1] = 1.2 + Math.random() * 6.5;
            aHome[i * 4 + 2] = (Math.random() - 0.5) * voidBandHeight * 1.2;
            aHome[i * 4 + 3] = 2;
          } else if (roll < dustRatio + rungRatio) {
            // transverse rung — these stream forward and sell the travel
            const ri = Math.floor(Math.random() * rungDensity);
            aHome[i * 4]     = (Math.random() - 0.5) * gridWidth;
            aHome[i * 4 + 1] = ((ri + 0.5) / rungDensity) * gridLength + gauss() * 0.06;
            aHome[i * 4 + 2] = gauss() * 0.022;
            aHome[i * 4 + 3] = 1;
          }
        }

        const geom = new THREE.BufferGeometry();
        geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        geom.setAttribute("aT0", new THREE.BufferAttribute(aT0, 1));
        geom.setAttribute("aOffset", new THREE.BufferAttribute(aOffset, 1));
        geom.setAttribute("aSize", new THREE.BufferAttribute(aSize, 1));
        geom.setAttribute("aSeed", new THREE.BufferAttribute(aSeed, 1));
        geom.setAttribute("aRand", new THREE.BufferAttribute(aRand, 1));
        geom.setAttribute("aHome", new THREE.BufferAttribute(aHome, 4));

        /* ---------- shaders ---------- */
        const SNOISE = `
          vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
          vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
          vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
          vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
          float snoise(vec3 v){
            const vec2 C=vec2(1.0/6.0,1.0/3.0);
            const vec4 D=vec4(0.0,0.5,1.0,2.0);
            vec3 i=floor(v+dot(v,C.yyy));
            vec3 x0=v-i+dot(i,C.xxx);
            vec3 g=step(x0.yzx,x0.xyz);
            vec3 l=1.0-g;
            vec3 i1=min(g.xyz,l.zxy);
            vec3 i2=max(g.xyz,l.zxy);
            vec3 x1=x0-i1+C.xxx;
            vec3 x2=x0-i2+C.yyy;
            vec3 x3=x0-D.yyy;
            i=mod289(i);
            vec4 p=permute(permute(permute(
                   i.z+vec4(0.0,i1.z,i2.z,1.0))
                 + i.y+vec4(0.0,i1.y,i2.y,1.0))
                 + i.x+vec4(0.0,i1.x,i2.x,1.0));
            float n_=0.142857142857;
            vec3 ns=n_*D.wyz-D.xzx;
            vec4 j=p-49.0*floor(p*ns.z*ns.z);
            vec4 x_=floor(j*ns.z);
            vec4 y_=floor(j-7.0*x_);
            vec4 x=x_*ns.x+ns.yyyy;
            vec4 y=y_*ns.x+ns.yyyy;
            vec4 h=1.0-abs(x)-abs(y);
            vec4 b0=vec4(x.xy,y.xy);
            vec4 b1=vec4(x.zw,y.zw);
            vec4 s0=floor(b0)*2.0+1.0;
            vec4 s1=floor(b1)*2.0+1.0;
            vec4 sh=-step(h,vec4(0.0));
            vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
            vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
            vec3 p0=vec3(a0.xy,h.x);
            vec3 p1=vec3(a0.zw,h.y);
            vec3 p2=vec3(a1.xy,h.z);
            vec3 p3=vec3(a1.zw,h.w);
            vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
            p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
            vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
            m=m*m;
            return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
          }`;

        const vertexShader = `
          attribute float aT0;
          attribute float aOffset;
          attribute float aSize;
          attribute float aSeed;
          attribute float aRand;
          attribute vec4 aHome;

          uniform float uTime, uFlowPhase, uPixelRatio;
          uniform float uSplit, uMorph, uTravel;
          uniform float uGL, uNear, uFogStart, uFogDensity;
          uniform vec2  uNearFade;
          uniform float uTwinkle, uCoreWidth;
          uniform float uNoiseScale, uNoiseSpeed, uNoiseAmp;
          uniform vec2  uInfCenter, uInfScale, uInfRot;
          uniform float uSplitAmount;
          uniform vec2  uPlaneHalf;
          uniform float uPlaneDist;
          uniform mat4  uMatA, uMatB;
          uniform float uNL, uGridW, uRungSp, uBow;
          uniform vec3  uHeroCol, uCore, uMid, uDeep;

          varying vec3 vColor;
          varying float vAlpha;

          ${SNOISE}

          void main(){
            /* ---- the hero ∞, analytically (same params as section 01).
               At uSplit=0 / uMorph=0 this path is IDENTICAL to the hero —
               that state is handoff-critical, do not perturb it. ---- */
            float t = fract(aT0 + uFlowPhase);
            float T = t * 6.2831853;
            float bx = cos(T);
            float by = sin(2.0 * T) * 0.5;

            /* strand side (smooth, wide S — no kinks at the crossover) and
               connector mask: 1 on the strands, 0 on the short segments that
               bridge the crossover (the only parts that would cross the void) */
            float side = smoothstep(-0.16, 0.16, by);
            float conn = 1.0 - 4.0 * side * (1.0 - side);

            by *= 1.0 - 0.18 * uSplit;                  /* strands flatten as they part */
            vec2 P  = vec2(bx * uInfScale.x, by * uInfScale.y);
            vec2 Dv = vec2(-sin(T) * uInfScale.x, cos(2.0 * T) * uInfScale.y);
            mat2 R  = mat2(uInfRot.x, uInfRot.y, -uInfRot.y, uInfRot.x);
            vec2 p0 = uInfCenter + R * P;
            vec2 tang = normalize(R * Dv + vec2(1e-6));
            p0 += vec2(-tang.y, tang.x) * aOffset;

            float n1 = snoise(vec3(p0 * uNoiseScale, uTime * uNoiseSpeed + aSeed));
            float n2 = snoise(vec3(p0 * uNoiseScale + 31.4, uTime * uNoiseSpeed + aSeed));
            p0 += vec2(n1, n2) * uNoiseAmp;

            /* ---- Phase A: unzip propagating outward from the crossover.
               smoothstep'd ramp keeps it C1 in t — curves never corner. ---- */
            float uz = clamp(uSplit * 1.7 - abs(bx) * 0.7, 0.0, 1.0);
            float unzip = uz * uz * (3.0 - 2.0 * uz);
            p0.y += (side * 2.0 - 1.0) * unzip * uSplitAmount;

            /* design space [0..1] -> world plane at -uPlaneDist (matches hero framing) */
            vec3 infW = vec3((p0.x - 0.5) * 2.0 * uPlaneHalf.x,
                             (p0.y - 0.5) * 2.0 * uPlaneHalf.y, -uPlaneDist);

            /* ---- RAIL TARGET: each strand owns a contiguous parameter
               u in [0,1) (its two ∞ arcs join at the crossover), and the
               strand deforms into a serpentine that lays down this plane's
               longitudinal rails. The serpentine's parameter seams sit at
               the line ends — hidden by the fog (far) / near fade (close) —
               so pairing is continuous: no crisscross, no scatter. ---- */
            float gSide = step(0.5, side);  /* plane pick: 1 = ceiling, 0 = floor */
            float u = mix(2.0 * t - 0.5 - 0.5 * step(0.75, t),   /* lower arcs */
                          2.0 * t - 0.5 * step(0.5, t),          /* upper arcs */
                          gSide);
            u = clamp(u, 0.0001, 0.9999);
            float sNL = u * uNL;
            float k = floor(sNL);                 /* rail index */
            float v = sNL - k;                    /* position along the rail */
            /* right half of the ∞ flows to the right-most rails; particles sit
               ON the rail with only tiny jitter (concentration = brightness).
               They stream along their line with uTravel — sliding along a rail
               keeps its shape, so the whole wireframe travels together. The
               mod-wrap happens at the near end, hidden by the near fade. */
            float gx = (0.5 - k / (uNL - 1.0)) * uGridW
                     + aOffset * 1.5 + (aRand - 0.5) * 0.05;
            float gz = mod(v * uGL - uTravel + uGL * 8.0, uGL);
            vec4 lp = vec4(gx, aOffset * 1.2, -(uNear + gz), 1.0);
            vec3 gw = mix((uMatA * lp).xyz, (uMatB * lp).xyz, gSide);

            /* ---- Phase B: one eased shape parameter, staggered smoothly
               in t (crossover first, lobe tips sweep last) — the curve is
               a curve at every frame, never a cloud. ---- */
            float mr = clamp(uMorph * 1.2 - abs(bx) * 0.2, 0.0, 1.0);
            float m = mr * mr * (3.0 - 2.0 * mr);
            vec3 pos = mix(infW, gw, m);
            /* mid-morph bow: paths arc over/under the central void band */
            pos.y += (gSide * 2.0 - 1.0) * m * (1.0 - m) * 4.0 * uBow;
            pos.xy += vec2(n2, n1) * 0.035 * m; /* live ember jitter on the rails */

            /* ---- rungs + dust: these embers ride the rails through the
               morph, then spark across to their homes near its end. The hop
               happens at each particle's alpha-zero instant (staggered per
               particle so the grid never flickers) — no visible jump. ---- */
            float alt = step(0.5, aHome.w);        /* 1 = rung or dust */
            float isDust = step(1.5, aHome.w);
            float rz = mod(aHome.y - uTravel + uGL * 8.0, uGL);
            vec4 rlp = vec4(aHome.x, aHome.z, -(uNear + rz), 1.0);
            vec3 homeW = mix((uMatA * rlp).xyz, (uMatB * rlp).xyz, gSide);
            vec3 dustW = vec3(aHome.x, aHome.z, -aHome.y);
            dustW.xy += vec2(n1, n2) * 0.22;       /* slow ember drift */
            homeW = mix(homeW, dustW, isDust);
            float dth = fract(aSeed * 0.137);
            float w = smoothstep(0.5 + 0.3 * dth, 0.68 + 0.3 * dth, uMorph) * alt;
            pos = mix(pos, homeW, step(0.5, w));
            float dip = (1.0 - alt) + alt * abs(w * 2.0 - 1.0);

            /* ---- depth shading: fog to black at the VPs, fade past camera ---- */
            float b = exp(-pow(aOffset / uCoreWidth, 2.0));
            float dist = length(pos);
            float fogF  = exp(-max(dist - uFogStart, 0.0) * uFogDensity);
            float nearF = smoothstep(uNearFade.x, uNearFade.y, dist);
            float depthA = fogF * nearF;

            /* rail brightness texture: rung-spaced ember clusters that ride
               the stream (gz already carries -uTravel, so this is constant
               per particle — bright groups travel with the wireframe) */
            float rp = fract((uNear + gz + uTravel) / uRungSp) - 0.5;
            float rung = exp(-rp * rp * 34.0) * m * (1.0 - alt);

            /* body stays saturated hero orange; only the hottest cores and
               the travel pulses pick up the cream highlight */
            vec3 colGrid = mix(uDeep, uMid, fogF);
            colGrid = mix(colGrid, uCore, smoothstep(0.5, 1.0, fogF) * (0.2 + 0.55 * b));
            colGrid = mix(colGrid, uCore, rung * 0.45);

            float shim = (1.0 - uTwinkle)
                       + uTwinkle * snoise(vec3(p0 * 2.0, uTime * 0.6 + aSeed));

            /* connectors dissolve as the strands unbraid (they would cross
               the text band), then re-light once settled on the rails */
            float connVis = mix(1.0, smoothstep(0.08, 0.4, conn), uSplit);
            connVis = max(connVis, smoothstep(0.85, 1.0, uMorph));

            float aInf  = b * shim;
            float aGrid = 1.7 * depthA * (0.35 + 0.65 * b) * shim * (0.62 + 0.55 * rung)
                        * mix(1.0, 0.4, isDust);
            vAlpha = mix(aInf, aGrid, m) * connVis * dip;
            vColor = mix(uHeroCol, colGrid, m);

            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
            float sInf  = 0.6 + 0.6 * b;
            float sGrid = (0.62 + 0.6 * b) * clamp(4.0 / max(dist, 0.4), 0.3, 3.0)
                        * (1.0 + rung * 0.35);
            gl_PointSize = aSize * uPixelRatio * mix(sInf, sGrid, m);
          }`;

        const fragmentShader = `
          varying vec3 vColor;
          varying float vAlpha;
          void main(){
            vec2 c = gl_PointCoord - 0.5;
            float d = dot(c, c);
            float a = exp(-d * 9.0) * vAlpha;
            if (a < 0.003) discard;
            gl_FragColor = vec4(vColor, a);
          }`;

        const material = new THREE.ShaderMaterial({
          uniforms: {
            uTime: { value: 0 },
            uFlowPhase: { value: 0 },
            uPixelRatio: { value: pixelRatio },
            uSplit: { value: 0 },
            uMorph: { value: 0 },
            uTravel: { value: 0 },
            uGL: { value: gridLength },
            uNear: { value: gridNear },
            uFogStart: { value: fogNear },
            uFogDensity: { value: fogFar },
            uNearFade: { value: new THREE.Vector2(nearFadeRange[0], nearFadeRange[1]) },
            uTwinkle: { value: twinkleAmount },
            uCoreWidth: { value: CORE_WIDTH },
            uNoiseScale: { value: NOISE_SCALE },
            uNoiseSpeed: { value: NOISE_SPEED },
            uNoiseAmp: { value: NOISE_AMP },
            uInfCenter: { value: new THREE.Vector2(INF_CENTER[0], INF_CENTER[1]) },
            uInfScale: { value: new THREE.Vector2(INF_SCALE[0], INF_SCALE[1]) },
            uInfRot: {
              value: new THREE.Vector2(
                Math.cos((INF_TILT * Math.PI) / 180),
                Math.sin((INF_TILT * Math.PI) / 180)
              ),
            },
            uSplitAmount: { value: splitAmount },
            uPlaneHalf: { value: new THREE.Vector2(1, 1) },
            uPlaneDist: { value: planeDist },
            uMatA: { value: new THREE.Matrix4() },
            uMatB: { value: new THREE.Matrix4() },
            uNL: { value: longitudinalLines },
            uGridW: { value: gridWidth },
            uRungSp: { value: gridLength / rungDensity },
            uBow: { value: bowHeight },
            uHeroCol: { value: new THREE.Color(HERO_COLOR) },
            uCore: { value: new THREE.Color(COL_CORE) },
            uMid: { value: new THREE.Color(COL_MID) },
            uDeep: { value: new THREE.Color(COL_DEEP) },
          },
          vertexShader,
          fragmentShader,
          transparent: true,
          depthTest: false,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
        const U = material.uniforms;

        const points = new THREE.Points(geom, material);
        points.frustumCulled = false;
        scene.add(points);

        const composer = new EffectComposer(renderer);
        composer.addPass(new RenderPass(scene, camera));
        const bloom = new UnrealBloomPass(
          new THREE.Vector2(1, 1), bloomStrength, bloomRadius, bloomThresh
        );
        composer.addPass(bloom);
        composer.addPass(new OutputPass());

        /* ---------- grids: two planes, two slightly-offset VPs ----------
         * Each plane's pitch/yaw is derived from where its vanishing point
         * should land on screen — recomputed on resize (yaw is aspect-bound). */
        function updateMats() {
          const w = stickyEl.clientWidth || window.innerWidth;
          const h = stickyEl.clientHeight || window.innerHeight;
          const aspect = w / h;
          camera.aspect = aspect;
          camera.updateProjectionMatrix();
          const tanA = Math.tan((FOV * Math.PI) / 360);
          U.uPlaneHalf.value.set(planeDist * tanA * aspect, planeDist * tanA);
          const mat = (vx, vy, bandY) => {
            const pitch =
              Math.atan((0.5 - vy) * 2 * tanA) +
              ((gridTilt * Math.PI) / 180) * Math.sign(0.5 - vy);
            const yaw = Math.atan(-(vx - 0.5) * 2 * tanA * aspect);
            const m = new THREE.Matrix4()
              .makeRotationY(yaw)
              .multiply(new THREE.Matrix4().makeRotationX(pitch));
            m.setPosition(0, bandY, 0);
            return m;
          };
          U.uMatA.value.copy(mat(vpBottomX, vpBottomY, -voidBandHeight));
          U.uMatB.value.copy(mat(vpTopX, vpTopY, voidBandHeight));
        }

        function resize() {
          const w = stickyEl.clientWidth || window.innerWidth;
          const h = stickyEl.clientHeight || window.innerHeight;
          renderer.setSize(w, h, false);
          composer.setSize(w, h);
          bloom.setSize(w, h);
          updateMats();
          if (flat) renderStatic();
        }

        /* ---------- static render (reduced motion) ---------- */
        function renderStatic() {
          U.uSplit.value = 1;
          U.uMorph.value = 1;
          U.uTravel.value = 7;
          U.uTime.value = 2;
          composer.render();
        }

        resize();
        window.addEventListener("resize", resize);

        if (flat) {
          renderStatic();
        } else {
          /* ---------- scroll progress (GSAP ScrollTrigger, scrub) ---------- */
          let pTarget = 0;
          if (window.gsap && window.ScrollTrigger) {
            gsap.registerPlugin(ScrollTrigger);
            ScrollTrigger.create({
              trigger: sectionEl,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
              onUpdate: (self) => { pTarget = self.progress; },
            });
          } else {
            // CDN-blocked fallback: same mapping, computed by hand
            const upd = () => {
              const r = sectionEl.getBoundingClientRect();
              const total = r.height - window.innerHeight;
              pTarget = clamp01(total > 0 ? -r.top / total : 0);
            };
            window.addEventListener("scroll", upd, { passive: true });
            upd();
          }

          /* ---------- pointer parallax (damped, max ~1.5°) ---------- */
          const TILT = (1.5 * Math.PI) / 180;
          let px = 0, py = 0, parX = 0, parY = 0;
          window.addEventListener("pointermove", (e) => {
            px = e.clientX / window.innerWidth - 0.5;
            py = e.clientY / window.innerHeight - 0.5;
          });

          /* ---------- render loop ---------- */
          const clock = new THREE.Clock();
          const footerEl = document.getElementById("footer");
          let p = 0, lastSY = window.scrollY, velSm = 0, speedBoost = 0;
          let flowPhase = 0, travel = 0, simTime = 0;
          let running = false, rafId = 0, warmed = false;
          let diveOn = false, lastCOp = -1, lastBOp = -1;
          let frames = 0, acc = 0, qTier = 0;
          const ROLL = (cameraRoll * Math.PI) / 180;

          function frame() {
            const dt = Math.min(clock.getDelta(), 0.05);
            simTime += dt;

            // GLOBAL scroll velocity (page-wide, same scale as the old
            // progress-based estimate) so the corridor reacts to scroll
            // everywhere — past the pin and behind the footer too
            const sy = window.scrollY;
            const velRaw = dt > 0
              ? (sy - lastSY) / (dt * window.innerHeight * SCROLL_RUNWAY_VH)
              : 0;
            lastSY = sy;
            // SIGNED velocity: scrolling down drives the grid toward the
            // camera, scrolling up pulls it back the other way
            velSm += (velRaw - velSm) * Math.min(1, dt * 6);
            p += (pTarget - p) * Math.min(1, dt * 7);

            // phases
            const split = easeC(lin(p, PH_SPLIT[0], PH_SPLIT[1]));
            const morph = easeC(lin(p, PH_MORPH[0], PH_MORPH[1]));
            U.uSplit.value = split;
            U.uMorph.value = morph;

            // ∞ ember flow freezes as the unzip begins (strands hold still)
            const flowK = 1 - lin(p, PH_SPLIT[0], PH_SPLIT[0] + 0.05);
            flowPhase += dt * FLOW_SPEED * flowK;
            U.uFlowPhase.value = flowPhase;

            // travel: idle forward drift + SIGNED scroll boost with smooth
            // decay — down speeds ahead, up rewinds the corridor
            const targetBoost = Math.max(
              -maxBoost, Math.min(maxBoost, velSm * scrollSpeedGain)
            );
            if (Math.abs(targetBoost) > Math.abs(speedBoost))
              speedBoost += (targetBoost - speedBoost) * Math.min(1, dt * 9);
            else speedBoost *= Math.exp(-dt * momentumDecay);
            travel = (travel + dt * (baseIdleSpeed + speedBoost)) % gridLength;
            U.uTravel.value = travel;
            U.uTime.value = simTime;

            // camera: roll + parallax ease in with the morph (∞ stays a flat match)
            parX += (px - parX) * Math.min(1, dt * 3);
            parY += (py - parY) * Math.min(1, dt * 3);
            camera.rotation.z = ROLL * morph;
            camera.rotation.y = -parX * TILT * morph;
            camera.rotation.x = -parY * TILT * morph;

            // layer fades + hero canvas handoff; the dive canvas eases down
            // (never off) as the footer scrolls in over the fixed field
            const fr = footerEl.getBoundingClientRect();
            const fOver = clamp01((window.innerHeight - fr.top) / window.innerHeight);
            const cOp =
              lin(p, CANVAS_FADE[0], CANVAS_FADE[1]) * (1 - footerDim * fOver);
            if (Math.abs(cOp - lastCOp) > 0.005) {
              renderer.domElement.style.opacity = cOp.toFixed(3);
              lastCOp = cOp;
            }
            const bOp = lin(p, BG_FADE[0], BG_FADE[1]);
            if (Math.abs(bOp - lastBOp) > 0.005) {
              bgEl.style.opacity = bOp.toFixed(3);
              vigEl.style.opacity = bOp.toFixed(3);
              lastBOp = bOp;
            }
            const dive = p > DIVE_AT;
            if (dive !== diveOn) {
              document.body.classList.toggle("cc-dive", dive);
              diveOn = dive;
            }

            updateText(p);

            // skip GPU work while resting at the hero (canvas is invisible)
            if (p > 0.0015 || !warmed) {
              composer.render();
              warmed = true;
              // adaptive quality: drop particles before dropping frames
              acc += dt; frames++;
              if (frames === 90) {
                const fps = frames / acc;
                if (fps < 45 && qTier < 2) {
                  qTier++;
                  geom.setDrawRange(0, Math.floor(N * [1, 0.65, 0.42][qTier]));
                }
                frames = 0; acc = 0;
              }
            }
            if (running) rafId = requestAnimationFrame(frame);
          }

          function start() {
            if (running) return;
            running = true;
            clock.getDelta();
            rafId = requestAnimationFrame(frame);
          }
          function stop() {
            running = false;
            cancelAnimationFrame(rafId);
          }

          // the field is fixed behind the whole page, so the loop runs for
          // the document's lifetime (GPU work is still skipped while resting
          // at the hero) and only pauses with the tab
          start();
          document.addEventListener("visibilitychange", () => {
            document.hidden ? stop() : start();
          });
        }
      }
