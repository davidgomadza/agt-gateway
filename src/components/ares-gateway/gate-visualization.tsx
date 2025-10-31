'use client';
import { useMemo } from 'react';

type GateVisualizationProps = {
  gateActivated: boolean;
  gateRotation: number;
  portalActive: boolean;
  marsPlateActive: boolean;
  setMarsPlateActive: (active: boolean) => void;
  setShowSafetyWarning: (show: boolean) => void;
  diamondRotation: number;
};

const GateVisualization = ({
  gateActivated,
  gateRotation,
  portalActive,
  marsPlateActive,
  setMarsPlateActive,
  setShowSafetyWarning,
  diamondRotation,
}: GateVisualizationProps) => {

  const diamonds = useMemo(() => {
    return Array.from({ length: 84 }, (_, i) => {
      const angle = (i / 84) * Math.PI * 2 - Math.PI / 2;
      return {
        x: 400 + Math.cos(angle) * 280,
        y: 400 + Math.sin(angle) * 280,
        rotation: (i / 84) * 360 + diamondRotation
      };
    });
  }, [diamondRotation]);

  return (
    <svg 
      viewBox="0 0 800 800" 
      className="w-full"
      style={{ 
        filter: 'drop-shadow(0 0 30px rgba(125, 249, 255, 0.4))',
        transform: `perspective(1200px) rotateX(${gateRotation * 0.1}deg)`
      }}
    >
      <defs>
        <radialGradient id="portalEnergy" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#ff00ff" stopOpacity="1" />
          <stop offset="30%" stopColor="#0088ff" stopOpacity="0.8" />
          <stop offset="60%" stopColor="hsl(var(--primary))" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#000066" stopOpacity="0.9" />
        </radialGradient>
        
        <radialGradient id="magneticField" cx="50%" cy="50%">
          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="1" />
          <stop offset="40%" stopColor="hsl(var(--accent))" stopOpacity="0.8" />
          <stop offset="80%" stopColor="#10b981" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#1a202c" stopOpacity="0.3" />
        </radialGradient>

        <linearGradient id="ancientMetal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8b7355" />
          <stop offset="30%" stopColor="#5a4a3a" />
          <stop offset="60%" stopColor="#3a3028" />
          <stop offset="100%" stopColor="#2d2520" />
        </linearGradient>

        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>

        <filter id="strongGlow">
          <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>

        <path id="diamond" d="M 0,-5 L 2.5,0 L 0,5 L -2.5,0 Z" />
      </defs>

      <ellipse cx="400" cy="720" rx="380" ry="60" fill="#3a3028" opacity="0.6" />
      <ellipse cx="400" cy="710" rx="370" ry="50" fill="url(#ancientMetal)" opacity="0.8" />
      
      {[0, 90, 180, 270].map((angle) => {
        const x = 400 + Math.cos((angle * Math.PI) / 180) * 350;
        const y = 400 + Math.sin((angle * Math.PI) / 180) * 350;
        return (
          <g key={angle}>
            <rect
              x={x - 15}
              y={y - 30}
              width="30"
              height="60"
              fill="url(#ancientMetal)"
              stroke="#8b7355"
              strokeWidth="2"
              opacity="0.9"
            />
          </g>
        );
      })}

      <g transform={`rotate(${gateRotation} 400 400)`}>
        <circle cx="400" cy="400" r="350" fill="none" stroke="url(#ancientMetal)" strokeWidth="20" opacity="0.9" />
        <circle cx="400" cy="400" r="340" fill="none" stroke="#8b7355" strokeWidth="3" />
        
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i / 16) * Math.PI * 2;
          const x1 = 400 + Math.cos(angle) * 330;
          const y1 = 400 + Math.sin(angle) * 330;
          const x2 = 400 + Math.cos(angle) * 350;
          const y2 = 400 + Math.sin(angle) * 350;
          return (
            <line
              key={i}
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke={gateActivated ? "hsl(var(--primary))" : "#5a4a3a"}
              strokeWidth="3"
              opacity={gateActivated ? 0.8 : 0.4}
            />
          );
        })}

        <g transform="translate(400, 50)">
          <circle cx="0" cy="0" r="25" fill="#1a202c" stroke="hsl(var(--primary))" strokeWidth="3" opacity="0.9" />
          <text x="0" y="8" textAnchor="middle" fill="hsl(var(--primary))" fontSize="18" fontWeight="bold" className='font-headline'>N</text>
          <polygon points="0,-18 4,-10 -4,-10" fill="hsl(var(--primary))" />
          {gateActivated && (
            <circle cx="0" cy="0" r="25" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" opacity="0.6">
              <animate attributeName="r" from="25" to="40" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" from="0.6" to="0" dur="2s" repeatCount="indefinite" />
            </circle>
          )}
        </g>
      </g>

      <g>
        {diamonds.map((diamond, i) => (
          <g key={i} transform={`translate(${diamond.x}, ${diamond.y}) rotate(${diamond.rotation})`}>
            <use 
              href="#diamond" 
              fill={gateActivated ? "hsl(var(--primary))" : "#4a90e2"}
              stroke={gateActivated ? "#ffffff" : "#2563eb"}
              strokeWidth="1"
              opacity={gateActivated ? 1 : 0.5}
              filter={gateActivated ? "url(#strongGlow)" : "url(#glow)"}
            />
            {gateActivated && i % 6 === 0 && (
              <circle cx="0" cy="0" r="2" fill="hsl(var(--primary))" opacity="0.9">
                <animate attributeName="r" from="2" to="12" dur="1.5s" repeatCount="indefinite" />
                <animate attributeName="opacity" from="0.9" to="0" dur="1.5s" repeatCount="indefinite" />
              </circle>
            )}
          </g>
        ))}
      </g>

      <g>
        {portalActive && (
          <>
            {[220, 210, 200].map((r, i) => (
              <circle
                key={r} cx="400" cy="400" r={r} fill="none"
                stroke="url(#magneticField)" strokeWidth="4" opacity={0.6 - i * 0.15}
              >
                <animate attributeName="r" from={r} to={r + 30} dur="3s" repeatCount="indefinite" />
                <animate attributeName="opacity" from={0.6 - i * 0.15} to="0" dur="3s" repeatCount="indefinite" />
              </circle>
            ))}
          </>
        )}

        <circle cx="400" cy="400" r="195" fill="none" stroke="hsl(var(--accent))" strokeWidth="10" opacity={gateActivated ? 1 : 0.3} filter="url(#glow)" />
        <circle cx="400" cy="400" r="195" fill="none" stroke="#10b981" strokeWidth="5" opacity={gateActivated ? 0.9 : 0.2} strokeDasharray="20 10">
          {gateActivated && (
            <animate attributeName="stroke-dashoffset" from="0" to="1227" dur="6s" repeatCount="indefinite" />
          )}
        </circle>

        <circle 
          cx="400" cy="400" r="185" 
          fill={portalActive ? "url(#portalEnergy)" : "#000033"}
          opacity={portalActive ? 1 : 0.7}
          style={{ cursor: 'pointer' }}
          filter={portalActive ? "url(#strongGlow)" : "none"}
        />

        {portalActive && (
          <>
            {[160, 130, 100, 70].map((r, i) => (
              <circle key={r} cx="400" cy="400" r={r} fill="none" stroke={i % 2 === 0 ? "#ff00ff" : "hsl(var(--primary))"} strokeWidth="3" opacity={0.4 - i * 0.08}>
                <animateTransform
                  attributeName="transform" type="rotate"
                  from={i % 2 === 0 ? "0 400 400" : "360 400 400"}
                  to={i % 2 === 0 ? "360 400 400" : "0 400 400"}
                  dur={`${8 - i}s`} repeatCount="indefinite"
                />
              </circle>
            ))}
          </>
        )}

        <circle 
          cx="400" cy="400" r="70" 
          fill={marsPlateActive ? "#e0e0e0" : "#909090"}
          stroke={marsPlateActive ? "hsl(var(--primary))" : "#606060"}
          strokeWidth="4"
          onMouseEnter={() => { setMarsPlateActive(true); setShowSafetyWarning(true); }}
          onMouseLeave={() => { setMarsPlateActive(false); setShowSafetyWarning(false); }}
          style={{ cursor: 'pointer' }}
          filter={marsPlateActive ? "url(#glow)" : "none"}
        />

        {[50, 40, 30, 20, 10].map((r) => (
          <circle
            key={r} cx="400" cy="400" r={r} fill="none"
            stroke={marsPlateActive ? "hsl(var(--primary))" : "#999999"}
            strokeWidth="1.5" opacity={marsPlateActive ? 0.8 : 0.3}
          />
        ))}

        {marsPlateActive && (
          <>
            <circle cx="400" cy="400" r="70" fill="none" stroke="hsl(var(--primary))" strokeWidth="3" opacity="0.6">
              <animate attributeName="r" from="70" to="100" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" from="0.6" to="0" dur="2s" repeatCount="indefinite" />
            </circle>
            <text x="400" y="410" textAnchor="middle" fill="hsl(var(--primary))" fontSize="14" fontWeight="bold" opacity="0.8" className='font-headline'>
              AGT SENSOR
            </text>
          </>
        )}
      </g>

      <g>
        <path d="M 250 750 Q 400 680 550 750" fill="none" stroke="url(#ancientMetal)" strokeWidth="25" opacity="0.9" />
        <path d="M 250 750 Q 400 680 550 750" fill="none" stroke="#8b7355" strokeWidth="6" />
        
        <rect x="240" y="740" width="20" height="60" fill="url(#ancientMetal)" stroke="#8b7355" strokeWidth="2" />
        <rect x="540" y="740" width="20" height="60" fill="url(#ancientMetal)" stroke="#8b7355" strokeWidth="2" />
        
        <circle cx="250" cy="750" r="10" fill={gateActivated ? "hsl(var(--primary))" : "#5a4a3a"} opacity="0.8" />
        <circle cx="550" cy="750" r="10" fill={gateActivated ? "hsl(var(--primary))" : "#5a4a3a"} opacity="0.8" />
        
        <text x="400" y="790" textAnchor="middle" fill="#8b7355" fontSize="14" fontWeight="bold" opacity="0.9" className='font-headline'>
          ⇩ SOUTH ENTRANCE ⇩
        </text>
      </g>

      <g transform="translate(580, 650)">
        <rect x="0" y="0" width="180" height="100" rx="10" fill="#0a0a0a" stroke="hsl(var(--primary))" strokeWidth="3" opacity="0.95" filter="url(#glow)" />
        <rect x="15" y="15" width="150" height="60" rx="5" fill="#001a1a" stroke="#00aaaa" strokeWidth="2" />
        
        <text x="90" y="32" textAnchor="middle" fill="hsl(var(--primary))" fontSize="9" className='font-code'>
          ═══ DAVIDGOMADZA ONLY ═══
        </text>
        <text x="90" y="48" textAnchor="middle" fill={gateActivated ? "#00ff00" : "#ff0000"} fontSize="8" className='font-code' fontWeight="bold">
          {gateActivated ? "ajuttttttjuer.start" : "● SYSTEM LOCKED ●"}
        </text>
        <text x="90" y="62" textAnchor="middle" fill={gateActivated ? "#00ff00" : "#666666"} fontSize="8" className='font-code'>
          {gateActivated ? "✓ ok.start CONFIRMED" : "awaiting authorization..."}
        </text>

        <rect x="40" y="80" width="100" height="12" rx="3" fill="#1a0033" stroke="hsl(var(--accent))" strokeWidth="2" />
        <text x="90" y="90" textAnchor="middle" fill="hsl(var(--accent))" fontSize="7" fontWeight="bold">
          🔑 MAGNETIC KEY SLOT
        </text>
      </g>

      <text x="400" y="25" textAnchor="middle" fill="#8b7355" fontSize="11" className="font-code" opacity="0.8">
        GATE: 00083678902848678908888888888...
      </text>
    </svg>
  );
};

export default GateVisualization;
