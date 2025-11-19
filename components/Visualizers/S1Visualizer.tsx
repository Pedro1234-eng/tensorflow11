import React, { useState } from 'react';

const S1Visualizer: React.FC = () => {
  const [angle, setAngle] = useState(0); // Degrees
  
  // Vector coordinates (fixed in world space)
  // Let's say world vector is (100, -50) relative to center
  const vx_world = 100;
  const vy_world = -50;

  // Grid rotation
  const rad = (angle * Math.PI) / 180;
  
  // Calculate components in rotated frame
  // v' = R v
  // Rotation of axes by theta means coordinates transform by R(-theta)
  // x' = x cos(t) + y sin(t)
  // y' = -x sin(t) + y cos(t)
  const v_prime_x = vx_world * Math.cos(rad) + vy_world * Math.sin(rad);
  const v_prime_y = -vx_world * Math.sin(rad) + vy_world * Math.cos(rad);

  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative w-64 h-64 bg-zinc-900 border border-zinc-700 rounded-lg overflow-hidden mb-4">
        <svg width="100%" height="100%" viewBox="-150 -150 300 300" className="absolute top-0 left-0">
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#ef4444" />
            </marker>
            <marker id="axishead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#71717a" />
            </marker>
          </defs>
          
          {/* Rotatable Grid Group */}
          <g transform={`rotate(${-angle})`}>
            {/* Grid Lines */}
            <line x1="-150" y1="0" x2="150" y2="0" stroke="#52525b" strokeWidth="1" />
            <line x1="0" y1="-150" x2="0" y2="150" stroke="#52525b" strokeWidth="1" />
            {/* Ticks */}
            <line x1="100" y1="-5" x2="100" y2="5" stroke="#71717a" />
            <line x1="-5" y1="-50" x2="5" y2="-50" stroke="#71717a" />
            
            {/* Axes Labels which rotate with grid */}
            {/* e'_1 */}
            <text x="130" y="-10" fill="#a1a1aa" fontSize="12" fontFamily="serif">
                e
                <tspan dy="3" fontSize="9">1</tspan>
                <tspan dy="-3">'</tspan>
            </text>
            {/* e'_2 */}
            <text x="10" y="-130" fill="#a1a1aa" fontSize="12" fontFamily="serif">
                e
                <tspan dy="3" fontSize="9">2</tspan>
                <tspan dy="-3">'</tspan>
            </text>
          </g>

          {/* The Vector (Fixed in Space) */}
          <line x1="0" y1="0" x2={vx_world} y2={vy_world} stroke="#ef4444" strokeWidth="3" markerEnd="url(#arrowhead)" />
          
          {/* Components Visualization (Dashed) - Only show if requested, but helpful to see them change */}
           <g transform={`rotate(${-angle})`}>
             <line x1="0" y1="0" x2={v_prime_x} y2="0" stroke="#ef4444" strokeWidth="1" strokeDasharray="4" opacity="0.5"/>
             <line x1={v_prime_x} y1="0" x2={v_prime_x} y2={-v_prime_y} stroke="#ef4444" strokeWidth="1" strokeDasharray="4" opacity="0.5"/>
           </g>

        </svg>
      </div>

      <div className="w-full max-w-xs space-y-4">
        <div className="flex justify-between text-sm">
          <span>Grid Rotation: {angle}°</span>
        </div>
        <input
          type="range"
          min="-180"
          max="180"
          value={angle}
          onChange={(e) => setAngle(Number(e.target.value))}
          className="w-full h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
        />
        
        <div className="grid grid-cols-2 gap-4 text-xs font-mono bg-zinc-900 p-3 rounded border border-zinc-800">
          <div>
            <p className="text-zinc-500 mb-1">Invariant Components</p>
            <p>v<sup>1</sup>: {vx_world.toFixed(1)}</p>
            <p>v<sup>2</sup>: {-vy_world.toFixed(1)}</p>
          </div>
          <div>
            <p className="text-blue-400 mb-1">Rotated Components</p>
            <p>v'<sup>1</sup>: {v_prime_x.toFixed(1)}</p>
            <p>v'<sup>2</sup>: {-v_prime_y.toFixed(1)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default S1Visualizer;