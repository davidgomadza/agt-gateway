'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MapPin, Home, Users, Clock, Video } from 'lucide-react';

type Rock = {
  id: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
};

const MarsPlazaVisualization = () => {
  const [rocks, setRocks] = useState<Rock[]>([]);
  const marsVillaImage = PlaceHolderImages.find(img => img.id === 'mars-villa-view');

  useEffect(() => {
    const generatedRocks = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 1200,
      y: 420 + Math.random() * 380,
      size: Math.random() * 20 + 5,
      rotation: Math.random() * 360,
    }));
    setRocks(generatedRocks);
  }, []);

  return (
    <div className="w-full max-w-7xl bg-black/30 p-4 rounded-lg border border-red-800 shadow-lg">
      <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden border-2 border-red-500/50">
        <svg viewBox="0 0 1200 800" className="w-full h-full absolute inset-0">
          <defs>
            <linearGradient id="marsSky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffa07a" />
              <stop offset="50%" stopColor="#ff7f50" />
              <stop offset="100%" stopColor="#cd5c5c" />
            </linearGradient>
            <linearGradient id="marsTerrain" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#d2691e" />
              <stop offset="100%" stopColor="#8b4513" />
            </linearGradient>
            <linearGradient id="villaGlass" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#e0f7fa" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#b2ebf2" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="villaMetal" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#cfd8dc" />
              <stop offset="50%" stopColor="#eceff1" />
              <stop offset="100%" stopColor="#b0bec5" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="1200" height="400" fill="url(#marsSky)" />
          <path d="M 0 350 Q 200 250 400 300 T 800 280 T 1200 320 L 1200 400 L 0 400 Z" fill="#b8860b" opacity="0.4" />
          <path d="M 0 380 Q 300 300 600 340 T 1200 360 L 1200 400 L 0 400 Z" fill="#cd853f" opacity="0.5" />
          <rect x="0" y="400" width="1200" height="400" fill="url(#marsTerrain)" />

          {rocks.map(rock => (
            <ellipse
              key={rock.id}
              cx={rock.x}
              cy={rock.y}
              rx={rock.size}
              ry={rock.size / 2}
              fill="#5d3a1a"
              opacity={0.7}
              transform={`rotate(${rock.rotation} ${rock.x} ${rock.y})`}
            />
          ))}

          <g transform="translate(300 250)">
            <path d="M 0 350 L 100 250 L 500 250 L 600 350 Z" fill="url(#villaMetal)" stroke="#b0bec5" strokeWidth="2" />
            <path d="M 100 250 L 150 100 L 450 100 L 500 250 Z" fill="url(#villaGlass)" stroke="url(#villaMetal)" strokeWidth="4" />
            <rect x="150" y="100" width="300" height="150" fill="url(#villaGlass)" />
            <path d="M 200 100 A 100 80 0 0 1 400 100" fill="url(#villaMetal)" stroke="#b0bec5" strokeWidth="3" />
            <rect x="580" y="200" width="40" height="150" fill="url(#villaMetal)" stroke="#b0bec5" strokeWidth="2" />
            <circle cx="600" cy="180" r="30" fill="url(#villaGlass)" stroke="url(#villaMetal)" strokeWidth="3" />
          </g>

          <foreignObject x="650" y="550" width="500" height="220">
            <div className="w-full h-full bg-black/70 border-2 border-red-500/50 rounded-lg p-4 text-white font-body flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-bold text-red-400 mb-4 font-headline flex items-center gap-2">
                  <MapPin /> PLAZA VILLA - MARS
                </h2>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                  <div className="flex items-center gap-2"><Home size={16} className="text-red-400" /><span>Status:</span> <span className="text-green-400 font-bold">OPERATIONAL</span></div>
                  <div className="flex items-center gap-2"><Users size={16} className="text-red-400" /><span>Occupancy:</span> <span>3 / 12</span></div>
                  <div className="flex items-center gap-2"><Clock size={16} className="text-red-400" /><span>Local Time:</span> <span>14:38 SOL 245</span></div>
                  <div className="flex items-center gap-2"><Video size={16} className="text-red-400" /><span>Camera Feed:</span> <span className="text-green-400">LIVE</span></div>
                </div>
              </div>
              <p className="text-xs text-red-200/80 mt-4">Welcome to Plaza Villa. Atmospheric pressure and life support systems are nominal. Please remain within the designated safe zones.</p>
            </div>
          </foreignObject>
          
          <foreignObject x="50" y="550" width="576" height="220">
            <div className="w-full h-full p-2 bg-black/70 border-2 border-red-500/50 rounded-lg">
                {marsVillaImage && (
                    <Image 
                        src={marsVillaImage.imageUrl}
                        alt={marsVillaImage.description}
                        data-ai-hint={marsVillaImage.imageHint}
                        width={1024}
                        height={576}
                        className="object-cover w-full h-full rounded-md"
                    />
                )}
                 <div className="absolute top-4 left-4 bg-red-800/80 text-white px-2 py-1 rounded text-xs font-code flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse"></div>
                    REC ● LIVE FEED - PLAZA VILLA CAM 1
                </div>
            </div>
          </foreignObject>

        </svg>
      </div>
    </div>
  );
};

export default MarsPlazaVisualization;
