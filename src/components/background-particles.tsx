'use client';
import { useEffect, useState } from 'react';

const BackgroundParticles = () => {
  const [particles, setParticles] = useState<
    { id: number; style: React.CSSProperties }[]
  >([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 30 }).map((_, i) => {
      const size = Math.random() * 3 + 1;
      const duration = Math.random() * 10 + 10;
      const delay = Math.random() * 15;
      const x = Math.random() * 100;
      return {
        id: i,
        style: {
          width: `${size}px`,
          height: `${size}px`,
          left: `${x}vw`,
          bottom: `-${size}px`,
          animationDelay: `${delay}s`,
          animationDuration: `${duration}s`,
        },
      };
    });
    setParticles(newParticles);
  }, []);

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden bg-background">
      <div className="absolute inset-0 bg-gradient-dream opacity-50"></div>
      {particles.map((p) => (
        <div key={p.id} className="particle" style={p.style} />
      ))}
    </div>
  );
};

export default BackgroundParticles;
