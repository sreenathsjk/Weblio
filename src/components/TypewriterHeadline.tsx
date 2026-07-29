import React, { useState, useEffect } from 'react';

export const TypewriterHeadline: React.FC = () => {
  const fullText = "Find the right software asset & source code for your business.";
  const [displayedCount, setDisplayedCount] = useState(0);

  useEffect(() => {
    setDisplayedCount(0);
    
    // Slight delay before typing starts for crisp visual feel
    const startTimeout = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplayedCount((prev) => {
          if (prev >= fullText.length) {
            clearInterval(interval);
            return prev;
          }
          return prev + 1;
        });
      }, 42); // smooth natural typing speed (~2.5s total)

      return () => clearInterval(interval);
    }, 200);

    return () => clearTimeout(startTimeout);
  }, []);

  const currentText = fullText.slice(0, displayedCount);

  // Slice ranges based on character counts:
  // "Find the right " -> 15 chars
  // "software asset & source code" -> 28 chars (ends at 43)
  // " for your business." -> remaining chars
  const part1 = currentText.slice(0, 15);
  const part2 = currentText.slice(15, 43);
  const part3 = currentText.slice(43);

  const isFinished = displayedCount >= fullText.length;

  return (
    <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight font-sans min-h-[2.5em] sm:min-h-[2em]">
      <span>{part1}</span>
      {part2 && (
        <span className="text-[#1dbf73] font-serif italic">{part2}</span>
      )}
      <span>{part3}</span>
      <span 
        className={`inline-block w-[3px] sm:w-[4px] h-[0.8em] bg-[#1dbf73] ml-1 align-baseline rounded-xs transition-opacity ${
          isFinished ? 'animate-pulse opacity-75' : 'opacity-100'
        }`} 
      />
    </h1>
  );
};
