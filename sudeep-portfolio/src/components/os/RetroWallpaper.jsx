/**
 * RetroWallpaper — Renders the exact retro 70s/80s vertical pill stripe
 * backdrop seen in the user's reference image, using scalable SVG.
 * Colors: Coral (#DE573F), Teal (#64979D), Mustard (#E9A737), Sage (#739B7A)
 * with thick dark espresso outlines (#281A14).
 */
export default function RetroWallpaper({ crtScanlines = false }) {
  return (
    <div className="retro-wallpaper-wrap" aria-hidden="true">
      {/* Background SVG matching reference image pill stripes */}
      <svg
        className="retro-wallpaper-svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="retro-paper-noise" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.04 0" />
            <feComposite in2="SourceGraphic" in="gl" operator="over" />
          </filter>
        </defs>

        {/* Outer dark slate canvas frame */}
        <rect width="1440" height="900" fill="#242E35" />

        {/* Outer curved frame enclosing the retro stripes */}
        <rect
          x="32"
          y="28"
          width="1376"
          height="844"
          rx="28"
          ry="28"
          fill="#313D46"
          stroke="#1E252B"
          strokeWidth="6"
        />

        {/* Inner backdrop area for stripes */}
        <g clipPath="url(#wallpaper-clip)">
          <clipPath id="wallpaper-clip">
            <rect x="36" y="32" width="1368" height="836" rx="24" ry="24" />
          </clipPath>

          {/* Canvas base background */}
          <rect x="36" y="32" width="1368" height="836" fill="#F4EBD8" />

          {/* Alternating Retro Pillars / Stripes matching the reference picture */}
          {/* Pillar 1: Coral Red (Leftmost) */}
          <path
            d="M 36 32 L 36 868 L 195 868 C 195 868 205 600 200 440 C 195 280 185 32 185 32 Z"
            fill="#DE573F"
            stroke="#281A14"
            strokeWidth="5"
          />

          {/* Pillar 2: Dusty Teal Pillar */}
          <path
            d="M 230 110 C 230 70 245 40 280 40 C 315 40 330 70 330 110 L 340 868 L 220 868 Z"
            fill="#64979D"
            stroke="#281A14"
            strokeWidth="5"
          />

          {/* Pillar 3: Golden Mustard Yellow */}
          <path
            d="M 390 140 C 385 70 410 32 465 32 C 520 32 540 70 535 140 L 525 868 L 380 868 Z"
            fill="#E9A737"
            stroke="#281A14"
            strokeWidth="5"
          />

          {/* Pillar 4: Muted Sage Olive Green */}
          <path
            d="M 590 100 C 585 50 615 32 660 32 C 705 32 730 50 725 100 L 715 868 L 580 868 Z"
            fill="#739B7A"
            stroke="#281A14"
            strokeWidth="5"
          />

          {/* Pillar 5: Warm Coral Column */}
          <path
            d="M 780 120 C 775 60 805 32 855 32 C 905 32 930 60 925 120 L 920 868 L 770 868 Z"
            fill="#DE573F"
            stroke="#281A14"
            strokeWidth="5"
          />

          {/* Pillar 6: Dusty Teal Pillar */}
          <path
            d="M 975 90 C 970 45 995 32 1045 32 C 1095 32 1120 45 1115 90 L 1105 868 L 965 868 Z"
            fill="#64979D"
            stroke="#281A14"
            strokeWidth="5"
          />

          {/* Pillar 7: Golden Mustard (Right side) */}
          <path
            d="M 1160 110 C 1155 60 1185 32 1235 32 C 1285 32 1315 60 1310 110 L 1300 868 L 1150 868 Z"
            fill="#E9A737"
            stroke="#281A14"
            strokeWidth="5"
          />

          {/* Pillar 8: Coral Red (Far Right Edge) */}
          <path
            d="M 1350 32 L 1404 32 L 1404 868 L 1340 868 C 1340 868 1355 500 1350 32 Z"
            fill="#DE573F"
            stroke="#281A14"
            strokeWidth="5"
          />

          {/* Subtle warm grain vignette */}
          <rect
            x="36"
            y="32"
            width="1368"
            height="836"
            fill="#281A14"
            opacity="0.04"
          />
        </g>
      </svg>

      {/* Optional CRT scanline & curvature raster overlay */}
      {crtScanlines && <div className="crt-scanline-overlay" />}
    </div>
  );
}
