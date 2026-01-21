import { useEffect, useState } from 'react';

interface RainDrop {
  id: number;
  left: number;
  height: number;
  duration: number;
  delay: number;
  opacity: number;
}

const RainEffect = () => {
  const [drops, setDrops] = useState<RainDrop[]>([]);

  useEffect(() => {
    const generateDrops = () => {
      const newDrops: RainDrop[] = [];
      for (let i = 0; i < 100; i++) {
        newDrops.push({
          id: i,
          left: Math.random() * 100,
          height: Math.random() * 20 + 10,
          duration: Math.random() * 1 + 0.5,
          delay: Math.random() * 2,
          opacity: Math.random() * 0.3 + 0.1,
        });
      }
      setDrops(newDrops);
    };

    generateDrops();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {drops.map((drop) => (
        <div
          key={drop.id}
          className="rain-drop"
          style={{
            left: `${drop.left}%`,
            height: `${drop.height}px`,
            animationDuration: `${drop.duration}s`,
            animationDelay: `${drop.delay}s`,
            opacity: drop.opacity,
          }}
        />
      ))}
    </div>
  );
};

export default RainEffect;
