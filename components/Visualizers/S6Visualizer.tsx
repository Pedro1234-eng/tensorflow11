import React, { useState, useEffect } from 'react';

const S6Visualizer: React.FC = () => {
  const [mass, setMass] = useState(1.0);
  
  // Geodesic Deviation Simulation
  
  const [time, setTime] = useState(0);
  
  useEffect(() => {
      const interval = setInterval(() => {
          setTime(t => (t + 0.05) % 10);
      }, 20);
      return () => clearInterval(interval);
  }, []);

  // Separation xi(t)
  const K = mass * 0.5;
  const separation = 40 * Math.cos(Math.sqrt(K) * time);
  
  // Vertical fall
  const yPos = -100 + time * 20; 

  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative w-64 h-64 bg-zinc-900 border border-zinc-700 rounded-lg overflow-hidden mb-4 flex items-center justify-center">
        <svg width="100%" height="100%" viewBox="-100 -100 200 200" className="absolute">
           {/* Gravitational Source */}
           <circle cx="0" cy="120" r={20 * mass} fill="#3f3f46" blur="2px" />
           <text x="-20" y="125" fill="#18181b" fontSize="8">MASS</text>

           {/* Geodesics (Trails) */}
           <path d={`M -40 -100 Q 0 100 0 120`} stroke="#3f3f46" strokeWidth="1" strokeDasharray="2" fill="none" opacity="0.5"/>
           <path d={`M 40 -100 Q 0 100 0 120`} stroke="#3f3f46" strokeWidth="1" strokeDasharray="2" fill="none" opacity="0.5"/>

           {/* Particles */}
           <circle cx={-separation} cy={yPos} r="4" fill="#3b82f6" />
           <circle cx={separation} cy={yPos} r="4" fill="#3b82f6" />
           
           {/* Connecting vector (Deviation vector) */}
           <line x1={-separation} y1={yPos} x2={separation} y2={yPos} stroke="#ef4444" strokeWidth="2" opacity="0.7" />

           {/* Label using Greek xi for separation vector magnitude */}
           <text x="-90" y="-80" fill="white" fontSize="10" fontFamily="serif">Deviation ξ</text>
        </svg>
      </div>

      <div className="w-full max-w-xs space-y-4">
        <div className="flex justify-between text-sm">
          <span>Space Curvature (Mass): {mass.toFixed(1)}</span>
        </div>
        <input
          type="range"
          min="0.1"
          max="3.0"
          step="0.1"
          value={mass}
          onChange={(e) => setMass(Number(e.target.value))}
          className="w-full h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
        />
        <p className="text-xs text-zinc-400">
           In flat space (Mass=0), parallel lines never meet. In curved space, geodesics converge due to the Riemann tensor R<sup>μ</sup><sub>νρσ</sub>.
        </p>
      </div>
    </div>
  );
};

export default S6Visualizer;