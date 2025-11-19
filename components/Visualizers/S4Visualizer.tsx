import React, { useState } from 'react';

const S4Visualizer: React.FC = () => {
  const [angle, setAngle] = useState(60); // Angle between axes in degrees
  
  // Vector V is fixed at (1, 1) in standard Cartesian space for simplicity of visualization logic
  // Wait, better: The vector V is fixed physically.
  const vx_cart = 1.5;
  const vy_cart = 1.0;

  // Basis vectors
  // e1 is along X axis
  // e2 is at angle 'angle'
  const e1_angle = 0;
  const e2_angle = (angle * Math.PI) / 180;

  // Contravariant components v^i (Projections parallel to axes)
  // V = v^1 e1 + v^2 e2
  const v2_contra = vy_cart / Math.sin(e2_angle);
  const v1_contra = vx_cart - v2_contra * Math.cos(e2_angle);

  // Covariant components v_i (Dot products with basis)
  // v_1 = V . e1
  const v1_cov = vx_cart * 1 + vy_cart * 0;
  const v2_cov = vx_cart * Math.cos(e2_angle) + vy_cart * Math.sin(e2_angle);

  // Scaling factor for drawing to fit box
  const S = 50; 

  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative w-64 h-64 bg-zinc-900 border border-zinc-700 rounded-lg overflow-hidden mb-4 flex items-center justify-center">
        <svg width="100%" height="100%" viewBox="-50 -150 200 200" className="absolute bottom-0 left-0 ml-8 mb-8 overflow-visible">
            {/* Origin */}
            <circle cx="0" cy="0" r="2" fill="white"/>

            {/* Basis Vectors */}
            <line x1="0" y1="0" x2={100} y2="0" stroke="#71717a" strokeWidth="2" markerEnd="url(#axishead)" />
            <text x="110" y="5" fill="#71717a" fontSize="10" fontFamily="serif">e<tspan dy="3" fontSize="8">1</tspan></text>
            
            <line x1="0" y1="0" x2={100 * Math.cos(e2_angle)} y2={-100 * Math.sin(e2_angle)} stroke="#71717a" strokeWidth="2" markerEnd="url(#axishead)" />
            <text x={110 * Math.cos(e2_angle)} y={-110 * Math.sin(e2_angle)} fill="#71717a" fontSize="10" fontFamily="serif">e<tspan dy="3" fontSize="8">2</tspan></text>

            {/* The Vector V */}
            <line x1="0" y1="0" x2={vx_cart * S} y2={-vy_cart * S} stroke="#ef4444" strokeWidth="3" markerEnd="url(#arrowhead)" />
            <text x={vx_cart * S + 5} y={-vy_cart * S - 5} fill="#ef4444" fontSize="12" fontWeight="bold" fontFamily="serif">v</text>

            {/* Contravariant (Parallelogram) */}
            <line x1={v1_contra * S} y1="0" x2={vx_cart * S} y2={-vy_cart * S} stroke="#3b82f6" strokeDasharray="4" strokeWidth="1"/>
            <line x1={vx_cart * S} y1={-vy_cart * S} x2={v2_contra * Math.cos(e2_angle) * S} y2={-v2_contra * Math.sin(e2_angle) * S} stroke="#3b82f6" strokeDasharray="4" strokeWidth="1"/>
            <circle cx={v1_contra * S} cy="0" r="3" fill="#3b82f6" />
            <text x={v1_contra * S} y="15" fill="#3b82f6" fontSize="10" fontFamily="serif">v<tspan dy="-4" fontSize="8">1</tspan></text>

            {/* Covariant (Perpendicular Projection) */}
            {/* Projection onto e1 */}
            <line x1={vx_cart * S} y1={-vy_cart * S} x2={v1_cov * S} y2="0" stroke="#10b981" strokeDasharray="2" strokeWidth="1" />
            <circle cx={v1_cov * S} cy="0" r="3" fill="#10b981" />
            <text x={v1_cov * S} y="-5" fill="#10b981" fontSize="10" fontFamily="serif">v<tspan dy="4" fontSize="8">1</tspan></text>

        </svg>
      </div>

      <div className="w-full max-w-xs space-y-4">
        <div className="flex justify-between text-sm">
          <span>Basis Angle: {angle}°</span>
        </div>
        <input
          type="range"
          min="30"
          max="150"
          value={angle}
          onChange={(e) => setAngle(Number(e.target.value))}
          className="w-full h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
        />
        <div className="grid grid-cols-2 gap-2 text-xs bg-zinc-900 p-2 rounded">
            <span className="text-blue-400 flex items-center gap-1">Contravariant v<sup>1</sup>: {v1_contra.toFixed(2)}</span>
            <span className="text-emerald-400 flex items-center gap-1">Covariant v<sub>1</sub>: {v1_cov.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default S4Visualizer;