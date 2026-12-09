"use client";

import React from "react";

// Exact 30-degree isometric projection matching the 800x500 reference canvas
const COS30 = 0.8660254;
const SIN30 = 0.5;
const OX = 400;
const OY = 262;

type Pt = [number, number];

function iso(u: number, v: number, z = 0): Pt {
  return [
    Number((OX + (u - v) * COS30).toFixed(2)),
    Number((OY + (u + v) * SIN30 - z).toFixed(2)),
  ];
}

// Builds a smooth orthogonal isometric path with rounded corners
function isoRoundedPath(waypoints: Pt[], radius = 14): string {
  const screenPts = waypoints.map(([u, v]) => iso(u, v, 0));
  if (screenPts.length < 2) return "";

  let d = `M ${screenPts[0][0]} ${screenPts[0][1]}`;

  for (let i = 1; i < screenPts.length - 1; i++) {
    const prev = screenPts[i - 1];
    const curr = screenPts[i];
    const next = screenPts[i + 1];

    const v1x = curr[0] - prev[0];
    const v1y = curr[1] - prev[1];
    const len1 = Math.hypot(v1x, v1y);

    const v2x = next[0] - curr[0];
    const v2y = next[1] - curr[1];
    const len2 = Math.hypot(v2x, v2y);

    const r = Math.min(radius, len1 * 0.45, len2 * 0.45);
    const p1x = Number((curr[0] - (v1x / len1) * r).toFixed(2));
    const p1y = Number((curr[1] - (v1y / len1) * r).toFixed(2));
    const p2x = Number((curr[0] + (v2x / len2) * r).toFixed(2));
    const p2y = Number((curr[1] + (v2y / len2) * r).toFixed(2));

    d += ` L ${p1x} ${p1y} Q ${curr[0]} ${curr[1]} ${p2x} ${p2y}`;
  }

  const last = screenPts[screenPts.length - 1];
  d += ` L ${last[0]} ${last[1]}`;
  return d;
}

// Generates mathematically exact points for an extruded rounded isometric prism
function buildRoundedIsoPrism(
  cx: number,
  cy: number,
  halfSize: number,
  cornerRadius: number,
  zBottom: number,
  zTop: number
) {
  const s = halfSize;
  const r = cornerRadius;
  const steps = 8;

  // Ordered clockwise starting from top-back (-s, -s), going to right (+s, -s), front (+s, +s), left (-s, +s)
  const corners: Array<{ cu: number; cv: number; a0: number; a1: number }> = [
    { cu: -s + r, cv: -s + r, a0: Math.PI, a1: 1.5 * Math.PI }, // back
    { cu: s - r, cv: -s + r, a0: 1.5 * Math.PI, a1: 2 * Math.PI }, // right
    { cu: s - r, cv: s - r, a0: 0, a1: 0.5 * Math.PI }, // front
    { cu: -s + r, cv: s - r, a0: 0.5 * Math.PI, a1: Math.PI }, // left
  ];

  const uvLoop: Pt[] = [];
  for (const c of corners) {
    for (let i = 0; i <= steps; i++) {
      const a = c.a0 + ((c.a1 - c.a0) * i) / steps;
      uvLoop.push([c.cu + r * Math.cos(a), c.cv + r * Math.sin(a)]);
    }
  }

  const proj = (u: number, v: number, z: number): Pt => [
    Number((cx + (u - v) * COS30).toFixed(2)),
    Number((cy + (u + v) * SIN30 - z).toFixed(2)),
  ];

  const topPts = uvLoop.map(([u, v]) => proj(u, v, zTop));
  const botPts = uvLoop.map(([u, v]) => proj(u, v, zBottom));

  // Locate exact right tangent (max x), front bottom corner (max y), and left tangent (min x)
  let rightIdx = 0;
  let frontIdx = 0;
  let leftIdx = 0;

  for (let i = 0; i < topPts.length; i++) {
    if (topPts[i][0] > topPts[rightIdx][0]) rightIdx = i;
    if (topPts[i][1] > topPts[frontIdx][1]) frontIdx = i;
    if (topPts[i][0] < topPts[leftIdx][0]) leftIdx = i;
  }

  const slicePts = (arr: Pt[], start: number, end: number) => {
    const out: Pt[] = [];
    let i = start;
    while (true) {
      out.push(arr[i]);
      if (i === end) break;
      i = (i + 1) % arr.length;
    }
    return out;
  };

  const rightFrontTop = slicePts(topPts, rightIdx, frontIdx);
  const rightFrontBot = slicePts(botPts, rightIdx, frontIdx).reverse();
  const rightWall = [...rightFrontTop, ...rightFrontBot]
    .map((p) => p.join(","))
    .join(" ");

  const leftFrontTop = slicePts(topPts, frontIdx, leftIdx);
  const leftFrontBot = slicePts(botPts, frontIdx, leftIdx).reverse();
  const leftWall = [...leftFrontTop, ...leftFrontBot]
    .map((p) => p.join(","))
    .join(" ");

  const fullFrontTop = slicePts(topPts, rightIdx, leftIdx);
  const fullFrontBot = slicePts(botPts, rightIdx, leftIdx).reverse();
  const skirtOutline = [...fullFrontTop, ...fullFrontBot]
    .map((p) => p.join(","))
    .join(" ");

  const topFace = topPts.map((p) => p.join(",")).join(" ");

  return {
    topFace,
    leftWall,
    rightWall,
    skirtOutline,
    frontTopPt: topPts[frontIdx],
    frontBotPt: botPts[frontIdx],
  };
}

