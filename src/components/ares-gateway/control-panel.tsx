import { Shield } from 'lucide-react';

type ControlPanelProps = {
  gateActivated: boolean;
};

const ControlPanel = ({ gateActivated }: ControlPanelProps) => {
  return (
    <div className="absolute top-4 left-4 bg-black bg-opacity-90 p-4 rounded-lg border-2 border-cyan-400 text-cyan-300 text-xs max-w-md z-50 shadow-2xl">
      <div className="font-headline mb-3">
        <h1 className="text-yellow-400 font-bold mb-2 text-sm flex items-center gap-2">
          <Shield size={16} />
          DAVIDGOMADZA MARS GATE SYSTEM
        </h1>
        <div className="text-red-400 border-b border-red-500 pb-2 mb-2">⚠ RESTRICTED ACCESS - AGT REQUIRED</div>
      </div>
      
      <div className="space-y-1.5 text-[10px] font-code">
        <div className="flex justify-between">
          <span>Gate ID:</span>
          <span className="text-green-400">00083678902848678908888...</span>
        </div>
        <div className="flex justify-between">
          <span>Arrival Code:</span>
          <span className="text-blue-400">000888888888888888867890...</span>
        </div>
        <div className="flex justify-between">
          <span>Plaza Location:</span>
          <span className="text-purple-400">00008882867890386789...</span>
        </div>
        <div className="flex justify-between">
          <span>Status:</span>
          <span className={gateActivated ? "text-green-400 animate-pulse" : "text-gray-400"}>
            {gateActivated ? "ACTIVE & READY" : "STANDBY"}
          </span>
        </div>
        <div className="flex justify-between border-t border-gray-700 pt-2">
          <span>Min Longago:</span>
          <span className="text-yellow-400">12.00 seconds</span>
        </div>
        <div className="flex justify-between">
          <span>Human Longago:</span>
          <span className="text-red-500 font-bold">8.00 sec ⚠ FATAL</span>
        </div>
        <div className="flex justify-between border-t border-gray-700 pt-2">
          <span>Flight Time:</span>
          <span className="text-cyan-400">8.9 seconds</span>
        </div>
        <div className="flex justify-between">
          <span>Return (AJAX):</span>
          <span className="text-cyan-400">8.00000000002 minutes</span>
        </div>
        <div className="flex justify-between border-t border-gray-700 pt-2">
          <span>Max Stay (AJX):</span>
          <span className="text-green-400">26,386 days</span>
        </div>
        <div className="flex justify-between">
          <span>Auto-Return:</span>
          <span className="text-yellow-400">T-1 day before limit</span>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;
