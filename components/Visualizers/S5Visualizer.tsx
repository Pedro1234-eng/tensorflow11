import React, { useState, useEffect } from 'react';

const S5Visualizer: React.FC = () => {
  const [curvature, setCurvature] = useState(1); // Affects "cone" steepness or rotation rate
  const [position, setPosition] = useState(0); // 0 to 1 path

  // Simulate moving a vector along a path on a curved surface
  // If flat (curvature 0), vector angle stays 0.
  // If curved, vector angle changes by -curvature * position
  
  // Let's visualize this as a "Radar" view where the vector rotates as it moves around a circle
  // representing parallel transport around a latitude.
  
  // Auto-animate
  useEffect(() => {
      const interval = setInterval(() => {
          setPosition(p => (p + 0.01) % 1);
      }, 20);
      return () => clearInterval(interval);
  }, []);

  const pathAngle = position * 2 * Math.PI; // Where we are on the circle
  const vectorAngle = -curvature * pathAngle; // How much the vector has rotated relative to the path

  // Position on circle
  const R = 80;
  const cx = 0;
  const cy = 0;
  const px = cx + R * Math.cos(pathAngle);
  const py = cy + R * Math.sin(pathAngle);

  // Vector components (local to the point, but let's draw it relative to world to show rotation)
  // Wait, parallel transport means it tries to stay "constant", but curvature twists it.
  // Let's just show the vector tip.
  const vLen = 30;
  const vx = vLen * Math.cos(vectorAngle + pathAngle + Math.PI/2); // Tangent + rotation?
  // Let's simplify: 
  // Vector starts pointing North.
  // As we move East (angle 0 to 2pi), the vector rotates locally by alpha.
  // In the 2D projection:
  const vecX = vLen * Math.cos(vectorAngle);
  const vecY = vLen * Math.sin(vectorAngle);


  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative w-64 h-64 bg-zinc-900 border border-zinc-700 rounded-lg overflow-hidden mb-4 flex items-center justify-center">
        <svg width="100%" height="100%" viewBox="-120 -120 240 240" className="absolute">
            {/* The Path (Circle) */}
            <circle cx="0" cy="0" r={R} stroke="#3f3f46" strokeWidth="2" fill="none" />
            
            {/* The Mover */}
            <g transform={`translate(${px}, ${py})`}>
                <circle r="5" fill="#fbbf24" />
                {/* The Vector being Transported */}
                <line x1="0" y1="0" x2={vecX} y2={vecY} stroke="#ef4444" strokeWidth="3" markerEnd="url(#arrowhead)" />
            </g>
            
            {/* Ghost of original vector at start */}
            <g transform={`translate(${R}, 0)`}>
                 <line x1="0" y1="0" x2={vLen} y2="0" stroke="#ef4444" strokeWidth="1" opacity="0.3" />
            </g>

            <text x="-100" y="-100" fill="white" fontSize="10">Parallel Transport</text>
        </svg>
      </div>

      <div className="w-full max-w-xs space-y-4">
        <div className="flex justify-between text-sm">
          <span>Curvature (Holonomy): {curvature.toFixed(2)}</span>
        </div>
        <input
          type="range"
          min="0"
          max="1.0"
          step="0.01"
          value={curvature}
          onChange={(e) => setCurvature(Number(e.target.value))}
          className="w-full h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-yellow-500"
        />
        <p className="text-xs text-zinc-400">
            If Curvature > 0, the vector does not return to its starting angle after a full loop (Holonomy).
        </p>
      </div>
    </div>
  );
};

export default S5Visualizer;