type NodeIconKind = "stock" | "arca" | "bi" | "treasury" | "erp";

function PuckIcon({ kind }: { kind: NodeIconKind }) {
  switch (kind) {
    case "erp":
      // Official Sunnix 2x2 modular squares glyph
      return (
        <g stroke="#FFFFFF" strokeWidth="1.65" fill="none" strokeLinejoin="round">
          <rect x="-8.5" y="-8.5" width="7.2" height="7.2" rx="1.4" />
          <rect x="1.5" y="-8.5" width="5.5" height="5.5" rx="1.2" />
          <rect x="-8.5" y="1.5" width="5.5" height="5.5" rx="1.2" />
          <rect x="0.2" y="0.2" width="8.3" height="8.3" rx="1.5" />
        </g>
      );
    case "arca":
      // Clean electronic invoice / verified document glyph
      return (
        <g stroke="#FFFFFF" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-6.5" y="-8" width="13" height="16" rx="2" />
          <line x1="-3.2" y1="-3.2" x2="3.2" y2="-3.2" />
          <path d="M -3.2 2.2 L -0.8 4.6 L 3.8 -0.2" />
        </g>
      );
    case "stock":
      // Minimalist isometric inventory cube glyph
      return (
        <g stroke="#FFFFFF" strokeWidth="1.55" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 0 -8.5 L 7.8 -4.2 L 7.8 4.2 L 0 8.5 L -7.8 4.2 L -7.8 -4.2 Z" />
          <path d="M -7.8 -4.2 L 0 0 L 7.8 -4.2" />
          <line x1="0" y1="0" x2="0" y2="8.5" />
        </g>
      );
    case "bi":
      // Clean 3-bar analytics glyph
      return (
        <g stroke="#FFFFFF" strokeWidth="2.1" fill="none" strokeLinecap="round">
          <line x1="-5.5" y1="6.5" x2="-5.5" y2="1" />
          <line x1="0" y1="6.5" x2="0" y2="-4" />
          <line x1="5.5" y1="6.5" x2="5.5" y2="-7.5" />
        </g>
      );
    case "treasury":
      // Crisp treasury currency / flow glyph
      return (
        <g stroke="#FFFFFF" strokeWidth="1.65" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 3.8 -4.6 C 3.8 -6.6 -3.8 -6.6 -3.8 -3.4 C -3.8 -0.4 4.2 -0.6 4.2 2.8 C 4.2 6.2 -3.8 6.4 -3.8 4.2" />
          <line x1="0" y1="-8.2" x2="0" y2="8.2" />
        </g>
      );
  }
}

