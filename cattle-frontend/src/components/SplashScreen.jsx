import { useEffect, useState } from 'react';

export default function SplashScreen({ onComplete }) {
  const [progress,  setProgress]  = useState(0);
  const [phase,     setPhase]     = useState(0);
  const [fadeOut,   setFadeOut]   = useState(false);

  const loadingTexts = [
    'Initializing CattleTrade...',
    'Loading breed database...',
    'Connecting to marketplace...',
    'Preparing your experience...',
    'Almost ready...',
  ];

  useEffect(() => {
    // Progress bar animation
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Speed varies to feel like real loading
        const increment = prev < 30 ? 2
          : prev < 60 ? 1.5
          : prev < 85 ? 1
          : prev < 95 ? 0.5
          : 0.3;
        return Math.min(prev + increment, 100);
      });
    }, 30);

    // Phase text cycling
    const phaseInterval = setInterval(() => {
      setPhase((prev) =>
        prev < loadingTexts.length - 1 ? prev + 1 : prev);
    }, 700);

    return () => {
      clearInterval(interval);
      clearInterval(phaseInterval);
    };
  }, []);

  // When progress hits 100 → fade out → call onComplete
  useEffect(() => {
    if (progress === 100) {
      setTimeout(() => setFadeOut(true), 500);
      setTimeout(() => onComplete(), 1200);
    }
  }, [progress]);

  return (
    <div className={`fixed inset-0 z-50 flex flex-col items-center
                     justify-center transition-opacity duration-700
                     ${fadeOut ? 'opacity-0' : 'opacity-100'}`}
         style={{ background: 'linear-gradient(135deg, #052e16 0%, #14532d 40%, #166534 70%, #15803d 100%)' }}>

      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-10"
            style={{
              width:     `${Math.random() * 60 + 10}px`,
              height:    `${Math.random() * 60 + 10}px`,
              left:      `${Math.random() * 100}%`,
              top:       `${Math.random() * 100}%`,
              background: '#4ade80',
              animation: `float ${Math.random() * 6 + 4}s ease-in-out
                          infinite alternate`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center px-8
                      w-full max-w-sm">

        {/* Logo area */}
        <div className="mb-8 flex flex-col items-center">

          {/* Logo image — replace src with your actual logo path */}
          <div className="w-28 h-28 rounded-3xl overflow-hidden shadow-2xl
                          mb-4 border-4 border-green-400 border-opacity-50"
               style={{
                 animation: 'pulse-glow 2s ease-in-out infinite',
                 boxShadow: '0 0 40px rgba(74,222,128,0.4)',
               }}>
            <img
              src="/logo.png"
              alt="CattleTrade Logo"
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback if no logo image found
                e.target.style.display = 'none';
                e.target.parentElement.style.background =
                  'linear-gradient(135deg, #16a34a, #15803d)';
                e.target.parentElement.innerHTML = `
                  <div style="width:100%;height:100%;display:flex;
                    align-items:center;justify-content:center;
                    font-size:48px;">🐄</div>`;
              }}
            />
          </div>

          {/* App name */}
          <h1 className="text-4xl font-black text-white tracking-tight
                         mb-1"
              style={{ textShadow: '0 2px 20px rgba(0,0,0,0.3)' }}>
            CattleTrade
          </h1>
          <p className="text-green-300 text-sm font-medium tracking-widest
                        uppercase">
            AI-Driven Breed Platform
          </p>
        </div>

        {/* Animated cattle icons row */}
        <div className="flex items-center gap-6 mb-10">
          {['🐄', '🐃', '🐂'].map((icon, i) => (
            <span
              key={i}
              className="text-3xl"
              style={{
                animation: `bounce-icon 1.2s ease-in-out infinite`,
                animationDelay: `${i * 0.2}s`,
                display: 'inline-block',
              }}>
              {icon}
            </span>
          ))}
        </div>

        {/* Progress bar */}
        <div className="w-full mb-3">
          <div className="w-full bg-green-900 bg-opacity-60 rounded-full
                          h-2 overflow-hidden"
               style={{ boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.3)' }}>
            <div
              className="h-full rounded-full transition-all duration-100"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #4ade80, #22c55e, #86efac)',
                boxShadow:  '0 0 10px rgba(74,222,128,0.6)',
                transition: 'width 0.1s linear',
              }}
            />
          </div>
        </div>

        {/* Progress percentage + loading text */}
        <div className="flex items-center justify-between w-full mb-2">
          <p className="text-green-300 text-xs font-medium">
            {loadingTexts[phase]}
          </p>
          <p className="text-green-400 text-xs font-bold font-mono">
            {Math.round(progress)}%
          </p>
        </div>

        {/* Spinning dots */}
        <div className="flex gap-2 mt-4">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-green-400"
              style={{
                animation: 'dot-bounce 1.2s ease-in-out infinite',
                animationDelay: `${i * 0.2}s`,
                opacity: 0.6,
              }}
            />
          ))}
        </div>

      </div>

      {/* Bottom tagline */}
      <div className="absolute bottom-8 text-center">
        <p className="text-green-500 text-xs opacity-70">
          Smart Trading • Breed Classification • Disease Detection
        </p>
      </div>

      {/* Keyframe styles */}
      <style>{`
        @keyframes float {
          from { transform: translateY(0px) scale(1); }
          to   { transform: translateY(-30px) scale(1.1); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 30px rgba(74,222,128,0.3); }
          50%       { box-shadow: 0 0 60px rgba(74,222,128,0.7); }
        }
        @keyframes bounce-icon {
          0%, 100% { transform: translateY(0px);  }
          50%       { transform: translateY(-12px); }
        }
        @keyframes dot-bounce {
          0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
          40%            { transform: scale(1.2); opacity: 1;   }
        }
      `}</style>
    </div>
  );
}