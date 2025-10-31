'use client';

const WormholeVisualization = () => {
  return (
    <svg 
      viewBox="0 0 800 800" 
      className="w-full"
      style={{ 
        filter: 'drop-shadow(0 0 30px rgba(125, 249, 255, 0.4))',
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

        <filter id="strongGlow">
          <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <g>
        <>
            {[320, 310, 300].map((r, i) => (
              <circle
                key={r} cx="400" cy="400" r={r} fill="none"
                stroke="url(#magneticField)" strokeWidth="4" opacity={0.6 - i * 0.15}
              >
                <animate attributeName="r" from={r} to={r + 30} dur="3s" repeatCount="indefinite" />
                <animate attributeName="opacity" from={0.6 - i * 0.15} to="0" dur="3s" repeatCount="indefinite" />
              </circle>
            ))}
        </>

        <circle 
          cx="400" cy="400" r="285" 
          fill={"url(#portalEnergy)"}
          opacity={1}
          style={{ cursor: 'pointer' }}
          filter={"url(#strongGlow)"}
        />

        <>
          {[260, 230, 200, 170, 140, 110, 80, 50].map((r, i) => (
            <circle key={r} cx="400" cy="400" r={r} fill="none" stroke={i % 2 === 0 ? "#ff00ff" : "hsl(var(--primary))"} strokeWidth="3" opacity={0.4 - i * 0.04}>
              <animateTransform
                attributeName="transform" type="rotate"
                from={i % 2 === 0 ? "0 400 400" : "360 400 400"}
                to={i % 2 === 0 ? "360 400 400" : "0 400 400"}
                dur={`${8 - i * 0.5}s`} repeatCount="indefinite"
              />
            </circle>
          ))}
        </>
      </g>
    </svg>
  );
};

export default WormholeVisualization;
