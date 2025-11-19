import React, { useEffect, useRef } from 'react';

interface MathDisplayProps {
  latex: string;
  block?: boolean;
}

const MathDisplay: React.FC<MathDisplayProps> = ({ latex, block = false }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current && (window as any).katex) {
      try {
        // Use renderToString to bypass strictly mode/quirks mode checks that happen in .render()
        // This is more robust for various embedding environments where document.compatMode might be BackCompat
        const html = (window as any).katex.renderToString(latex, {
          throwOnError: false,
          displayMode: block,
          output: 'html',
          strict: false 
        });
        containerRef.current.innerHTML = html;
      } catch (e) {
        console.error("KaTeX error:", e);
        containerRef.current.innerText = latex;
      }
    }
  }, [latex, block]);

  return <div ref={containerRef} className={`${block ? "my-4 text-center py-2 bg-zinc-900/50 rounded border border-zinc-800" : "inline-block px-1"}`} />;
};

export default MathDisplay;