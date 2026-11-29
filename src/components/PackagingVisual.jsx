import React from 'react';

export default function PackagingVisual({ type }) {
  const isWoven = type?.startsWith('woven-');

  if (isWoven) {
    return (
      <div className="relative w-full h-56 flex items-center justify-center bg-gradient-to-b from-lightgrey to-white rounded-xl overflow-hidden p-4">
        <div className="relative w-32 h-44 rounded-lg bg-gradient-to-br from-white via-lightgrey to-silver/60 border border-silver shadow-lg woven-pattern flex flex-col items-center justify-between p-3 transition-transform duration-300 group-hover:scale-105">
          {/* Top stitched seam or D-cut or loop handles */}
          {type === 'woven-handle' && (
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex gap-4">
              <div className="w-7 h-5 border-2 border-navy rounded-t-full" />
              <div className="w-7 h-5 border-2 border-navy rounded-t-full" />
            </div>
          )}
          {type === 'woven-dcut' ? (
            <div className="w-10 h-3.5 rounded-full bg-lightgrey border border-silver/80 shadow-inner mt-1" />
          ) : (
            <div className="w-full h-2 border-b-2 border-dashed border-electric/60" />
          )}

          {/* Brand / Print area */}
          <div
            className={`w-full rounded-md p-2.5 text-center ${
              type === 'woven-printed'
                ? 'bg-gradient-to-br from-navy to-electric text-white shadow-md'
                : 'bg-navy/90 text-white'
            }`}
          >
            <div className="text-[10px] font-bold tracking-widest uppercase text-silver/80">
              J2S PACKTECH
            </div>
            <div className="text-xs font-extrabold mt-0.5">PP WOVEN</div>
            {type === 'woven-printed' && (
              <div className="mt-1.5 h-1 w-10 mx-auto rounded-full bg-white/60" />
            )}
          </div>

          {/* Bottom gusset */}
          <div className="w-full h-2.5 rounded-b bg-navy/10 border-t border-silver/60" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-56 flex items-center justify-center bg-gradient-to-b from-lightgrey to-white rounded-xl overflow-hidden p-4">
      <svg
        viewBox="0 0 200 220"
        className="w-40 h-44 drop-shadow-xl transition-transform duration-300 group-hover:scale-105"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`pouch-${type}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#192B4D" />
            <stop offset="55%" stopColor="#101D35" />
            <stop offset="100%" stopColor="#246BFE" />
          </linearGradient>
          <linearGradient id={`shine-${type}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="45%" stopColor="rgba(255,255,255,0.22)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>

        {/* Spout for spout pouch */}
        {type === 'spout' && (
          <g>
            <rect x="88" y="8" width="24" height="14" rx="3" fill="#246BFE" />
            <rect x="92" y="22" width="16" height="8" fill="#D9DEE5" />
          </g>
        )}

        {/* Main pouch body */}
        <rect
          x="42"
          y={type === 'spout' ? 30 : 22}
          width="116"
          height={type === 'spout' ? 168 : 176}
          rx="10"
          fill={`url(#pouch-${type})`}
        />

        {/* Side gusset pleats */}
        {type === 'side-gusset' && (
          <>
            <path d="M42 28L56 36V190L42 196V28Z" fill="rgba(255,255,255,0.12)" />
            <path d="M158 28L144 36V190L158 196V28Z" fill="rgba(0,0,0,0.2)" />
          </>
        )}

        {/* Flat bottom base */}
        {type === 'flat-bottom' && (
          <path d="M42 182L56 198H144L158 182H42Z" fill="rgba(255,255,255,0.15)" />
        )}

        {/* 3-side seal border */}
        {type === 'three-side-seal' && (
          <rect
            x="48"
            y="28"
            width="104"
            height="164"
            rx="6"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
        )}

        {/* Zipper track */}
        {type === 'zipper' && (
          <g>
            <line x1="48" y1="46" x2="152" y2="46" stroke="#D9DEE5" strokeWidth="3" />
            <line x1="48" y1="51" x2="152" y2="51" stroke="#246BFE" strokeWidth="1.5" />
          </g>
        )}

        {/* Stand-up bottom gusset curve */}
        {type === 'stand-up' && (
          <path
            d="M46 184C68 172 132 172 154 184"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="2"
          />
        )}

        {/* Brand Label */}
        <rect x="60" y="76" width="80" height="62" rx="6" fill="#FFFFFF" fillOpacity="0.95" />
        <rect x="68" y="88" width="42" height="6" rx="3" fill="#101D35" />
        <rect x="68" y="100" width="64" height="4" rx="2" fill="#D9DEE5" />
        <rect x="68" y="108" width="52" height="4" rx="2" fill="#D9DEE5" />
        <rect x="68" y="120" width="28" height="8" rx="4" fill="#246BFE" />

        {/* Studio light sheen */}
        <rect
          x="42"
          y={type === 'spout' ? 30 : 22}
          width="116"
          height={type === 'spout' ? 168 : 176}
          rx="10"
          fill={`url(#shine-${type})`}
        />
      </svg>
    </div>
  );
}
