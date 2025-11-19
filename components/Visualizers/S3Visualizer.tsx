import React, { useState } from 'react';

const S3Visualizer: React.FC = () => {
  const [gxx, setGxx] = useState(1);
  const [gyy, setGyy] = useState(1);
  
  // We want to plot g_11 * (x^1)^2 + g_22 * (x^2)^2 = 1
  // This is an ellipse. 
  
  const safeGxx = Math.max(0.1, gxx);
  const safeGyy = Math.max(0.1, gyy);
  
  const rx = 1 / Math.sqrt(safeGxx);
  const ry = 1 / Math.sqrt(safeGyy);

  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative w-64 h-64 bg-zinc-900 border border-zinc-700 rounded-lg overflow-hidden mb-4 flex items-center justify-center">
        <svg width="100%" height="100%" viewBox="-3 -3 6 6" className="absolute top-0 left-0">
            <line x1="-3" y1="0" x2="3" y2="0" stroke="#3f3f46" strokeWidth="0.05" />
            <line x1="0" y1="-3" x2="0" y2="3" stroke="#3f3f46" strokeWidth="0.05" />
            
            {/* The "Unit" Circle defined by the metric */}
            <ellipse cx="0" cy="0" rx={rx} ry={ry} stroke="#ef4444" fill="rgba(239, 68, 68, 0.1)" strokeWidth="0.05" />
            
            {/* Standard Euclidean Unit Circle for reference */}
            <circle cx="0" cy="0" r="1" stroke="#52525b" strokeDasharray="0.1" strokeWidth="0.03" fill="none" />
        </svg>
      </div>

      <div className="w-full max-w-xs space-y-4">
        <div className="space-y-2">
             <div className="flex justify-between text-xs">
                <label className="flex items-center gap-1">g<sub>11</sub> (Cost of x<sup>1</sup>)</label>
                <span>{gxx.toFixed(1)}</span>
             </div>
             <input type="range" min="0.2" max="4" step="0.1" value={gxx} onChange={(e) => setGxx(Number(e.target.value))} className="w-full h-1 bg-zinc-700 rounded appearance-none accent-blue-500"/>

             <div className="flex justify-between text-xs">
                <label className="flex items-center gap-1">g<sub>22</sub> (Cost of x<sup>2</sup>)</label>
                <span>{gyy.toFixed(1)}</span>
             </div>
             <input type="range" min="0.2" max="4" step="0.1" value={gyy} onChange={(e) => setGyy(Number(e.target.value))} className="w-full h-1 bg-zinc-700 rounded appearance-none accent-blue-500"/>
        </div>
        <p className="text-xs text-zinc-400 italic">
          Note: Higher metric components mean "more distance per coordinate unit", so the unit circle (coordinate distance = 1) shrinks.
        </p>
      </div>
    </div>
  );
};

export default S3Visualizer;