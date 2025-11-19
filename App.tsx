import React, { useState } from 'react';
import { CURRICULUM } from './constants';
import { LevelId } from './types';
import LevelView from './components/LevelView';
import GeminiChat from './components/GeminiChat';
import { BookOpen, BrainCircuit } from 'lucide-react';

function App() {
  const [currentLevel, setCurrentLevel] = useState<LevelId>(LevelId.S1);

  return (
    <div className="flex h-screen w-full bg-zinc-950 text-zinc-100 font-sans selection:bg-blue-500/30">
      
      {/* Sidebar Navigation */}
      <aside className="w-64 flex-shrink-0 border-r border-zinc-800 bg-zinc-900/50 flex flex-col">
        <div className="p-6 border-b border-zinc-800 flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg">
            <BrainCircuit className="text-white" size={24} />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight">TensorFlow</h1>
            <p className="text-xs text-zinc-500">Geometry Tutor</p>
          </div>
        </div>
        
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {Object.values(CURRICULUM).map((level) => (
            <button
              key={level.id}
              onClick={() => setCurrentLevel(level.id)}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-3
                ${currentLevel === level.id 
                  ? 'bg-zinc-800 text-white shadow-lg ring-1 ring-zinc-700' 
                  : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
                }`}
            >
              <div className={`w-2 h-2 rounded-full ${currentLevel === level.id ? 'bg-blue-500' : 'bg-zinc-600'}`} />
              <span className="truncate">{level.id}: {level.title.split(':')[0]}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-zinc-800 text-xs text-zinc-600 text-center">
          Built with React + Gemini
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden relative">
        <div className="flex-1 overflow-y-auto scroll-smooth">
            <LevelView data={CURRICULUM[currentLevel]} />
        </div>

        {/* Chat Overlay / Side Panel */}
        <div className="w-96 border-l border-zinc-800 bg-zinc-900 shadow-2xl flex flex-col">
            <div className="p-3 border-b border-zinc-800 bg-zinc-900 flex items-center gap-2 text-zinc-400 text-xs font-semibold uppercase tracking-wider">
                <BookOpen size={14} />
                <span>Tutor Chat</span>
            </div>
            <GeminiChat currentLevelContext={`${currentLevel}: ${CURRICULUM[currentLevel].title}`} />
        </div>
      </main>

    </div>
  );
}

export default App;