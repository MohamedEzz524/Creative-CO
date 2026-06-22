import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Creative & Co — Digital Creative Studio",
    template: "%s — Creative & Co",
  },
  description:
    "Creative & Co — a digital creative studio. Marketing site and Kiwe Bank case study.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Import map for the home hero's Three.js modules. The unpkg
            examples/jsm addons (EffectComposer, UnrealBloomPass, …) import the
            bare specifier "three" internally, which needs this map. Must be in
            <head>, before any module script. Unused by the other two pages. */}
        <script
          type="importmap"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              imports: {
                three: "https://unpkg.com/three@0.161.0/build/three.module.js",
                "three/addons/": "https://unpkg.com/three@0.161.0/examples/jsm/",
              },
            }),
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,600;0,700;0,800;0,900&family=Urbanist:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
        {/* Progressive-enhancement gate: matches the original inline head
            script so [data-reveal] elements start hidden only when JS runs. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('has-js')",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