interface IsoPedestalProps {
  u: number;
  v: number;
  icon: NodeIconKind;
  activeClass?: string;
}

const IsoPedestal: React.FC<IsoPedestalProps> = ({ u, v, icon, activeClass }) => {
  const [cx, cy] = iso(u, v, 0);

  // Exact 2-tier rounded isometric pedestal (100% identical across all 5 nodes)
  const flange = buildRoundedIsoPrism(cx, cy, 46, 11, -7, 0);
  const body = buildRoundedIsoPrism(cx, cy, 40, 9.5, 0, 19);
  const innerBezel = buildRoundedIsoPrism(cx, cy, 34, 7.5, 19, 19);

  // Center 3D circular puck sitting flush on top (z = 19 -> 25)
  const puckYBase = cy - 19;
  const puckYTop = cy - 24.5;
  const rimRx = 20.5;
  const rimRy = 11.8;
  const faceRx = 15.8;
  const faceRy = 9.1;

  return (
    <g>
      {/* Subtle ground ambient shadow */}
      <ellipse
        cx={cx}
        cy={cy + 10}
        rx="56"
        ry="31"
        fill="#0F172A"
        opacity="0.045"
        filter="url(#ironShadow)"
      />

      {/* TIER 1: Bottom Base Flange */}
      <g strokeLinejoin="round">
        <polygon points={flange.leftWall} fill="#F8FAFC" />
        <polygon points={flange.rightWall} fill="#EFF3F6" />
        <polygon
          points={flange.skirtOutline}
          fill="none"
          stroke="#7B8794"
          strokeWidth="0.95"
        />
        <polygon
          points={flange.topFace}
          fill="#FFFFFF"
          stroke="#7B8794"
          strokeWidth="0.95"
        />
      </g>

      {/* TIER 2: Main Stepped White Body */}
      <g strokeLinejoin="round">
        <polygon points={body.leftWall} fill="#FFFFFF" />
        <polygon points={body.rightWall} fill="#F4F6F8" />
        <line
          x1={body.frontTopPt[0]}
          y1={body.frontTopPt[1]}
          x2={body.frontBotPt[0]}
          y2={body.frontBotPt[1]}
          stroke="#CBD5E1"
          strokeWidth="0.85"
        />
        <polygon
          points={body.skirtOutline}
          fill="none"
          stroke="#52606D"
          strokeWidth="1.05"
        />
        <polygon
          points={body.topFace}
          fill="#FFFFFF"
          stroke="#475569"
          strokeWidth="1.05"
        />
        {/* Inner recessed bezel */}
        <polygon
          points={innerBezel.topFace}
          fill="#FAFAFC"
          stroke="#7B8794"
          strokeWidth="0.85"
        />
        {/* Subtle technical seam hairlines across the top recess matching reference */}
        <line
          x1={cx - 21}
          y1={cy - 19 - 12}
          x2={cx + 21}
          y2={cy - 19 + 12}
          stroke="#E2E8F0"
          strokeWidth="0.8"
        />
        <line
          x1={cx - 21}
          y1={cy - 19 + 12}
          x2={cx + 21}
          y2={cy - 19 - 12}
          stroke="#E2E8F0"
          strokeWidth="0.8"
        />
      </g>

      {/* CENTER 3D CIRCULAR COIN / PUCK */}
      <g>
        {/* Soft puck cast shadow */}
        <ellipse
          cx={cx}
          cy={puckYBase + 2.5}
          rx={rimRx + 2.5}
          ry={rimRy + 1.5}
          fill="#0F172A"
          opacity="0.1"
        />

        {/* Metallic rim cylinder side */}
        <path
          d={`M ${cx - rimRx} ${puckYTop} L ${cx - rimRx} ${puckYBase} A ${rimRx} ${rimRy} 0 0 0 ${cx + rimRx} ${puckYBase} L ${cx + rimRx} ${puckYTop} Z`}
          fill="#8C96A0"
          stroke="#475569"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />

        {/* Metallic rim top bevel */}
        <ellipse
          cx={cx}
          cy={puckYTop}
          rx={rimRx}
          ry={rimRy}
          fill="#BCC4CC"
          stroke="#475569"
          strokeWidth="0.9"
        />

        {/* Default resting dark charcoal puck face */}
        <ellipse
          cx={cx}
          cy={puckYTop}
          rx={faceRx}
          ry={faceRy}
          fill="#32373D"
          stroke="#1F2429"
          strokeWidth="0.8"
        />

        {/* Illuminated teal-emerald overlay when active signal arrives */}
        {activeClass && (
          <g className={activeClass}>
            <ellipse
              cx={cx}
              cy={puckYTop}
              rx={rimRx + 3}
              ry={rimRy + 2}
              fill="#10B981"
              opacity="0.22"
              filter="url(#ironGlow)"
            />
            <ellipse
              cx={cx}
              cy={puckYTop}
              rx={faceRx}
              ry={faceRy}
              fill="#1E7B75"
              stroke="#0F766E"
              strokeWidth="0.9"
            />
          </g>
        )}

        {/* Minimalist white icon projected onto the exact isometric plane */}
        <g transform={`translate(${cx}, ${puckYTop}) matrix(0.866, 0.5, -0.866, 0.5, 0, 0)`}>
          <PuckIcon kind={icon} />
        </g>
      </g>
    </g>
  );
};

