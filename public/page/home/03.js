      import * as THREE from "https://unpkg.com/three@0.161.0/build/three.module.js";
      import { EffectComposer } from "https://unpkg.com/three@0.161.0/examples/jsm/postprocessing/EffectComposer.js";
      import { RenderPass } from "https://unpkg.com/three@0.161.0/examples/jsm/postprocessing/RenderPass.js";
      import { UnrealBloomPass } from "https://unpkg.com/three@0.161.0/examples/jsm/postprocessing/UnrealBloomPass.js";
      import { OutputPass } from "https://unpkg.com/three@0.161.0/examples/jsm/postprocessing/OutputPass.js";

      /* ============================================================
       *  TWEAKABLE CONSTANTS
       * ========================================================== */
      const PARTICLE_COUNT = 18000;   // total sparks
      const FLOW_SPEED     = 0.02;     // loops along path per second (calm)
      const BLOOM_STRENGTH = 0.8;      // glow intensity (toned down)

      // colour stops along each particle — pure, saturated #F07822 throughout
      const COLOR_CORE  = "#F07822";   // no cream highlight -> stays saturated
      const COLOR_MID   = "#F07822";   // dominant brand orange
      const COLOR_OUTER = "#F07822";   // same across the whole stream

      // secondary look/feel knobs
      const CORE_WIDTH    = 0.03;      // brightness falloff width (design units)
      const CORE_SIGMA    = 0.013;     // tight spread along spline core
      const STRAY_SIGMA   = 0.06;      // wider spread for drifting embers
      const STRAY_RATIO   = 0.16;      // fraction of particles that scatter wide
      const NOISE_SCALE   = 3.5;       // turbulence frequency
      const NOISE_SPEED   = 0.15;      // turbulence drift speed
      const NOISE_AMP     = 0.013;     // turbulence displacement (design units)
      const BLOOM_RADIUS  = 0.55;
      const BLOOM_THRESH  = 0.1;       // bloom only the hottest -> keeps hue saturated
      const SAMPLES       = 256;       // baked points per spline path

      /* ============================================================
       *  COMPOSITION
       *  SHAPE B (live hero): one tilted infinity / figure-eight,
       *  oversized so both lobes are cropped by the screen edges.
       *  SHAPE A (preloader brand mark): a small, upright, centered ∞.
       *  Both use the SAME parametrisation, so texel i of A morphs to
       *  texel i of B — the self-crossing tracks between the two shapes.
       *  Design space x:[0..1] right, y:[0..1] up. Curves are CLOSED so
       *  the ember flow loops seamlessly for any duration.
       * ========================================================== */
      const INF_CENTER   = [0.57, 0.36]; // hero self-crossing (x right, y up)
      const INF_SCALE    = [0.66, 0.60]; // half-width / half-height
      const INF_TILT_DEG = 34;           // diagonal tilt, bottom-left -> top-right
      const INF_CTRL_PTS = 96;           // control points along the curve

      /* ---- PRELOADER tweakables ---- */
      const IGNITE_DURATION  = 0.4;  // s — white-hot bloom flash at the center
      const DRAW_DURATION    = 1.2;  // s — comet traces the full ∞
      const MIN_DISPLAY_TIME = 1.5;  // s — never flicker on fast loads
      const RELEASE_DURATION = 1.8;  // s — A -> B unspool (smooth ease-in-out)
      const SETTLE_DURATION  = 0.4;  // s — relax to resting hero values
      // SHAPE A — brand mark shown while loading (∞ loop size / position)
      const LOADER_CENTER   = [0.5, 0.5]; // centered on screen
      const LOADER_SCALE    = [0.22, 0.20];
      const LOADER_TILT_DEG = 0;          // upright

      // figure-eight (Gerono lemniscate) -> closed Catmull-Rom curve
      function buildInfinityCurve(center, scale, tiltDeg) {
        const [cx, cy] = center;
        const [sx, sy] = scale;
        const th = (tiltDeg * Math.PI) / 180;
        const c = Math.cos(th), s = Math.sin(th);
        const pts = [];
        for (let i = 0; i < INF_CTRL_PTS; i++) {
          const t = (i / INF_CTRL_PTS) * Math.PI * 2;
          const bx = Math.cos(t);
          const by = Math.sin(2 * t) * 0.5;
          const X = bx * sx, Y = by * sy;
          pts.push(
            new THREE.Vector3(cx + X * c - Y * s, cy + X * s + Y * c, 0)
          );
        }
        return new THREE.CatmullRomCurve3(pts, true, "centripetal");
      }

      const curveB = buildInfinityCurve(INF_CENTER, INF_SCALE, INF_TILT_DEG);
      const curveA = buildInfinityCurve(LOADER_CENTER, LOADER_SCALE, LOADER_TILT_DEG);
      const PATH_COUNT = 1;

      const stage = document.getElementById("stage");
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      /* ---------- renderer / canvas ---------- */
      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(pixelRatio);
      renderer.setClearColor(0x000000, 0); // transparent — section bg shows through

      const canvas = renderer.domElement;
      Object.assign(canvas.style, {
        position: "absolute",
        inset: "0",
        width: "100%",
        height: "100%",
        zIndex: "0",
        pointerEvents: "none",
        display: "block",
      });
      // mount as the FIRST child of the hero container, behind all content.
      // The void module relocates this canvas into the fixed #cc-field when
      // the live (non-flat) experience boots — the class is its handle.
      canvas.classList.add("cc-hero-layer");
      stage.insertBefore(canvas, stage.firstChild);

      /* ---------- scene / camera (design space 0..1) ---------- */
      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(0, 1, 1, 0, -10, 10);
      camera.position.z = 1;

      /* ---------- bake each shape into a float texture ----------
       *  texel = (pos.x, pos.y, normal.x, normal.y). A and B share the
       *  exact sampling so the shader can mix them by uMorph.            */
      function bakeCurve(curve) {
        const data = new Float32Array(SAMPLES * 4);
        for (let i = 0; i < SAMPLES; i++) {
          const u = i / SAMPLES; // closed loop: texel SAMPLES wraps back to 0
          const pt = curve.getPointAt(u);
          const tan = curve.getTangentAt(u);
          data[i * 4 + 0] = pt.x;
          data[i * 4 + 1] = pt.y;
          data[i * 4 + 2] = -tan.y; // perpendicular (normal) x
          data[i * 4 + 3] = tan.x;  // perpendicular (normal) y
        }
        const tex = new THREE.DataTexture(
          data, SAMPLES, 1, THREE.RGBAFormat, THREE.FloatType
        );
        tex.minFilter = THREE.NearestFilter;
        tex.magFilter = THREE.NearestFilter;
        tex.needsUpdate = true;
        return tex;
      }
      const pathTexA = bakeCurve(curveA); // SHAPE A — loader brand ∞
      const pathTexB = bakeCurve(curveB); // SHAPE B — live hero arcs

      /* ---------- particle attributes ---------- */
      const positions = new Float32Array(PARTICLE_COUNT * 3); // unused, required
      const aPath   = new Float32Array(PARTICLE_COUNT);
      const aT0     = new Float32Array(PARTICLE_COUNT);
      const aOffset = new Float32Array(PARTICLE_COUNT);
      const aSize   = new Float32Array(PARTICLE_COUNT);
      const aSeed   = new Float32Array(PARTICLE_COUNT);

      const gauss = () => {
        let u = 0, v = 0;
        while (u === 0) u = Math.random();
        while (v === 0) v = Math.random();
        return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
      };

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        aPath[i] = 0; // single shared path (both shapes live in row 0)
        aT0[i] = Math.random();
        const sigma = Math.random() < STRAY_RATIO ? STRAY_SIGMA : CORE_SIGMA;
        aOffset[i] = gauss() * sigma;
        aSize[i] = 1.4 + Math.random() * Math.random() * 3.4; // mostly small
        aSeed[i] = Math.random() * 100.0;
      }

      const geom = new THREE.BufferGeometry();
      geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geom.setAttribute("aPath",   new THREE.BufferAttribute(aPath, 1));
      geom.setAttribute("aT0",     new THREE.BufferAttribute(aT0, 1));
      geom.setAttribute("aOffset", new THREE.BufferAttribute(aOffset, 1));
      geom.setAttribute("aSize",   new THREE.BufferAttribute(aSize, 1));
      geom.setAttribute("aSeed",   new THREE.BufferAttribute(aSeed, 1));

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
        attribute float aPath;
        attribute float aT0;
        attribute float aOffset;
        attribute float aSize;
        attribute float aSeed;

        uniform float uTime;
        uniform float uFlowPhase;      // accumulated flow position (jump-free)
        uniform float uPixelRatio;
        uniform float uCoreWidth;
        uniform float uNoiseScale;
        uniform float uNoiseSpeed;
        uniform float uNoiseAmp;
        uniform float uSamples;
        uniform float uPathCount;
        uniform sampler2D uPathTexA;   // SHAPE A — loader brand ∞
        uniform sampler2D uPathTexB;   // SHAPE B — live hero arcs
        uniform float uMorph;          // 0 = A, 1 = B
        uniform float uDraw;           // 0..1 reveal head (1 = fully drawn / live)
        uniform float uComet;          // comet-head brightness (0 in live)
        uniform float uPreBright;      // overall preloader brightness (1 in live)
        uniform vec3 uColorCore;
        uniform vec3 uColorMid;
        uniform vec3 uColorOuter;
        uniform vec2 uMouse;           // pointer in design space (0..1)
        uniform vec2 uMouseVel;        // eased pointer velocity (momentum)
        uniform float uMouseStrength;  // 0 = none, eased on hover

        varying vec3 vColor;
        varying float vAlpha;

        ${SNOISE}

        vec4 samplePath(sampler2D tex, float t, float path){
          float fx = t * uSamples;          // closed loop across uSamples texels
          float i0 = floor(fx);
          float fr = fx - i0;
          float a = mod(i0, uSamples);
          float b = mod(i0 + 1.0, uSamples);
          float vv = (path + 0.5) / uPathCount;
          vec4 s0 = texture2D(tex, vec2((a + 0.5) / uSamples, vv));
          vec4 s1 = texture2D(tex, vec2((b + 0.5) / uSamples, vv));
          return mix(s0, s1, fr);
        }

        void main(){
          float t = fract(aT0 + uFlowPhase);

          // morph SHAPE A -> SHAPE B (shared parametrisation = clean unspool)
          vec4 sA = samplePath(uPathTexA, t, aPath);
          vec4 sB = samplePath(uPathTexB, t, aPath);
          vec4 s = mix(sA, sB, uMorph);
          vec2 pos = s.xy;
          vec2 nrm = normalize(s.zw + 1e-6);
          pos += nrm * aOffset;

          // organic turbulence drift
          float n1 = snoise(vec3(pos * uNoiseScale, uTime * uNoiseSpeed + aSeed));
          float n2 = snoise(vec3(pos * uNoiseScale + 31.4, uTime * uNoiseSpeed + aSeed));
          pos += vec2(n1, n2) * uNoiseAmp;

          // momentum wake — particles drift along the pointer's motion and
          // ease back; no displacement when it's still, so there's no void.
          vec2 toM = pos - uMouse;
          float md = length(toM);
          float fall = exp(-(md * md) / (0.18 * 0.18)) * uMouseStrength;
          pos += uMouseVel * fall * 0.05;                       // drag with motion
          vec2 tang = vec2(-toM.y, toM.x) / (md + 1e-4);
          pos += tang * fall * length(uMouseVel) * 0.018;       // soft curl/swirl

          // brightness: tight & hot along the core, faint & sparse outward
          float b = exp(-pow(aOffset / uCoreWidth, 2.0));
          vec3 col = mix(uColorOuter, uColorMid, smoothstep(0.0, 0.55, b));
          col = mix(col, uColorCore, smoothstep(0.7, 1.0, b)); // tint only hottest cores

          // ---- preloader draw / comet (drawT 0 == center crossing) ----
          float drawT = fract(aT0 - 0.25);
          float revealed = uDraw >= 1.0 ? 1.0 : step(drawT, uDraw);
          float head = max(uDraw - drawT, 0.0);
          float comet = uComet * exp(-(head * head) / (0.045 * 0.045));
          col = mix(col, uColorCore, clamp(comet, 0.0, 1.0)); // whiten the head
          vColor = col;

          float shim = 0.72 + 0.28 * snoise(vec3(pos * 2.0, uTime * 0.6 + aSeed));
          vAlpha = (b * shim * uPreBright + comet * b) * revealed;

          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 0.0, 1.0);
          gl_PointSize = aSize * uPixelRatio * (0.6 + 0.6 * b) * (1.0 + comet * 0.8);
        }`;

      const fragmentShader = `
        varying vec3 vColor;
        varying float vAlpha;
        void main(){
          vec2 c = gl_PointCoord - 0.5;
          float d = dot(c, c);
          float a = exp(-d * 9.0) * vAlpha; // soft, round, blurred spark
          if (a < 0.003) discard;
          gl_FragColor = vec4(vColor, a);   // additive: rgb scaled by a
        }`;

      const material = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uFlowPhase: { value: 0 },
          uPixelRatio: { value: pixelRatio },
          uCoreWidth: { value: CORE_WIDTH },
          uNoiseScale: { value: NOISE_SCALE },
          uNoiseSpeed: { value: NOISE_SPEED },
          uNoiseAmp: { value: NOISE_AMP },
          uSamples: { value: SAMPLES },
          uPathCount: { value: PATH_COUNT },
          uPathTexA: { value: pathTexA },
          uPathTexB: { value: pathTexB },
          uMorph: { value: 0 },      // start as SHAPE A (loader ∞)
          uDraw: { value: 0 },       // nothing drawn yet
          uComet: { value: 0 },
          uPreBright: { value: 0.15 },
          uMouse: { value: new THREE.Vector2(-1, -1) }, // offscreen until hover
          uMouseVel: { value: new THREE.Vector2(0, 0) },
          uMouseStrength: { value: 0 },
          uColorCore: { value: new THREE.Color(COLOR_CORE) },
          uColorMid: { value: new THREE.Color(COLOR_MID) },
          uColorOuter: { value: new THREE.Color(COLOR_OUTER) },
        },
        vertexShader,
        fragmentShader,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });

      const points = new THREE.Points(geom, material);
      points.frustumCulled = false;
      scene.add(points);

      /* ---------- post-processing (bloom) ---------- */
      const composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      const bloom = new UnrealBloomPass(
        new THREE.Vector2(1, 1), BLOOM_STRENGTH, BLOOM_RADIUS, BLOOM_THRESH
      );
      composer.addPass(bloom);
      composer.addPass(new OutputPass());

      /* ---------- sizing ---------- */
      function resize() {
        const w = stage.clientWidth || window.innerWidth;
        const h = stage.clientHeight || window.innerHeight;
        renderer.setSize(w, h, false);
        composer.setSize(w, h);
        bloom.setSize(w, h);
      }
      resize();
      window.addEventListener("resize", resize);

      /* ============================================================
       *  PRELOADER — reuses the SAME particle system above. It only
       *  animates the morph / draw / brightness uniforms, then hands
       *  off into the live hero (uMorph=1, uDraw=1, uComet=0, full
       *  brightness) with no visible swap.
       * ========================================================== */
      const U = material.uniforms;
      const clamp01 = (x) => Math.min(1, Math.max(0, x));
      const easeInOut = (k) =>
        k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      // smooth, high-end deceleration (no overshoot) for the unspool
      const easeInOutQuint = (k) =>
        k < 0.5 ? 16 * k * k * k * k * k : 1 - Math.pow(-2 * k + 2, 5) / 2;

      /* load progress drives the brightness ramp + the exit from CHARGE */
      let pageLoaded = false;
      window.addEventListener("load", () => { pageLoaded = true; });
      const imgs = Array.from(document.images);
      let imgDone = 0;
      imgs.forEach((im) => {
        if (im.complete) imgDone++;
        else {
          im.addEventListener("load", () => imgDone++);
          im.addEventListener("error", () => imgDone++);
        }
      });
      function loadProgress() {
        if (pageLoaded) return 1;
        const imgFrac = imgs.length ? imgDone / imgs.length : 1;
        const timeFrac = clamp01(simTime / (MIN_DISPLAY_TIME + 1.0)) * 0.95;
        return clamp01(Math.max(imgFrac * 0.85, timeFrac));
      }

      /* ---------- stats count-up (raise from 0) ---------- */
      const numEls = Array.from(document.querySelectorAll(".stat .num"));
      const numMeta = numEls.map((el) => {
        const raw = el.textContent.trim();
        const m = raw.replace(/,/g, "").match(/^([\d.]+)(.*)$/);
        const numStr = m ? m[1] : "0";
        const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
        return {
          el,
          target: parseFloat(numStr) || 0,
          decimals,
          suffix: m ? m[2] : "",
          comma: raw.includes(","),
          raw,
        };
      });
      function fmtNum(n, meta) {
        const s = meta.comma
          ? n.toLocaleString("en-US", {
              minimumFractionDigits: meta.decimals,
              maximumFractionDigits: meta.decimals,
            })
          : n.toFixed(meta.decimals);
        return s + meta.suffix;
      }
      let statsKicked = false;
      function kickStats() {
        if (statsKicked) return;
        statsKicked = true;
        if (reduceMotion) {
          numMeta.forEach((m) => (m.el.textContent = m.raw));
          return;
        }
        const DUR = 1600;
        numMeta.forEach((meta, i) => {
          meta.el.textContent = fmtNum(0, meta);
          setTimeout(() => {
            let startTs = null;
            const tick = (ts) => {
              if (startTs === null) startTs = ts;
              const k = Math.min(1, (ts - startTs) / DUR);
              const e = 1 - Math.pow(1 - k, 3); // easeOutCubic
              meta.el.textContent = fmtNum(meta.target * e, meta);
              if (k < 1) requestAnimationFrame(tick);
              else meta.el.textContent = meta.raw; // restore exact original
            };
            requestAnimationFrame(tick);
          }, 540 + i * 100); // line up with the .stat cascade delays
        });
      }

      let contentRevealed = false;
      function revealContent() {
        if (contentRevealed) return;
        contentRevealed = true;
        document.body.classList.add("cc-ready"); // cascade in nav, hero, UI
        kickStats();
      }

      let phase = "ignite";
      let curFlow = 0; // current flow speed (ramps from 0 -> FLOW_SPEED)
      let drawStart = 0, releaseStart = 0, settleStart = 0;

      function updatePreloader(dt) {
        if (phase === "live") return;

        if (phase === "ignite") {
          // black screen -> one white-hot bloom at the center crossing
          const k = clamp01(simTime / IGNITE_DURATION);
          U.uDraw.value = k * 0.02;                    // tiny center seed
          U.uComet.value = 2.6 * Math.sin(k * Math.PI); // flash up then ease off
          U.uPreBright.value = 0.15 + 0.2 * k;
          U.uNoiseAmp.value = NOISE_AMP * 0.4;
          curFlow = 0;
          if (k >= 1) { phase = "draw"; drawStart = simTime; }

        } else if (phase === "draw") {
          // the point accelerates and traces the full ∞, leaving a comet trail
          const k = clamp01((simTime - drawStart) / DRAW_DURATION);
          U.uDraw.value = 0.02 + easeInOut(k) * 0.98;
          U.uComet.value = 1.25;
          U.uPreBright.value = 0.45;
          U.uNoiseAmp.value = NOISE_AMP * 0.4;
          curFlow = 0;
          if (k >= 1) { phase = "charge"; }

        } else if (phase === "charge") {
          // circulate around both loops; brightness ramps with load progress
          U.uDraw.value = 1.0;
          U.uComet.value = 0.0;
          curFlow = Math.min(FLOW_SPEED, curFlow + (dt * FLOW_SPEED) / 0.6);
          U.uPreBright.value = 0.3 + 0.7 * loadProgress(); // dim 0% -> lit 100%
          U.uNoiseAmp.value = NOISE_AMP * 1.5;             // extra shimmer
          if (pageLoaded && simTime >= MIN_DISPLAY_TIME) {
            phase = "release"; releaseStart = simTime;
          }

        } else if (phase === "release") {
          // unspool: loops open and stretch into the hero arcs, center locked
          const k = clamp01((simTime - releaseStart) / RELEASE_DURATION);
          U.uMorph.value = easeInOutQuint(k);
          U.uPreBright.value = 1.0;
          curFlow = FLOW_SPEED;
          if (k >= 1) {
            U.uMorph.value = 1.0;
            phase = "settle"; settleStart = simTime;
            revealContent();
          }

        } else if (phase === "settle") {
          // relax turbulence to resting hero values, then go fully live
          const k = clamp01((simTime - settleStart) / SETTLE_DURATION);
          U.uMorph.value = 1.0;
          U.uNoiseAmp.value = NOISE_AMP * (1.5 + (1.0 - 1.5) * k);
          if (k >= 1) { U.uNoiseAmp.value = NOISE_AMP; phase = "live"; }
        }
      }

      /* ---------- pointer parallax + particle interaction ---------- */
      const heroEl = document.querySelector(".hero");
      const cardEl = document.querySelector(".video-card");
      let ptrX = 0.5, ptrY = 0.5; // raw pointer target over the stage
      let mx = 0.5, my = 0.5;      // eased pointer position
      let velX = 0, velY = 0;      // eased pointer velocity (momentum)
      let parX = 0, parY = 0;      // eased parallax, centered (-0.5..0.5)
      let mouseTarget = 0;          // hover-strength target

      if (!reduceMotion) {
        stage.addEventListener("pointermove", (e) => {
          const r = stage.getBoundingClientRect();
          ptrX = (e.clientX - r.left) / r.width;
          ptrY = (e.clientY - r.top) / r.height;
          mouseTarget = 1;
        });
        stage.addEventListener("pointerleave", () => {
          ptrX = 0.5; ptrY = 0.5; // ease back to center
          mouseTarget = 0;
        });
      }

      function updateInteraction(dt) {
        const step = Math.max(dt, 1e-3);

        // smooth the pointer, then derive a velocity with momentum (decay)
        const fp = Math.min(1, dt * 8);
        const nmx = mx + (ptrX - mx) * fp;
        const nmy = my + (ptrY - my) * fp;
        const VMAX = 4.0; // clamp flicks (normalized / sec)
        let ivx = Math.max(-VMAX, Math.min(VMAX, (nmx - mx) / step));
        let ivy = Math.max(-VMAX, Math.min(VMAX, (nmy - my) / step));
        mx = nmx; my = nmy;
        const fv = Math.min(1, dt * 5); // lower = more lingering momentum
        velX += (ivx - velX) * fv;
        velY += (ivy - velY) * fv;

        // parallax — nav intentionally excluded; hero + card at two depths
        const followP = Math.min(1, dt * 5);
        parX += ((ptrX - 0.5) - parX) * followP;
        parY += ((ptrY - 0.5) - parY) * followP;
        if (heroEl)
          heroEl.style.translate =
            (-parX * 14).toFixed(2) + "px " + (-parY * 10).toFixed(2) + "px";
        if (cardEl)
          cardEl.style.translate =
            (-parX * 26).toFixed(2) + "px " + (-parY * 18).toFixed(2) + "px";

        U.uMouse.value.set(mx, 1.0 - my);   // design space (y up)
        U.uMouseVel.value.set(velX, -velY); // y flipped to match
        U.uMouseStrength.value +=
          (mouseTarget - U.uMouseStrength.value) * Math.min(1, dt * 4);
      }

      /* ---------- render loop (paused offscreen) ---------- */
      const clock = new THREE.Clock();
      let simTime = 0;
      let flowPhase = 0;
      let running = false;
      let rafId = 0;

      function frame() {
        const dt = Math.min(clock.getDelta(), 0.05); // cap resume spikes
        simTime += dt;
        updatePreloader(dt);
        updateInteraction(dt);
        flowPhase += dt * curFlow;
        U.uTime.value = simTime;
        U.uFlowPhase.value = flowPhase;
        composer.render();
        if (running) rafId = requestAnimationFrame(frame);
      }
      function start() {
        if (running) return;
        running = true;
        clock.getDelta(); // flush idle gap
        rafId = requestAnimationFrame(frame);
      }
      function stop() {
        running = false;
        cancelAnimationFrame(rafId);
      }

      if (reduceMotion) {
        // skip the long sequence: show the lit ∞, then settle instantly
        document.documentElement.classList.add("cc-noanim");
        U.uDraw.value = 1; U.uComet.value = 0; U.uPreBright.value = 1;
        U.uMorph.value = 0; U.uTime.value = 2.0; U.uFlowPhase.value = 0;
        phase = "live";
        composer.render(); // lit infinity
        setTimeout(() => {
          U.uMorph.value = 1.0; // instant unfold into the hero
          composer.render();
          revealContent();
        }, 200);
      } else {
        const io = new IntersectionObserver(
          (entries) => {
            for (const e of entries) e.isIntersecting ? start() : stop();
          },
          { threshold: 0 }
        );
        io.observe(stage);
        document.addEventListener("visibilitychange", () => {
          document.hidden ? stop() : start();
        });
      }
