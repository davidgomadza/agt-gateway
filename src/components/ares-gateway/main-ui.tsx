'use client';
import { useState, useEffect } from 'react';
import { useToast } from "@/hooks/use-toast";
import ControlPanel from './control-panel';
import SafetyWarning from './safety-warning';
import GateVisualization from './gate-visualization';
import MarsPlazaVisualization from './mars-plaza-visualization';
import ActionButtons from './action-buttons';
import CaptchaModal from './captcha-modal';
import { rotateGimbal, generateWormhole, activateGate } from '@/app/actions';
import WormholeVisualization from './wormhole-visualization';
import { Button } from '../ui/button';

type View = 'gate' | 'mars' | 'wormhole';

const MainUI = () => {
  const { toast } = useToast();
  const [activeView, setActiveView] = useState<View>('gate');
  const [gateActivated, setGateActivated] = useState(false);
  const [gateRotation, setGateRotation] = useState(0);
  const [marsPlateActive, setMarsPlateActive] = useState(false);
  const [portalActive, setPortalActive] = useState(false);
  const [transitInProgress, setTransitInProgress] = useState(false);
  const [agtSpoken, setAgtSpoken] = useState(false);
  const [showSafetyWarning, setShowSafetyWarning] = useState(false);
  const [diamondRotation, setDiamondRotation] = useState(0);

  const [isLoading, setIsLoading] = useState<string | null>(null);
  const [isCaptchaOpen, setIsCaptchaOpen] = useState(false);

  useEffect(() => {
    if (gateActivated) {
      const interval = setInterval(() => {
        setDiamondRotation(prev => (prev + 2) % 360);
      }, 50);
      return () => clearInterval(interval);
    }
  }, [gateActivated]);

  const handleGateActivation = async (captchaSolution: string, challengeId: string) => {
    setIsLoading("Activating Gate...");
    try {
      const result = await activateGate(
        '00083678902848678908888',
        '000888888888888888867890',
        captchaSolution,
        challengeId
      );
      setGateActivated(true);
      toast({
        title: "Gate Activation Successful",
        description: "Diagnostics complete. Gate is now online.",
      });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Activation Failed",
        description: error.message,
      });
      setGateActivated(false);
    } finally {
      setIsLoading(null);
      setIsCaptchaOpen(false);
    }
  };

  const handleDeactivation = () => {
    setGateActivated(false);
    setPortalActive(false);
    setAgtSpoken(false);
    toast({ title: "Gate Deactivated", description: "System returned to standby." });
  };

  const handleGimbalRotation = async () => {
    setIsLoading("Rotating Gimbal...");
    const newRotation = (gateRotation + 45) % 360;
    try {
      const result = await rotateGimbal(newRotation);
      if (result.isSafe) {
        setGateRotation(newRotation);
        toast({
          title: "Gimbal Rotated",
          description: `New orientation: ${newRotation}°. ${result.reason}`,
        });
      } else {
        toast({
          variant: "destructive",
          title: "Rotation Unsafe",
          description: result.reason,
        });
      }
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Rotation Error",
        description: error.message,
      });
    } finally {
      setIsLoading(null);
    }
  };

  const handleWormholeToggle = async () => {
    if (portalActive) {
      setPortalActive(false);
      setActiveView('gate');
      toast({ title: "Wormhole Closed" });
      return;
    }
    setIsLoading("Generating Wormhole...");
    try {
      const result = await generateWormhole();
      setPortalActive(true);
      setActiveView('wormhole');
      toast({
        title: "Wormhole Generated",
        description: `Stability: ${result.stabilityScore}%. Frequency: ${result.compensatedFrequency}`,
      });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Wormhole Failed",
        description: error.message,
      });
    } finally {
      setIsLoading(null);
    }
  };

  const handleTransit = () => {
    setTransitInProgress(true);
    toast({ title: "Transit Initiated", description: "Transporting to Mars... Flight time: 8.9 seconds." });
    setTimeout(() => {
      setActiveView('mars');
      setTransitInProgress(false);
      // Reset for return trip
      setGateActivated(false);
      setPortalActive(false);
      setAgtSpoken(false);
    }, 2000);
  };

  return (
    <>
      <ControlPanel gateActivated={gateActivated} />
      <SafetyWarning show={showSafetyWarning} />
      <CaptchaModal 
        isOpen={isCaptchaOpen}
        onClose={() => setIsCaptchaOpen(false)}
        onSolve={handleGateActivation}
      />
      
      <div className="flex gap-4 mb-6 z-40">
        <button
          onClick={() => setActiveView('gate')}
          disabled={activeView === 'wormhole'}
          className={`px-6 py-3 rounded-lg font-bold transition-all font-headline ${
            activeView === 'gate'
              ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-500/50'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          } ${activeView === 'wormhole' ? 'cursor-not-allowed opacity-50' : ''}`}
        >
          🌍 EARTH GATE
        </button>
        <button
          onClick={() => setActiveView('mars')}
           disabled={activeView === 'wormhole'}
          className={`px-6 py-3 rounded-lg font-bold transition-all font-headline ${
            activeView === 'mars'
              ? 'bg-red-600 text-white shadow-lg shadow-red-500/50'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          } ${activeView === 'wormhole' ? 'cursor-not-allowed opacity-50' : ''}`}
        >
          🔴 MARS PLAZA VILLA
        </button>
      </div>

      {activeView === 'gate' && (
        <div className="w-full max-w-6xl flex flex-col items-center">
          <GateVisualization
            gateActivated={gateActivated}
            gateRotation={gateRotation}
            marsPlateActive={marsPlateActive}
            setMarsPlateActive={setMarsPlateActive}
            setShowSafetyWarning={setShowSafetyWarning}
            diamondRotation={diamondRotation}
          />
          
          <ActionButtons
            gateActivated={gateActivated}
            portalActive={portalActive}
            marsPlateActive={marsPlateActive}
            agtSpoken={agtSpoken}
            isLoading={isLoading}
            onActivate={() => setIsCaptchaOpen(true)}
            onDeactivate={handleDeactivation}
            onRotate={handleGimbalRotation}
            onToggleWormhole={handleWormholeToggle}
            onSpeakAgt={() => {
              setAgtSpoken(true);
              toast({title: "AGT Confirmed", description: "Voice print matched. Ready for transit."})
            }}
            onTransit={handleTransit}
          />
        </div>
      )}

      {activeView === 'wormhole' && (
        <div className="w-full max-w-6xl flex flex-col items-center">
          <WormholeVisualization />
          <div className="mt-8 flex gap-4 flex-wrap justify-center">
             <Button
              onClick={handleWormholeToggle}
              className="px-8 py-4 rounded-lg font-bold transition-all shadow-lg font-headline text-base h-auto bg-yellow-600 hover:bg-yellow-700 text-white shadow-yellow-500/50"
            >
              🌀 CLOSE WORMHOLE
            </Button>
            <Button
              onClick={handleTransit}
              disabled={!agtSpoken || !!isLoading}
              className={`px-8 py-4 rounded-lg font-bold transition-all shadow-lg font-headline text-base h-auto ${
                !agtSpoken
                  ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white shadow-orange-500/50 animate-pulse'
              }`}
            >
              🚀 TRANSIT TO MARS
            </Button>
          </div>
        </div>
      )}
      
      {activeView === 'mars' && (
        <MarsPlazaVisualization />
      )}

      {transitInProgress && (
        <div className="fixed inset-0 bg-cyan-500 bg-opacity-30 flex items-center justify-center z-50 animate-pulse">
          <div className="text-white text-4xl font-bold font-headline text-center">
            ⚡ TRANSPORTING TO MARS ⚡
            <div className="text-xl mt-4 font-body">Flight Time: 8.9 seconds</div>
          </div>
        </div>
      )}
    </>
  );
};

export default MainUI;
