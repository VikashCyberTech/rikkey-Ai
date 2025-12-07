import React from 'react';

interface VoiceVisualizerProps {
  isActive: boolean;
  isThinking: boolean;
}

export const VoiceVisualizer: React.FC<VoiceVisualizerProps> = ({ isActive, isThinking }) => {
  return (
    <div className="flex items-center justify-center space-x-1 h-12 w-full">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className={`w-2 rounded-full bg-neon-blue transition-all duration-300 ease-in-out ${
            isActive
              ? 'animate-pulse'
              : isThinking
              ? 'animate-bounce'
              : 'h-2 opacity-50'
          }`}
          style={{
            height: isActive ? `${Math.random() * 24 + 12}px` : isThinking ? '16px' : '4px',
            animationDelay: `${i * 0.1}s`
          }}
        />
      ))}
    </div>
  );
};
