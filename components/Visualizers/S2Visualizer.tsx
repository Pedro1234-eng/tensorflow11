import React, { useState } from 'react';

const S2Visualizer: React.FC = () => {
  const [t11, setT11] = useState(1);
  const [t12, setT12] = useState(0);
  const [t21, setT21] = useState(0);
  const [t22, setT22] = useState(1);

  // Grid points
  // We conceptually treat these as (x¹, x²)
  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative w-64 h-64 bg-zinc-900 border border-zinc-700 rounded-lg overflow-hidden mb-4">
        <svg width="100%" height="100%" viewBox="-3 -3 6 6" className="absolute top-0 left-0">
            {/* Original Grid (faint) */}
            <line x1="-3" y1="0" x2="3" y2="0" stroke="#3f3f46" strokeWidth="0.05" />
            <line x1="0" y1="-3" x2="0" y2="3" stroke="#3f3f46" strokeWidth="0.05" />

            {/* Transformed Grid Lines (Verticals) */}
            {[-1, 0, 1].map(gx => (
                <path key={`v${gx}`} d={`M ${gx * t11 + -2 * t12} ${-(gx * t21 + -2 * t22)} L ${gx * t11 + 2 * t12} ${-(gx * t21 + 2 * t22)}`} stroke="#3b82f6" strokeWidth="0.05" opacity="0.5" />
            ))}
             {/* Transformed Grid Lines (Horizontals) */}
             {[-1, 0, 1].map(gy => (
                <path key={`h${gy}`} d={`M ${-2 * t11 + gy * t12} ${-(-2 * t21 + gy * t22)} L ${2 * t11 + gy * t12} ${-(2 * t21 + gy * t22)}`} stroke="#3b82f6" strokeWidth="0.05" opacity="0.5" />
            ))}

            {/* Transformed Unit Vector e_1 (Red) */}
            <line x1="0" y1="0" x2={t11} y2={-t21} stroke="#ef4444" strokeWidth="0.1" />
            {/* Transformed Unit Vector e_2 (Green) */}
            <line x1="0" y1="0" x2={t12} y2={-t22} stroke="#10b981" strokeWidth="0.1" />
            
            <circle cx="0" cy="0" r="0.1" fill="white" />
        </svg>
      </div>

      <div className="w-full max-w-xs space-y-4">
        <div className="grid grid-cols-2 gap-x-4 gap-y-2">
             <label className="text-xs flex items-center gap-1">T<sup>1</sup><sub>1</sub> (Scale 1)</label>
             <input type="range" min="-2" max="2" step="0.1" value={t11} onChange={(e) => setT11(Number(e.target.value))} className="accent-red-500 h-1 bg-zinc-700 rounded appearance-none"/>
             
             <label className="text-xs flex items-center gap-1">T<sup>1</sup><sub>2</sub> (Shear 1)</label>
             <input type="range" min="-2" max="2" step="0.1" value={t12} onChange={(e) => setT12(Number(e.target.value))} className="accent-green-500 h-1 bg-zinc-700 rounded appearance-none"/>
             
             <label className="text-xs flex items-center gap-1">T<sup>2</sup><sub>1</sub> (Shear 2)</label>
             <input type="range" min="-2" max="2" step="0.1" value={t21} onChange={(e) => setT21(Number(e.target.value))} className="accent-red-500 h-1 bg-zinc-700 rounded appearance-none"/>
             
             <label className="text-xs flex items-center gap-1">T<sup>2</sup><sub>2</sub> (Scale 2)</label>
             <input type="range" min="-2" max="2" step="0.1" value={t22} onChange={(e) => setT22(Number(e.target.value))} className="accent-green-500 h-1 bg-zinc-700 rounded appearance-none"/>
        </div>
        <div className="text-center text-xs text-zinc-500 font-mono">
            Matrix T = [[{t11}, {t12}], [{t21}, {t22}]]
        </div>
      </div>
    </div>
  );
};

export default S2Visualizer;