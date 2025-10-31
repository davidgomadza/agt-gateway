import { AlertTriangle } from 'lucide-react';

type SafetyWarningProps = {
  show: boolean;
};

const SafetyWarning = ({ show }: SafetyWarningProps) => {
  if (!show) return null;

  return (
    <div className="absolute top-4 right-4 bg-red-900 bg-opacity-95 p-4 rounded-lg border-2 border-red-500 max-w-sm z-50 shadow-2xl transition-opacity duration-300 animate-in fade-in">
      <div className="flex items-start gap-3">
        <AlertTriangle className="text-red-400 flex-shrink-0 animate-pulse" size={28} />
        <div className="text-red-200 text-sm">
          <div className="font-bold mb-2 text-base font-headline">⚠ CRITICAL WARNING ⚠</div>
          <div className="mb-2">MARS ENVIRONMENTAL HAZARDS:</div>
          <ul className="list-disc list-inside space-y-1 text-xs">
            <li>NO OXYGEN - Death in 8 seconds</li>
            <li>Temperature: -153°C to 20°C</li>
            <li>High cosmic radiation</li>
            <li>Thin atmosphere (CO₂)</li>
            <li>Only AGT/AJX survival: 26,386 days</li>
          </ul>
          <div className="mt-3 p-2 bg-black bg-opacity-40 rounded text-xs font-code">
            Historical Note: Elon Musk † 2 May 2036
            Died ignoring protocols. Stay at Plaza Villa only.
          </div>
        </div>
      </div>
    </div>
  );
};

export default SafetyWarning;
