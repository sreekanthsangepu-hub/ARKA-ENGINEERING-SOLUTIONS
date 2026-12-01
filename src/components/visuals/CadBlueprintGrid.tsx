import React from 'react';

export interface CadBlueprintGridProps {
  drawingNumber?: string;
  standardLabel?: string;
  className?: string;
}

/**
 * Bespoke orthographic & isometric mechanical housing CAD schematic SVG
 * in Graphite Titanium (#0B192C), Steel Indigo (#0F2942), Slate (#94A3B8), and Precision Copper (#1D5BD6).
 */
export function CadBlueprintGrid({
  drawingNumber = 'ARKA-DWG-042-REV-C',
  standardLabel = 'ASME Y14.5 / ISO GPS',
  className = '',
}: CadBlueprintGridProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-[#0F2942]/60 bg-[#0B192C] p-5 text-white shadow-xl ${className}`}
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
      }}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5 font-[family-name:var(--font-mono)] text-[11px]">
        <span className="text-white">DWG NO: {drawingNumber}</span>
        <span className="text-[#94A3B8]">{standardLabel} · THIRD ANGLE PROJECTION</span>
      </div>

      <svg
        viewBox="0 0 680 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Orthographic and isometric mechanical gearbox housing CAD schematic with GD&T datum tolerance callouts"
        className="h-auto w-full"
      >
        {/* Drawing Border */}
        <rect x="8" y="8" width="664" height="324" rx="4" stroke="#94A3B8" strokeOpacity="0.35" strokeWidth="1" />

        {/* LEFT: Orthographic Section Cutaway View */}
        <text x="28" y="34" fill="#94A3B8" fontSize="10" fontFamily="monospace">
          SECTION A-A · SCALE 1:2
        </text>
        <rect x="44" y="64" width="220" height="184" stroke="#E2E8F0" strokeWidth="1.5" />
        {/* Centerlines */}
        <line x1="28" y1="156" x2="284" y2="156" stroke="#1D5BD6" strokeWidth="1" strokeDasharray="10 4 2 4" />
        <line x1="154" y1="46" x2="154" y2="266" stroke="#1D5BD6" strokeWidth="1" strokeDasharray="10 4 2 4" />

        {/* Stepped Bore & Bearing Seat */}
        <rect x="74" y="96" width="160" height="120" stroke="#6488EA" strokeWidth="1.25" />
        <circle cx="154" cy="156" r="46" stroke="#E2E8F0" strokeWidth="1.75" />
        <circle cx="154" cy="156" r="30" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 3" />

        {/* Corner Bolt Hole Pattern */}
        <circle cx="62" cy="82" r="5" stroke="#1D5BD6" strokeWidth="1.4" />
        <circle cx="246" cy="82" r="5" stroke="#1D5BD6" strokeWidth="1.4" />
        <circle cx="62" cy="230" r="5" stroke="#1D5BD6" strokeWidth="1.4" />
        <circle cx="246" cy="230" r="5" stroke="#1D5BD6" strokeWidth="1.4" />

        {/* Dimension Lines */}
        <line x1="44" y1="268" x2="264" y2="268" stroke="#94A3B8" strokeWidth="1" />
        <line x1="44" y1="252" x2="44" y2="274" stroke="#94A3B8" strokeWidth="1" />
        <line x1="264" y1="252" x2="264" y2="274" stroke="#94A3B8" strokeWidth="1" />
        <text x="154" y="284" textAnchor="middle" fill="#F6F8FB" fontSize="10" fontFamily="monospace">
          220.00 ±0.02 mm
        </text>

        {/* Datum A Flag */}
        <line x1="44" y1="120" x2="24" y2="120" stroke="#1D5BD6" strokeWidth="1.2" />
        <rect x="12" y="110" width="16" height="20" fill="#11223A" stroke="#1D5BD6" strokeWidth="1.2" />
        <text x="20" y="124" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace">
          A
        </text>

        {/* GD&T Feature Control Frame */}
        <rect x="44" y="294" width="212" height="24" fill="#11223A" stroke="#94A3B8" strokeWidth="1.2" />
        <line x1="74" y1="294" x2="74" y2="318" stroke="#94A3B8" strokeWidth="1" />
        <line x1="146" y1="294" x2="146" y2="318" stroke="#94A3B8" strokeWidth="1" />
        <line x1="176" y1="294" x2="176" y2="318" stroke="#94A3B8" strokeWidth="1" />
        <line x1="206" y1="294" x2="206" y2="318" stroke="#94A3B8" strokeWidth="1" />
        <text x="59" y="310" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="monospace">
          ⌖
        </text>
        <text x="110" y="310" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="monospace">
          Ø0.02 M
        </text>
        <text x="161" y="310" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontFamily="monospace">
          A
        </text>
        <text x="191" y="310" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontFamily="monospace">
          B
        </text>
        <text x="229" y="310" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontFamily="monospace">
          C
        </text>

        {/* RIGHT: Isometric 3D Wireframe Assembly */}
        <text x="348" y="34" fill="#94A3B8" fontSize="10" fontFamily="monospace">
          ISO ASSEMBLY · NATIVE STEP / SLDASM
        </text>
        <polygon
          points="480,74 620,144 480,214 340,144"
          fill="#0F2942"
          fillOpacity="0.45"
          stroke="#94A3B8"
          strokeWidth="1.4"
        />
        <polygon
          points="340,144 480,214 480,254 340,184"
          fill="#11223A"
          fillOpacity="0.85"
          stroke="#6488EA"
          strokeWidth="1.25"
        />
        <polygon
          points="620,144 480,214 480,254 620,184"
          fill="#0F2942"
          fillOpacity="0.65"
          stroke="#6488EA"
          strokeWidth="1.25"
        />
        <ellipse cx="480" cy="144" rx="54" ry="27" stroke="#E2E8F0" strokeWidth="1.75" />
        <ellipse cx="480" cy="154" rx="34" ry="17" stroke="#1D5BD6" strokeWidth="1.3" strokeDasharray="3 3" />

        {/* Isometric Datum Callout Leader */}
        <polyline points="522,126 574,84 646,84" stroke="#1D5BD6" strokeWidth="1.25" />
        <text x="576" y="78" fill="#FFFFFF" fontSize="10" fontFamily="monospace">
          H7 BORE FIT
        </text>

        {/* Bottom-Right Title Block */}
        <rect x="364" y="274" width="292" height="44" fill="#11223A" stroke="#94A3B8" strokeOpacity="0.5" strokeWidth="1" />
        <line x1="364" y1="296" x2="656" y2="296" stroke="#94A3B8" strokeOpacity="0.35" strokeWidth="1" />
        <text x="374" y="289" fill="#94A3B8" fontSize="9.5" fontFamily="monospace">
          ARKA ENGINEERING SOLUTIONS · TWO-ENGINEER QA
        </text>
        <text x="374" y="311" fill="#FFFFFF" fontSize="9.5" fontFamily="monospace">
          SOLIDWORKS · INVENTOR · CREO · NX · ANSYS
        </text>
      </svg>
    </div>
  );
}
