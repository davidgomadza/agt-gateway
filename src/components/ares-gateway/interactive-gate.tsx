'use client';

import { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

type InteractiveGateProps = {
  isGateActivated: boolean;
  orientation: number;
  setOrientation: (deg: number) => void;
  setStatus: (text: string, className?: string) => void;
  setStatusClass: (className: string) => void;
  setCanTransit: (can: boolean) => void;
  onToggleWormhole: () => void;
  isTravelerStanding: boolean;
  setTravelerStanding: (standing: boolean) => void;
};

const ownerKey = 'davidgomadza';
const longKey = 'ajuttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttjuer.start';

type Diamond = {
  x: number;
  y: number;
  rotation: number;
};

const InteractiveGate = ({
  isGateActivated,
  orientation,
  setOrientation,
  setStatus,
  setStatusClass,
  setCanTransit,
  onToggleWormhole,
  isTravelerStanding,
  setTravelerStanding
}: InteractiveGateProps) => {
  const [presentedKey, setPresentedKey] = useState<string | null>(null);
  const [travelerSaidAGT, setTravelerSaidAGT] = useState(false);
  const [isMagOn, setIsMagOn] = useState(false);
  const [isPortalOpen, setIsPortalOpen] = useState(false);
  const [spinDiamonds, setSpinDiamonds] = useState(false);
  const [diamonds, setDiamonds] = useState<Diamond[]>([]);
  
  const svgRef = useRef<SVGSVGElement>(null);
  const outerGimbalRef = useRef<SVGGElement>(null);
  const keyInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Generate diamonds on the client-side to avoid hydration mismatch
    const generatedDiamonds = Array.from({ length: 84 }).map((_, i) => {
      const a = (i / 84) * Math.PI * 2 - Math.PI / 2; // start at top (north)
      const x = Math.cos(a) * (280 - 40);
      const y = Math.sin(a) * (280 - 40);
      const rotation = (a * 180 / Math.PI) + 90;
      return { x, y, rotation };
    });
    setDiamonds(generatedDiamonds);
  }, []);

  useEffect(() => {
    if (!isGateActivated) {
      // Reset all states on deactivation
      setPresentedKey(null);
      setTravelerStanding(false);
      setTravelerSaidAGT(false);
      setIsMagOn(false);
      setIsPortalOpen(false);
      setSpinDiamonds(false);
      setCanTransit(false);
      setStatus('STANDBY');
      setStatusClass('');
    }
  }, [isGateActivated, setCanTransit, setStatus, setStatusClass, setTravelerStanding]);

  const handlePresentKey = () => {
    if (!isGateActivated) {
      setStatus('Gate is not active. Activate the gate first.', 'danger');
      setStatusClass('danger');
      return;
    }
    const val = keyInputRef.current?.value.trim();
    if (!val) {
      setStatus('No key presented', 'danger');
      setStatusClass('danger');
      setPresentedKey(null);
      return;
    }
    setPresentedKey(val);
    if (val === ownerKey || val === longKey) {
      setStatus('Authorized key detected — ready', 'ok');
      setStatusClass('ok');
      setIsMagOn(true);
    } else {
      setStatus('Unauthorized key — field disruption!', 'danger');
      setStatusClass('danger');
      setIsMagOn(false);
      // visual disruption: briefly flash diamonds
    }
  };

  const attemptOpenPortal = () => {
    if (!isGateActivated) {
        setStatus('Gate not activated.', 'danger');
        return;
    }
    if (!presentedKey || !(presentedKey === ownerKey || presentedKey === longKey)) {
      setStatus('Portal refused: correct magnetic key required', 'danger');
      setStatusClass('danger');
      return;
    }
    if (!isTravelerStanding) {
      setStatus('Portal refused: no traveller on Mars Plate', 'danger');
      setStatusClass('danger');
      return;
    }
    if (!travelerSaidAGT) {
      setStatus('Portal refused: activation word "agt" not detected', 'danger');
      setStatusClass('danger');
      return;
    }
    
    // Success sequence
    setStatus('Authorization verified. Charging magnet, diamonds engaging...', 'ok');
    setStatusClass('ok');
    setCanTransit(true);
    setIsMagOn(true);
    setSpinDiamonds(true);
    
    setTimeout(() => {
      setIsPortalOpen(true);
      setStatus('Portal open. Standby for transit.', 'ok');
      onToggleWormhole(); // This will trigger the view change
    }, 900);
  };

  return (
    <div className="w-full max-w-4xl">
        <svg id="gateSVG" ref={svgRef} viewBox="-520 -520 1040 1040" xmlns="http://www.w3.org/2000/svg" aria-label="DavidGomadza Gate to Mars" className='w-full h-auto'>
            <defs>
                <radialGradient id="portalGrad" cx="50%" cy="40%">
                <stop offset="0%" stopColor="#121826" />
                <stop offset="40%" stopColor="#0b1220" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.95" />
                </radialGradient>
                <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="6" result="b" />
                <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
            </defs>

            <g transform="translate(0,220)">
                <ellipse rx="330" ry="60" fill="rgba(0,0,0,0.5)"/>
            </g>

            <g id="outerGimbal" ref={outerGimbalRef} className="filter drop-shadow-lg" transform={`rotate(${orientation})`}>
                <circle r="360" fill="none" stroke="#1f2530" strokeWidth="28" />
                <path d="M-360 0 A360 360 0 0 1 360 0" fill="none" stroke="#0f2740" strokeWidth="6" strokeLinecap="round" />
            </g>

            <g transform="scale(0.86)">
                <g id="innerGimbal">
                <circle r="260" fill="#11141a" stroke="#20242a" strokeWidth="6" />
                <circle r="200" fill="none" stroke="#23282e" strokeWidth="10" />
                </g>
            </g>

            <g id="compass" transform="translate(0,-420)">
                <g id="northArrow" transform={`rotate(${-orientation})`}>
                <path d="M0 0 L-10 -28 L10 -28 Z" fill="#e6faff"/>
                </g>
                <text x="0" y="-38" fill="#aee8ff" fontSize="12" textAnchor="middle">N</text>
            </g>
            
            <g id="diamondRing" transform={`rotate(${-orientation})`}>
                {diamonds.map(({x, y, rotation}, i) => (
                    <g key={i} transform={`translate(${x},${y}) rotate(${rotation})`} className={cn('transform-gpu transition-transform duration-200', spinDiamonds && 'animate-diamond-spin')}>
                        <polygon points="0,-12 6,0 0,12 -6,0" fill="#cfe9ff" stroke="#8fbfe0" strokeWidth="0.8"/>
                    </g>
                ))}
            </g>

            <g id="portal" className={cn(isMagOn && 'mag-on', isPortalOpen && 'portal-open')}>
                <circle r="140" fill="url(#portalGrad)" stroke="#0b1b24" strokeWidth="12" />
                <g id="magLining" className={cn('transition-opacity', isMagOn ? 'opacity-100' : 'opacity-20')}>
                    <circle r="142" fill="none" stroke="hsl(var(--accent))" strokeWidth="8" strokeDasharray="6 8" />
                    <circle r="155" fill="none" stroke="hsl(var(--accent))" strokeWidth="3" opacity="0.6"/>
                </g>
                <g className={cn('mix-blend-screen transition-opacity duration-500', isPortalOpen ? 'opacity-100 animate-swirl' : 'opacity-0')}>
                    <path d="M-80 0 A80 80 0 1 1 80 0 A80 80 0 1 1 -80 0" fill="none" stroke="#7dd3fc" strokeWidth="3" opacity="0.45"/>
                </g>

                <g id="marsPlate" className="cursor-pointer" role="button" aria-label="Mars Plate - Stand here"
                onClick={() => {
                    if (!isGateActivated) return;
                    const newStanding = !isTravelerStanding;
                    setTravelerStanding(newStanding);
                    if (newStanding) {
                        setStatus('Traveller standing on Mars Plate — awaiting "agt"', 'ok');
                        setStatusClass('ok');
                    } else {
                        setStatus('Traveller stepped off plate', '');
                        setStatusClass('');
                    }
                }}>
                    <circle r="48" fill={isTravelerStanding ? '#e6f7ff' : '#eef2f7'} stroke="#bdc7d6" strokeWidth="4" />
                    <circle r="36" fill="transparent" stroke="#91a7c1" strokeWidth="2" />
                    <text x="0" y="6" fill="#102230" fontSize="11" textAnchor="middle" fontWeight="700">MARS PLATE</text>
                </g>
            </g>
            
            <g id="southEntrance" transform="translate(0,260)">
                <ellipse rx="86" ry="40" fill="#07121a" stroke="#1c2b33" strokeWidth="8"/>
                <text x="0" y="6" fill="#9fbfdc" fontSize="12" textAnchor="middle">SOUTH ENTRANCE</text>
            </g>
            
            <g id="magField" className={cn('transition-opacity', isMagOn ? 'opacity-90' : 'opacity-0')}>
                <circle r="220" fill="none" stroke="hsl(var(--accent))" strokeWidth="24" opacity="0.05" />
                <circle r="300" fill="none" stroke="hsl(var(--accent))" strokeWidth="6" opacity="0.03" />
            </g>
        </svg>

        <div className="mt-4 p-4 bg-black/30 rounded-lg w-full max-w-md mx-auto grid grid-cols-1 gap-4">
          <div>
            <label className="text-sm text-gray-400 block mb-1">Magnetic Key Signature:</label>
            <div className="flex gap-2">
                <input ref={keyInputRef} type="text" placeholder="enter key (e.g., davidgomadza)" className="flex-grow bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-white focus:ring-cyan-500 focus:border-cyan-500"/>
                <button onClick={handlePresentKey} className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-md">Present</button>
            </div>
          </div>
          <div className='flex gap-2'>
             <button
                onClick={() => {
                    if (!isGateActivated) return;
                    setTravelerSaidAGT(true);
                    setStatus('Spoken "agt" detected. Proceed with portal attempt.', 'ok');
                    setStatusClass('ok');
                }}
                disabled={!isGateActivated}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md disabled:bg-gray-600 disabled:cursor-not-allowed">
                Say "agt"
            </button>
            <button
                onClick={attemptOpenPortal}
                disabled={!isGateActivated || !travelerSaidAGT || !isTravelerStanding}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-md disabled:bg-gray-600 disabled:cursor-not-allowed">
                Attempt Open Portal
            </button>
          </div>
        </div>
    </div>
  );
};

export default InteractiveGate;