export const HeroIsometric: React.FC = () => {
  // Subtle dashed isometric diamond grid
  const gridLines = [-300, -255, -210, -165, -120, -75, -30, 15, 60, 105, 150, 195, 240, 285];

  // Exact 5 identical nodes matching the reference screenshot positions
  const N1: Pt = [-158, -88]; // Top-Left (Stock)
  const N2: Pt = [-112, 162]; // Far-Left (Factura / ARCA)
  const N3: Pt = [0, -196]; // Top-Right (BI)
  const N4: Pt = [108, 164]; // Bottom-Left (Tesorería)
  const N5: Pt = [158, -8]; // Bottom-Right (Sunnix ERP)

  // Exact 5 orthogonal isometric connector paths matching the screenshot bends 1:1
  const track1 = isoRoundedPath([
    [-112, 116],
    [-112, 72],
    [-158, 72],
    [-158, -42],
  ]);

  // Track 2: Far-Left (N2) -> Bottom-Right (N5) [ARCA pill route]
  const track2Arca = isoRoundedPath([
    [-66, 162],
    [-22, 162],
    [-22, 66],
    [136, 66],
    [136, 38],
  ]);

  // Track 3: Top-Left (N1) -> Bottom-Right (N5)
  const track3 = isoRoundedPath([
    [-112, -88],
    [-12, -88],
    [-12, -8],
    [112, -8],
  ]);

  // Track 4: Bottom-Left (N4) -> Bottom-Right (N5)
  const track4 = isoRoundedPath([
    [154, 164],
    [182, 164],
    [182, 38],
  ]);

  // Track 5: Bottom-Right (N5) -> Top-Right (N3) [API pill route]
  const track5Api = isoRoundedPath([
    [158, -54],
    [158, -196],
    [46, -196],
  ]);

  // Exact screen coordinates for the 2 skewed vertical floating pills (centered on straight segments)
  const [arcaX, arcaY] = iso(4, 66, 0);
  const [apiX, apiY] = iso(158, -112, 0);

  return (
    <div className="relative w-full max-w-[700px] mx-auto select-none pointer-events-none">
      <svg
        viewBox="68 42 664 418"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Red isométrica de 5 módulos conectados de Sunnix con integraciones ARCA y API"
      >
        <defs>
          {/* Radial fade mask for the fine dashed isometric grid */}
          <radialGradient id="ironGridFade" cx="50%" cy="50%" r="48%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="68%" stopColor="#ffffff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <mask id="ironGridMask">
            <rect x="0" y="0" width="800" height="500" fill="url(#ironGridFade)" />
          </mask>

          <filter id="ironShadow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="5" />
          </filter>

          <filter id="ironGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>

        {/* 1. Ultra-Fine Dashed Isometric Grid */}
        <g
          mask="url(#ironGridMask)"
          stroke="#CBD5E1"
          strokeWidth="0.75"
          strokeDasharray="2.5 3.5"
          opacity="0.6"
        >
          {gridLines.map((t) => {
            const [x1, y1] = iso(t, -300, 0);
            const [x2, y2] = iso(t, 300, 0);
            const [x3, y3] = iso(-300, t, 0);
            const [x4, y4] = iso(300, t, 0);
            return (
              <React.Fragment key={t}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} />
                <line x1={x3} y1={y3} x2={x4} y2={y4} />
              </React.Fragment>
            );
          })}
        </g>

        {/* 2. Base Static Connector Tracks (Crisp Light Slate) */}
        <g fill="none" stroke="#CBD5E1" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
          <path d={track1} />
          <path d={track2Arca} />
          <path d={track3} />
          <path d={track4} />
          <path d={track5Api} />
        </g>

        {/* 3. Animated Active Teal-Emerald Routes (Synchronized with Pills & Pucks) */}
        <g fill="none" stroke="#1E7B75" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d={track2Arca} pathLength={100} className="iso-route-arca" />
          <path d={track5Api} pathLength={100} className="iso-route-api" />
        </g>

        {/* 4. Five 100% Identical Isometric Pedestals (Painter's order: back to front) */}
        <IsoPedestal u={N1[0]} v={N1[1]} icon="stock" />
        <IsoPedestal u={N3[0]} v={N3[1]} icon="bi" activeClass="iso-puck-n3" />
        <IsoPedestal u={N2[0]} v={N2[1]} icon="arca" activeClass="iso-puck-n2" />
        <IsoPedestal u={N5[0]} v={N5[1]} icon="erp" activeClass="iso-puck-n5" />
        <IsoPedestal u={N4[0]} v={N4[1]} icon="treasury" />

        {/* 5. Two Skewed Vertical Floating Pills (Exact ACH & SEPA positions -> ARCA & API) */}
        {/* Pill 1: ARCA (Standing vertically along the +u down-right track) */}
        <g className="iso-pill-arca">
          <g transform={`translate(${arcaX}, ${arcaY - 26}) matrix(0.866, 0.5, 0, 1, 0, 0)`}>
            <rect
              x="0"
              y="0"
              width="48"
              height="22"
              rx="4"
              fill="#237470"
              stroke="#1B5E5B"
              strokeWidth="0.7"
            />
            <text
              x="24"
              y="14.5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="10.5"
              fontWeight="600"
              letterSpacing="0.06em"
              fontFamily="var(--font-sans), Inter, system-ui, sans-serif"
            >
              ARCA
            </text>
          </g>
        </g>

        {/* Pill 2: API (Standing vertically along the -v up-right track) */}
        <g className="iso-pill-api">
          <g transform={`translate(${apiX - 18}, ${apiY - 20}) matrix(0.866, -0.5, 0, 1, 0, 0)`}>
            <rect
              x="0"
              y="0"
              width="44"
              height="22"
              rx="4"
              fill="#237470"
              stroke="#1B5E5B"
              strokeWidth="0.7"
            />
            <text
              x="22"
              y="14.5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="10.5"
              fontWeight="600"
              letterSpacing="0.06em"
              fontFamily="var(--font-sans), Inter, system-ui, sans-serif"
            >
              API
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};
