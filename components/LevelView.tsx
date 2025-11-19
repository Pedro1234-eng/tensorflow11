import React from 'react';
import { LevelData, LevelId } from '../types';
import MathDisplay from './MathDisplay';
import { Code } from 'lucide-react';
import S1Visualizer from './Visualizers/S1Visualizer';
import S2Visualizer from './Visualizers/S2Visualizer';
import S3Visualizer from './Visualizers/S3Visualizer';
import S4Visualizer from './Visualizers/S4Visualizer';
import S5Visualizer from './Visualizers/S5Visualizer';
import S6Visualizer from './Visualizers/S6Visualizer';

interface LevelViewProps {
  data: LevelData;
}

const LevelView: React.FC<LevelViewProps> = ({ data }) => {
  
  const renderVisualizer = () => {
    switch(data.id) {
        case LevelId.S1: return <S1Visualizer />;
        case LevelId.S2: return <S2Visualizer />;
        case LevelId.S3: return <S3Visualizer />;
        case LevelId.S4: return <S4Visualizer />;
        case LevelId.S5: return <S5Visualizer />;
        case LevelId.S6: return <S6Visualizer />;
        default: return null;
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8 pb-32">
      <header>
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 mb-2">
            {data.id}: {data.title}
        </h1>
        <p className="text-lg text-zinc-300 leading-relaxed border-l-4 border-blue-500 pl-4">
            {data.hook}
        </p>
      </header>

      <section className="bg-zinc-900/30 rounded-xl p-6 border border-zinc-800/50 shadow-xl">
         <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-4">Interactive Simulation</h2>
         <div className="flex flex-col items-center justify-center min-h-[300px]">
            {renderVisualizer()}
            <div className="mt-6 p-3 bg-blue-900/20 border border-blue-900/50 rounded text-sm text-blue-200 flex items-start gap-2">
                 <span className="font-bold">Challenge:</span>
                 {data.variableInstruction}
            </div>
         </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-zinc-200 mb-4">The Math</h2>
        <div className="text-zinc-300 text-lg">
            <MathDisplay latex={data.math} block />
        </div>
      </section>

      <section>
        <div className="flex items-center gap-2 mb-4 text-zinc-400">
            <Code size={18} />
            <h2 className="text-sm font-semibold uppercase tracking-wider">Python Reference (Matplotlib)</h2>
        </div>
        <div className="relative group">
            <pre className="bg-zinc-950 p-4 rounded-lg border border-zinc-800 overflow-x-auto text-xs font-mono text-green-400 leading-relaxed">
                {data.pythonCode}
            </pre>
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[10px] bg-zinc-800 px-2 py-1 rounded text-zinc-400">Read-only</span>
            </div>
        </div>
      </section>
    </div>
  );
};

export default LevelView;