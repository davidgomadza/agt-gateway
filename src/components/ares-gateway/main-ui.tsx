'use client';
import { useState, useEffect } from 'react';
import { useToast } from "@/hooks/use-toast";
import ControlPanel from './control-panel';
import SafetyWarning from './safety-warning';
import MarsPlazaVisualization from './mars-plaza-visualization';
import ActionButtons from './action-buttons';
import CaptchaModal from './captcha-modal';
import { rotateGimbal, generateWormhole, activateGate } from '@/app/actions';
import WormholeVisualization from './wormhole-visualization';
import { Button } from '../ui/button';
import InteractiveGate from './interactive-gate';
import { Minus, Plus } from 'lucide-react';
import TransitVisualization from './transit-visualization';

type View = 'gate' | 'mars' | 'wormhole' | 'construct';

const MainUI = () => {
  const { toast } = useToast();
  const [activeView, setActiveView] = useState<View>('gate');
  const [gateActivated, setGateActivated] = useState(false);
  const [gateRotation, setGateRotation] = useState(0);
  const [portalActive, setPortalActive] = useState(false);
  const [transitInProgress, setTransitInProgress] = useState(false);
  const [showSafetyWarning, setShowSafetyWarning] = useState(false);
  
  const [gateStatusText, setGateStatusText] = useState('STANDBY');
  const [gateStatusClass, setGateStatusClass] = useState('');
  const [canTransit, setCanTransit] = useState(false);
  const [travelerStanding, setTravelerStanding] = useState(false);
  const [destinationCode, setDestinationCode] = useState('000888888888888888886789028678902867890286789028678888888777666555444333222111000867810236782345678901');
  const [destinationName, setDestinationName] = useState('Mars');


  const [isLoading, setIsLoading] = useState<string | null>(null);
  const [isCaptchaOpen, setIsCaptchaOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  
  useEffect(() => {
    if (gateActivated && portalActive) {
      setCanTransit(true);
    } else {
      setCanTransit(false);
    }
  }, [gateActivated, portalActive]);


  const handleGateActivation = async (captchaSolution: string, challengeId: string) => {
    setIsLoading("Activating Gate...");
    setGateStatusText("Activating...");
    setGateStatusClass("ok");
    try {
      const result = await activateGate(
        '00083678902848678908888',
        '000888888888888888867890',
        captchaSolution,
        challengeId,
        destinationCode
      );
      setGateActivated(true);
      setDestinationName(result.destination.destinationName);
      toast({
        title: "Gate Activation Successful",
        description: `System online. Destination: ${result.destination.destinationName}. Present key to proceed.`,
      });
      setGateStatusText("AUTHORIZED");
      setGateStatusClass("ok");
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Activation Failed",
        description: error.message,
      });
      setGateActivated(false);
      setGateStatusText("Activation Failed");
      setGateStatusClass("danger");
    } finally {
      setIsLoading(null);
      setIsCaptchaOpen(false);
    }
  };

  const handleDeactivation = () => {
    setGateActivated(false);
    setPortalActive(false);
    setCanTransit(false);
    setTravelerStanding(false);
    setGateStatusText("STANDBY");
    setGateStatusClass("");
    setDestinationName("Mars");
    toast({ title: "Gate Deactivated", description: "System returned to standby." });
  };

  const handleGimbalRotation = async () => {
    if (travelerStanding) {
      toast({
        variant: "destructive",
        title: "Rotation Locked",
        description: "Cannot rotate gimbal while a traveler is on the Mars Plate.",
      });
      return;
    }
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
      setPortalActive(false);
    } finally {
      setIsLoading(null);
    }
  };

  const handleTransit = () => {
    setTransitInProgress(true);
    toast({ title: "Transit Initiated", description: `Transporting to ${destinationName}... Flight time: 8.9 seconds.` });
    setTimeout(() => {
      setActiveView(destinationName.toLowerCase() as View);
      setTransitInProgress(false);
      // Reset for return trip
      handleDeactivation();
    }, 8900); // Match timer in visualization
  };

  if (transitInProgress) {
    return <TransitVisualization />;
  }

  if (isMinimized) {
    return (
      <Button
        onClick={() => setIsMinimized(false)}
        variant="outline"
        className="absolute top-4 right-4 z-50 bg-black/50 border-cyan-400 text-cyan-300 hover:bg-black/70 hover:text-cyan-200"
      >
        <Plus className="h-4 w-4 mr-2" />
        Restore UI
      </Button>
    );
  }

  return (
    <>
      <Button
        onClick={() => setIsMinimized(true)}
        variant="ghost"
        size="icon"
        className="absolute top-4 right-4 z-50 text-gray-400 hover:bg-white/10 hover:text-white"
      >
        <Minus className="h-5 w-5" />
        <span className="sr-only">Minimize UI</span>
      </Button>

      <ControlPanel 
        gateActivated={gateActivated} 
        statusText={gateStatusText}
        statusClass={gateStatusClass}
        destinationCode={destinationCode}
        setDestinationCode={setDestinationCode}
        destinationName={destinationName}
      />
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
          onClick={() => setActiveView(destinationName.toLowerCase() as View)}
           disabled={activeView === 'wormhole'}
          className={`px-6 py-3 rounded-lg font-bold transition-all font-headline ${
            activeView === destinationName.toLowerCase()
              ? 'bg-red-600 text-white shadow-lg shadow-red-500/50'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          } ${activeView === 'wormhole' ? 'cursor-not-allowed opacity-50' : ''}`}
        >
          {destinationName === 'Mars' ? '🔴 MARS PLAZA VILLA' : `🪐 ${destinationName.toUpperCase()}`}
        </button>
      </div>

      {activeView === 'gate' && (
        <div className="w-full max-w-6xl flex flex-col items-center">
          <InteractiveGate
            isGateActivated={gateActivated}
            orientation={gateRotation}
            setOrientation={setGateRotation}
            setStatus={setGateStatusText}
            setStatusClass={setGateStatusClass}
            setCanTransit={setCanTransit}
            onToggleWormhole={handleWormholeToggle}
            isTravelerStanding={travelerStanding}
            setTravelerStanding={setTravelerStanding}
          />
          
          <ActionButtons
            gateActivated={gateActivated}
            portalActive={portalActive}
            isLoading={isLoading}
            onActivate={() => setIsCaptchaOpen(true)}
            onDeactivate={handleDeactivation}
            onRotate={handleGimbalRotation}
            onToggleWormhole={handleWormholeToggle}
            onTransit={handleTransit}
            canTransit={canTransit}
            destinationName={destinationName}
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
              disabled={!canTransit || !!isLoading}
              className={`px-8 py-4 rounded-lg font-bold transition-all shadow-lg font-headline text-base h-auto ${
                !canTransit
                  ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white shadow-orange-500/50 animate-pulse'
              }`}
            >
              🚀 TRANSIT TO {destinationName.toUpperCase()}
            </Button>
          </div>
        </div>
      )}
      
      {activeView === 'mars' && (
        <MarsPlazaVisualization />
      )}
      
      {activeView === 'construct' && (
        <div className='text-center'>
          <h1 className='text-4xl font-bold text-yellow-400'>Welcome to the Construct</h1>
          <p className='text-xl mt-4 text-gray-300'>This is a virtual reality space. Anything is possible here.</p>
        </div>
      )}
    </>
  );
};

export default MainUI;
