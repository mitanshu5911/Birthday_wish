import React, { useMemo } from 'react';

const HeartRain = ({ count = 80 }) => {
  const colors = [
    '#FF1E1E', '#FF69B4', '#FFB6C1', '#FF0000', '#C71585', 
    '#FF4500', '#FFD700', '#ADFF2F', '#00FF7F', '#00CED1', 
    '#1E90FF', '#9370DB', '#FF00FF', '#8A2BE2', '#00FF00',
    '#BA55D3', '#F08080', '#00FA9A', '#00BFFF', '#FF6347'
  ];

  const hearts = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 10}s`,
      duration: `${2.5 + Math.random() * 3}s`, 
      size: Math.floor(15 + Math.random() * 25),
      color: colors[Math.floor(Math.random() * colors.length)],
      swayDuration: `${1.5 + Math.random() * 2}s`,
    }));
  }, [count]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Vite Fix: Standard style tag without 'jsx' attribute */}
      <style>
        {`
          .rain-heart-wrapper {
            position: absolute;
            top: -10%;
            animation: fallRain linear infinite;
            will-change: transform;
          }

          .rain-heart-sway {
            animation: swayRain ease-in-out infinite;
            display: inline-block;
          }

          @keyframes fallRain {
            0% { transform: translateY(-10vh); }
            100% { transform: translateY(110vh); }
          }

          @keyframes swayRain {
            0%, 100% { transform: translateX(-15px) rotate(-10deg) scale(1); }
            50% { transform: translateX(15px) rotate(10deg) scale(1.1); }
          }
        `}
      </style>

      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="rain-heart-wrapper"
          style={{
            left: heart.left,
            animationDelay: heart.delay,
            animationDuration: heart.duration,
          }}
        >
          <svg 
            className="rain-heart-sway"
            width={heart.size} 
            height={heart.size} 
            viewBox="0 0 24 24" 
            style={{
              fill: heart.color,
              animationDuration: heart.swayDuration,
              filter: `drop-shadow(0 0 5px ${heart.color}aa)` 
            }}
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
      ))}
    </div>
  );
};

export default HeartRain;