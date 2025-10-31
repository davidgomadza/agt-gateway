import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

type ActionButtonsProps = {
  gateActivated: boolean;
  portalActive: boolean;
  isLoading: string | null;
  onActivate: () => void;
  onDeactivate: () => void;
  onRotate: () => void;
  onToggleWormhole: () => void;
  onTransit: () => void;
  canTransit: boolean;
  destinationName: string;
};

const ActionButton = ({ isLoading, loadingText, children, ...props }: any) => (
  <Button {...props}>
    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
    {isLoading ? loadingText : children}
  </Button>
);

const ActionButtons = ({
  gateActivated,
  portalActive,
  isLoading,
  onActivate,
  onDeactivate,
  onRotate,
  onToggleWormhole,
  onTransit,
  canTransit,
  destinationName,
}: ActionButtonsProps) => {
  return (
    <div className="mt-8 flex gap-4 flex-wrap justify-center">
      <ActionButton
        onClick={gateActivated ? onDeactivate : onActivate}
        disabled={!!isLoading}
        isLoading={isLoading === "Activating Gate..."}
        loadingText="Activating..."
        className={`px-8 py-4 rounded-lg font-bold transition-all shadow-lg font-headline text-base h-auto ${
          gateActivated
            ? 'bg-red-600 hover:bg-red-700 text-white shadow-red-500/50'
            : 'bg-cyan-600 hover:bg-cyan-700 text-white shadow-cyan-500/50'
        }`}
      >
        {gateActivated ? '🔴 DEACTIVATE GATE' : '🟢 ACTIVATE GATE'}
      </ActionButton>
      
      <ActionButton
        onClick={onRotate}
        disabled={!!isLoading}
        isLoading={isLoading === "Rotating Gimbal..."}
        loadingText="Rotating..."
        className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-bold transition-all shadow-lg shadow-purple-500/50 font-headline text-base h-auto"
      >
        🔄 ROTATE GIMBAL
      </ActionButton>

      <ActionButton
        onClick={onToggleWormhole}
        disabled={!gateActivated || !!isLoading || !canTransit}
        isLoading={isLoading === "Generating Wormhole..."}
        loadingText="Generating..."
        className={`px-8 py-4 rounded-lg font-bold transition-all shadow-lg font-headline text-base h-auto ${
          !gateActivated || !canTransit
            ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
            : portalActive
            ? 'bg-yellow-600 hover:bg-yellow-700 text-white shadow-yellow-500/50'
            : 'bg-green-600 hover:bg-green-700 text-white shadow-green-500/50'
        }`}
      >
        {portalActive ? '🌀 CLOSE WORMHOLE' : '🌀 OPEN WORMHOLE'}
      </ActionButton>

      <Button
        onClick={onTransit}
        disabled={!gateActivated || !portalActive || !!isLoading || !canTransit}
        className={`px-8 py-4 rounded-lg font-bold transition-all shadow-lg font-headline text-base h-auto ${
          !gateActivated || !portalActive || !canTransit
            ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
            : 'bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white shadow-orange-500/50 animate-pulse'
        }`}
      >
        🚀 TRANSIT TO {destinationName.toUpperCase()}
      </Button>
    </div>
  );
};

export default ActionButtons;
