/**
 * RetroWallpaper — "Sunset Horizon"
 *
 * A warm retro sunset landscape that grounds the entire OS.
 * Inspired by 70s/80s graphic posters, Japanese ukiyo-e horizon
 * layers, and classic synthwave sunset aesthetics — but rendered
 * in the warm analog palette of the portfolio.
 *
 * Layers (back to front):
 *   1. Sky gradient — cream → peach → dusty coral
 *   2. Dusk stars — barely-visible dots in the upper sky
 *   3. Golden sun disc with classic horizontal line cuts
 *   4. Sun warm atmospheric glow
 *   5. Rolling hills (4 layers, pale → dark, screen-print flat fills)
 *   6. Ground darkening gradient (desk-surface feel at bottom)
 *   7. Halftone dot texture + paper grain overlay
 *   8. Edge vignette
 *
 * Palette (harmonizes with OS coral/teal/mustard/sage theme):
 *   Sky:    #F5EEDB → #EDCFAA → #D4A07A → #C4826A
 *   Sun:    #F2D080 → #E9A737 → #D06830
 *   Hills:  #B4C2AD → #8CA690 → #6A8F86 → #485D50
 *   Ground: darkened via gradient overlay
 *   Ink:    #3D2B22
 */
export default function RetroWallpaper() {
  return (
    <div className="retro-wallpaper-wrap" aria-hidden="true">
      {/* ═══════════════════════════════════════════════════════════
          DESKTOP / LANDSCAPE (Full Bleed Edge-to-Edge)
          ═══════════════════════════════════════════════════════════ */}
      <svg
        className="retro-wallpaper-svg retro-wallpaper-svg--desktop"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* ── Sky gradient ── */}
          <linearGradient id="wp-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#F5EEDB" />
            <stop offset="22%"  stopColor="#F0DECA" />
            <stop offset="42%"  stopColor="#E8C8A6" />
            <stop offset="62%"  stopColor="#D9A882" />
            <stop offset="80%"  stopColor="#CB8E6E" />
            <stop offset="100%" stopColor="#BE7A5E" />
          </linearGradient>

          {/* ── Sun gradient (top-gold → mid-amber → bottom-sunset) ── */}
          <linearGradient id="wp-sun-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#F5D87A" />
            <stop offset="35%"  stopColor="#E9A737" />
            <stop offset="100%" stopColor="#D06830" />
          </linearGradient>

          {/* ── Sun disc mask: circle + horizontal line-cuts ──
               Lines get wider & closer together toward the bottom,
               creating the iconic 80s retro sunset look. */}
          <mask id="wp-sun-mask">
            <circle cx="720" cy="350" r="140" fill="white" />
            {/* Line cuts — black = transparent */}
            <rect x="520" y="318" width="400" height="3"  fill="black" />
            <rect x="520" y="334" width="400" height="4"  fill="black" />
            <rect x="520" y="349" width="400" height="5"  fill="black" />
            <rect x="520" y="364" width="400" height="6"  fill="black" />
            <rect x="520" y="378" width="400" height="7"  fill="black" />
            <rect x="520" y="393" width="400" height="9"  fill="black" />
            <rect x="520" y="410" width="400" height="11" fill="black" />
            <rect x="520" y="430" width="400" height="13" fill="black" />
          </mask>

          {/* ── Sun atmospheric glow ── */}
          <radialGradient id="wp-sun-glow" cx="720" cy="350" r="340"
            gradientUnits="userSpaceOnUse">
            <stop offset="0%"   stopColor="#E9A737" stopOpacity="0.30" />
            <stop offset="20%"  stopColor="#D8903A" stopOpacity="0.16" />
            <stop offset="50%"  stopColor="#C4826A" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#3D2B22" stopOpacity="0" />
          </radialGradient>

          {/* ── Bottom darkening (desk shelf feel) ── */}
          <linearGradient id="wp-bottom-dark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#1E1510" stopOpacity="0" />
            <stop offset="68%"  stopColor="#1E1510" stopOpacity="0" />
            <stop offset="88%"  stopColor="#1E1510" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#1E1510" stopOpacity="0.34" />
          </linearGradient>

          {/* ── Halftone dots (screen-print texture) ── */}
          <pattern id="wp-halftone" width="6" height="6"
            patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="0.7" fill="#3D2B22" opacity="0.04" />
          </pattern>

          {/* ── Paper grain stipple ── */}
          <pattern id="wp-grain" width="22" height="22"
            patternUnits="userSpaceOnUse">
            <circle cx="4"  cy="5"  r="0.5"  fill="#3D2B22" opacity="0.020" />
            <circle cx="12" cy="9"  r="0.4"  fill="#3D2B22" opacity="0.016" />
            <circle cx="8"  cy="16" r="0.55" fill="#3D2B22" opacity="0.018" />
            <circle cx="18" cy="4"  r="0.45" fill="#3D2B22" opacity="0.022" />
            <circle cx="15" cy="19" r="0.35" fill="#3D2B22" opacity="0.014" />
          </pattern>

          {/* ── Vignette (darker edges, luminous center) ── */}
          <radialGradient id="wp-vignette" cx="50%" cy="40%" r="70%">
            <stop offset="0%"   stopColor="#3D2B22" stopOpacity="0" />
            <stop offset="60%"  stopColor="#3D2B22" stopOpacity="0" />
            <stop offset="88%"  stopColor="#3D2B22" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#3D2B22" stopOpacity="0.16" />
          </radialGradient>

          {/* ── Left dock zone tint — subtle darkening where icons sit ── */}
          <linearGradient id="wp-left-dock" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"   stopColor="#1E1510" stopOpacity="0.32" />
            <stop offset="16%"  stopColor="#1E1510" stopOpacity="0.24" />
            <stop offset="24%"  stopColor="#1E1510" stopOpacity="0.10" />
            <stop offset="30%"  stopColor="#1E1510" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* ═══════════ SCENE ═══════════ */}

        {/* 1. Sky */}
        <rect width="1440" height="900" fill="url(#wp-sky)" />

        {/* 2. Dusk stars — barely visible, first stars of golden hour */}
        <g opacity="0.18">
          <circle cx="125"  cy="65"  r="1.4" fill="#FFFDF5" />
          <circle cx="340"  cy="115" r="1.0" fill="#FFFDF5" />
          <circle cx="88"   cy="175" r="1.1" fill="#FFFDF5" />
          <circle cx="1095" cy="55"  r="1.5" fill="#FFFDF5" />
          <circle cx="1280" cy="130" r="1.2" fill="#FFFDF5" />
          <circle cx="1350" cy="80"  r="1.0" fill="#FFFDF5" />
          <circle cx="540"  cy="90"  r="0.9" fill="#FFFDF5" />
          <circle cx="960"  cy="100" r="1.1" fill="#FFFDF5" />
          <circle cx="1180" cy="200" r="0.8" fill="#FFFDF5" />
          <circle cx="250"  cy="210" r="0.9" fill="#FFFDF5" />
        </g>

        {/* 3. Sun atmospheric glow (behind the disc — warm halo) */}
        <circle cx="720" cy="350" r="340"
          fill="url(#wp-sun-glow)"
          className="retro-wp-sun-glow" />

        {/* 4. Sun disc with retro line cuts */}
        <circle cx="720" cy="350" r="140"
          fill="url(#wp-sun-fill)"
          mask="url(#wp-sun-mask)" />

        {/* 5. Rolling Hills (back → front, light → dark)
             Layered like screen-print cutouts — flat fills, organic curves */}

        {/* Hill 1 — Pale sage-grey (farthest, atmospheric haze) */}
        <path
          d="M -10,490 C 140,420 320,375 520,400 C 720,425 880,365 1080,390 C 1260,412 1380,395 1450,415 L 1450,900 L -10,900 Z"
          fill="#B4C2AD"
          opacity="0.88"
        />

        {/* Hill 2 — Medium sage green */}
        <path
          d="M -10,545 C 120,480 280,435 480,460 C 680,485 840,420 1040,450 C 1220,475 1370,445 1450,475 L 1450,900 L -10,900 Z"
          fill="#8CA690"
        />

        {/* Hill 3 — Teal-sage blend (mirrors OS teal accent) */}
        <path
          d="M -10,600 C 160,555 380,520 600,540 C 820,560 980,510 1180,535 C 1340,555 1420,545 1450,555 L 1450,900 L -10,900 Z"
          fill="#6A8F86"
        />

        {/* Hill 4 — Dark olive (closest foreground) */}
        <path
          d="M -10,660 C 200,630 420,610 680,625 C 940,640 1160,615 1380,635 C 1430,638 1450,642 1450,645 L 1450,900 L -10,900 Z"
          fill="#485D50"
        />

        {/* 6. Bottom darkening — desk/ground shelf effect */}
        <rect width="1440" height="900" fill="url(#wp-bottom-dark)" pointerEvents="none" />

        {/* 7. Print textures (screen-printed analog feel) */}
        <rect width="1440" height="900" fill="url(#wp-halftone)" pointerEvents="none" />
        <rect width="1440" height="900" fill="url(#wp-grain)" pointerEvents="none" />

        {/* 8. Edge vignette */}
        <rect width="1440" height="900" fill="url(#wp-vignette)" pointerEvents="none" />

        {/* 9. Left dock zone tint — darkens the icon area for label readability */}
        <rect width="1440" height="900" fill="url(#wp-left-dock)" pointerEvents="none" />
      </svg>

      {/* ═══════════════════════════════════════════════════════════
          MOBILE / PORTRAIT
          ═══════════════════════════════════════════════════════════ */}
      <svg
        className="retro-wallpaper-svg retro-wallpaper-svg--mobile"
        viewBox="0 0 420 840"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Mobile sky */}
          <linearGradient id="wp-sky-m" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#F5EEDB" />
            <stop offset="30%"  stopColor="#EDCFAA" />
            <stop offset="55%"  stopColor="#D9A882" />
            <stop offset="80%"  stopColor="#CB8E6E" />
            <stop offset="100%" stopColor="#BE7A5E" />
          </linearGradient>

          {/* Mobile sun gradient */}
          <linearGradient id="wp-sun-fill-m" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#F5D87A" />
            <stop offset="35%"  stopColor="#E9A737" />
            <stop offset="100%" stopColor="#D06830" />
          </linearGradient>

          {/* Mobile sun mask */}
          <mask id="wp-sun-mask-m">
            <circle cx="210" cy="270" r="88" fill="white" />
            <rect x="90" y="252" width="240" height="3"  fill="black" />
            <rect x="90" y="264" width="240" height="3"  fill="black" />
            <rect x="90" y="275" width="240" height="4"  fill="black" />
            <rect x="90" y="286" width="240" height="5"  fill="black" />
            <rect x="90" y="297" width="240" height="6"  fill="black" />
            <rect x="90" y="310" width="240" height="7"  fill="black" />
            <rect x="90" y="324" width="240" height="9"  fill="black" />
          </mask>

          {/* Mobile sun glow */}
          <radialGradient id="wp-sun-glow-m" cx="210" cy="270" r="200"
            gradientUnits="userSpaceOnUse">
            <stop offset="0%"   stopColor="#E9A737" stopOpacity="0.25" />
            <stop offset="30%"  stopColor="#D8903A" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#3D2B22" stopOpacity="0" />
          </radialGradient>

          {/* Mobile bottom darkening */}
          <linearGradient id="wp-bottom-dark-m" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#1E1510" stopOpacity="0" />
            <stop offset="65%"  stopColor="#1E1510" stopOpacity="0" />
            <stop offset="90%"  stopColor="#1E1510" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#1E1510" stopOpacity="0.32" />
          </linearGradient>

          {/* Mobile vignette */}
          <radialGradient id="wp-vignette-m" cx="50%" cy="38%" r="68%">
            <stop offset="0%"   stopColor="#3D2B22" stopOpacity="0" />
            <stop offset="65%"  stopColor="#3D2B22" stopOpacity="0" />
            <stop offset="100%" stopColor="#3D2B22" stopOpacity="0.14" />
          </radialGradient>
        </defs>

        {/* Sky */}
        <rect width="420" height="840" fill="url(#wp-sky-m)" />

        {/* Dusk stars */}
        <g opacity="0.16">
          <circle cx="50"  cy="60"  r="1.2" fill="#FFFDF5" />
          <circle cx="180" cy="95"  r="0.9" fill="#FFFDF5" />
          <circle cx="350" cy="50"  r="1.3" fill="#FFFDF5" />
          <circle cx="310" cy="140" r="0.8" fill="#FFFDF5" />
          <circle cx="100" cy="170" r="1.0" fill="#FFFDF5" />
        </g>

        {/* Sun glow */}
        <circle cx="210" cy="270" r="200"
          fill="url(#wp-sun-glow-m)"
          className="retro-wp-sun-glow" />

        {/* Sun disc */}
        <circle cx="210" cy="270" r="88"
          fill="url(#wp-sun-fill-m)"
          mask="url(#wp-sun-mask-m)" />

        {/* Hill 1 — Pale sage */}
        <path
          d="M -5,400 C 80,350 160,330 240,350 C 320,370 380,345 430,365 L 430,840 L -5,840 Z"
          fill="#B4C2AD"
          opacity="0.88"
        />

        {/* Hill 2 — Medium sage */}
        <path
          d="M -5,455 C 60,420 150,395 240,415 C 330,435 390,410 430,430 L 430,840 L -5,840 Z"
          fill="#8CA690"
        />

        {/* Hill 3 — Teal-sage */}
        <path
          d="M -5,510 C 70,480 180,460 270,475 C 360,490 400,475 430,490 L 430,840 L -5,840 Z"
          fill="#6A8F86"
        />

        {/* Hill 4 — Dark olive */}
        <path
          d="M -5,570 C 100,548 200,540 300,550 C 380,558 420,555 430,560 L 430,840 L -5,840 Z"
          fill="#485D50"
        />

        {/* Bottom darkening */}
        <rect width="420" height="840" fill="url(#wp-bottom-dark-m)" pointerEvents="none" />

        {/* Textures */}
        <rect width="420" height="840" fill="url(#wp-halftone)" pointerEvents="none" />
        <rect width="420" height="840" fill="url(#wp-grain)" pointerEvents="none" />

        {/* Vignette */}
        <rect width="420" height="840" fill="url(#wp-vignette-m)" pointerEvents="none" />
      </svg>
    </div>
  );
}
