import { Shield } from 'lucide-react';

type ControlPanelProps = {
  gateActivated: boolean;
  statusText: string;
  statusClass: string;
};

const ControlPanel = ({ gateActivated, statusText, statusClass }: ControlPanelProps) => {
  const getStatusClassName = () => {
    switch (statusClass) {
      case 'ok':
        return 'text-green-400';
      case 'danger':
        return 'text-red-500 font-bold';
      default:
        return 'text-gray-400';
    }
  };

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
          <span className="text-green-400 truncate">000836789028486...</span>
        </div>
        <div className="flex justify-between">
          <span>Status:</span>
          <span className={`${getStatusClassName()} animate-pulse`}>
            {statusText}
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
      </div>
      <div className="mt-3 p-2 bg-black bg-opacity-40 rounded text-xs font-code text-gray-400">
        <p className="font-bold text-gray-300">Accepted Keys (demo):</p>
        <p className='truncate'>davidgomadza</p>
        <p className='truncate'>ajuttttt...juer.start</p>
      </div>
    </div>
  );
};

export default ControlPanel;
