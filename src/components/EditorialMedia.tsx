import { useEffect, useState } from 'react';
import type { Article } from '../data/types';

interface EditorialMediaProps {
  image?: string;
  diagramType?: Article['diagramType'];
  alt: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  fit?: 'cover' | 'contain';
  surfaceClass?: string;
  paddingClass?: string;
  priority?: boolean;
}

function TechnicalDiagram({ type }: { type: NonNullable<Article['diagramType']> }) {
  switch (type) {
    case 'keyboard-blueprint':
      return (
        <svg
          viewBox="0 0 400 300"
          className="w-full h-full"
          aria-hidden="true"
          role="img"
        >
          <rect width="400" height="300" fill="#EFEFEC" />
          <g stroke="#D4D4CE" strokeWidth="0.75">
            {Array.from({ length: 19 }).map((_, i) => (
              <line key={`v-${i}`} x1={i * 22} y1="0" x2={i * 22} y2="300" />
            ))}
            {Array.from({ length: 14 }).map((_, i) => (
              <line key={`h-${i}`} x1="0" y1={i * 22} x2="400" y2={i * 22} />
            ))}
          </g>
          {/* 60% */}
          <g transform="translate(46, 48)">
            <rect width="194" height="36" fill="#F7F7F5" stroke="#17191D" strokeWidth="1" />
            <text x="10" y="22" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#17191D">60% · 61–64 KEYS</text>
            <line x1="194" y1="18" x2="308" y2="18" stroke="#A6A6A0" strokeDasharray="3 3" />
          </g>
          {/* 75% */}
          <g transform="translate(46, 102)">
            <rect width="224" height="44" fill="#F7F7F5" stroke="#17191D" strokeWidth="1" />
            <rect x="198" y="6" width="20" height="32" fill="#E5E5E2" />
            <text x="10" y="26" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#17191D">75% · 81–84 KEYS</text>
            <line x1="224" y1="22" x2="308" y2="22" stroke="#A6A6A0" strokeDasharray="3 3" />
          </g>
          {/* TKL */}
          <g transform="translate(46, 164)">
            <rect width="252" height="44" fill="#F7F7F5" stroke="#17191D" strokeWidth="1" />
            <rect x="208" y="6" width="38" height="32" fill="#E5E5E2" />
            <text x="10" y="26" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#17191D">TKL · 87–88 KEYS</text>
            <line x1="252" y1="22" x2="308" y2="22" stroke="#A6A6A0" strokeDasharray="3 3" />
          </g>
          {/* Full-size */}
          <g transform="translate(46, 226)">
            <rect width="308" height="44" fill="#17191D" />
            <rect x="256" y="6" width="46" height="32" fill="#2B2E34" />
            <text x="10" y="26" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#F7F7F5">FULL-SIZE · 104–108 KEYS</text>
          </g>
        </svg>
      );

    case 'latency-wave':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#EFEFEC" />
          <g stroke="#D4D4CE" strokeWidth="0.75">
            <line x1="40" y1="220" x2="360" y2="220" />
            <line x1="40" y1="150" x2="360" y2="150" />
            <line x1="40" y1="80" x2="360" y2="80" />
          </g>
          <path
            d="M 40 220 L 95 220 L 95 150 L 145 150 L 145 110 L 195 110 L 210 150 L 240 150 L 240 80 L 360 80"
            fill="none"
            stroke="#17191D"
            strokeWidth="1.5"
          />
          {[95, 145, 240].map((x, idx) => (
            <g key={x}>
              <line x1={x} y1="60" x2={x} y2="230" stroke="#777B80" strokeDasharray="3 3" strokeWidth="0.85" />
              <circle cx={x} cy={idx === 0 ? 150 : idx === 1 ? 110 : 80} r="3.5" fill="#17191D" />
            </g>
          ))}
          <text x="46" y="252" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill="#5C6066">ACTUATION</text>
          <text x="128" y="252" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill="#5C6066">DEBOUNCE</text>
          <text x="228" y="252" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill="#5C6066">USB POLL</text>
          <text x="46" y="48" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill="#5C6066">SIGNAL CHAIN · CONCEPTUAL TIMELINE</text>
        </svg>
      );

    case 'acoustic-curve':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#EFEFEC" />
          <text x="42" y="46" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill="#5C6066">MOUNTING CROSS-SECTION</text>
          {/* Rigid mount */}
          <g transform="translate(42, 74)">
            <rect x="0" y="0" width="316" height="58" fill="#F7F7F5" stroke="#17191D" strokeWidth="1" />
            <rect x="20" y="22" width="276" height="8" fill="#17191D" />
            <rect x="34" y="30" width="8" height="28" fill="#777B80" />
            <rect x="274" y="30" width="8" height="28" fill="#777B80" />
            <text x="14" y="15" fontSize="9" fontFamily="IBM Plex Mono, monospace" fill="#5C6066">TRAY / TOP MOUNT · RIGID CONTACT</text>
          </g>
          {/* Gasket mount */}
          <g transform="translate(42, 166)">
            <rect x="0" y="0" width="316" height="72" fill="#F7F7F5" stroke="#17191D" strokeWidth="1" />
            <rect x="20" y="28" width="276" height="8" fill="#17191D" />
            <rect x="20" y="21" width="24" height="7" fill="#A6A6A0" />
            <rect x="20" y="36" width="24" height="7" fill="#A6A6A0" />
            <rect x="272" y="21" width="24" height="7" fill="#A6A6A0" />
            <rect x="272" y="36" width="24" height="7" fill="#A6A6A0" />
            <path d="M 110 54 Q 158 46 206 54" fill="none" stroke="#5C6066" strokeWidth="1" strokeDasharray="3 2" />
            <text x="14" y="15" fontSize="9" fontFamily="IBM Plex Mono, monospace" fill="#5C6066">GASKET MOUNT · ISOLATED FLEX</text>
          </g>
        </svg>
      );

    case 'display-matrix':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#EFEFEC" />
          <text x="42" y="44" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill="#5C6066">LUMINANCE &amp; SUBPIXEL MATRIX</text>
          <g transform="translate(42, 66)">
            {Array.from({ length: 6 }).map((_, r) =>
              Array.from({ length: 10 }).map((__, c) => {
                const shade =
                  (r + c) % 5 === 0
                    ? '#17191D'
                    : (r + c) % 3 === 0
                    ? '#A6A6A0'
                    : '#F7F7F5';
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={c * 32}
                    y={r * 28}
                    width="26"
                    height="22"
                    fill={shade}
                    stroke="#D4D4CE"
                    strokeWidth="0.75"
                  />
                );
              })
            )}
          </g>
          <line x1="42" y1="252" x2="358" y2="252" stroke="#17191D" strokeWidth="1" />
          <text x="42" y="268" fontSize="9" fontFamily="IBM Plex Mono, monospace" fill="#5C6066">SDR FULL-SCREEN</text>
          <text x="274" y="268" fontSize="9" fontFamily="IBM Plex Mono, monospace" fill="#5C6066">PEAK WINDOW</text>
        </svg>
      );

    case 'usb-topology':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#EFEFEC" />
          <text x="42" y="46" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill="#5C6066">HOST CONNECTION TOPOLOGY</text>
          {/* Host */}
          <rect x="270" y="106" width="88" height="88" fill="#17191D" />
          <text x="314" y="154" textAnchor="middle" fontSize="11" fontFamily="IBM Plex Mono, monospace" fill="#F7F7F5">HOST</text>
          {/* Modes */}
          {[
            { y: 84, label: 'USB-C WIRED', dashed: false },
            { y: 150, label: '2.4 GHz RF', dashed: true },
            { y: 216, label: 'BLUETOOTH', dashed: true },
          ].map((item) => (
            <g key={item.label}>
              <rect x="42" y={item.y - 20} width="128" height="40" fill="#F7F7F5" stroke="#17191D" strokeWidth="1" />
              <text x="106" y={item.y + 4} textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#17191D">
                {item.label}
              </text>
              <line
                x1="170"
                y1={item.y}
                x2="270"
                y2={150}
                stroke="#17191D"
                strokeWidth="1"
                strokeDasharray={item.dashed ? '4 4' : undefined}
              />
            </g>
          ))}
        </svg>
      );

    case 'cable-spec':
    default:
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#EFEFEC" />
          <text x="42" y="46" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill="#5C6066">USB-C CAPABILITY LAYERS</text>
          <g transform="translate(42, 92)">
            <rect x="0" y="20" width="90" height="76" rx="22" fill="#F7F7F5" stroke="#17191D" strokeWidth="1.25" />
            <rect x="20" y="52" width="50" height="12" rx="6" fill="#17191D" />
            <line x1="90" y1="36" x2="296" y2="36" stroke="#17191D" strokeWidth="1.5" />
            <line x1="90" y1="58" x2="296" y2="58" stroke="#5C6066" strokeWidth="1.25" />
            <line x1="90" y1="80" x2="296" y2="80" stroke="#A6A6A0" strokeWidth="1.25" strokeDasharray="5 3" />
            <text x="128" y="28" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill="#17191D">POWER DELIVERY (W)</text>
            <text x="128" y="51" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill="#5C6066">DATA THROUGHPUT (Gbps)</text>
            <text x="128" y="73" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill="#5C6066">DISPLAY ALT-MODE</text>
          </g>
        </svg>
      );
  }
}

export function EditorialMedia({
  image,
  diagramType,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  fit = 'cover',
  surfaceClass = 'bg-[#EFEFEC]',
  paddingClass = '',
  priority = false,
}: EditorialMediaProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [image]);

  const showImage = Boolean(image && !failed);

  return (
    <div
      className={`relative overflow-hidden border border-[#E5E5E2] ${
        showImage ? surfaceClass : 'bg-[#EFEFEC]'
      } ${aspectClass} ${showImage ? paddingClass : ''} ${className}`}
    >
      {showImage ? (
        <img
          src={image}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full ${
            fit === 'contain' ? 'object-contain' : 'object-cover'
          } transition-transform duration-500 ease-out ${imgClassName}`}
        />
      ) : (
        <TechnicalDiagram type={diagramType ?? 'keyboard-blueprint'} />
      )}
    </div>
  );
}
