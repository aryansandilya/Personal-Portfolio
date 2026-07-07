import { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { Rocket } from 'lucide-react';

export default function JourneyRocket() {
  const { scrollYProgress } = useScroll();
  const [isVisible, setIsVisible] = useState(false);
  const particlesRef = useRef<Array<{ id: number; x: number; y: number; born: number }>>([]);
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const nextId = useRef(0);

  // Smooth spring physics for rocket movement
  const smoothProgress = useSpring(scrollYProgress, { 
    stiffness: 100, 
    damping: 30, 
    restDelta: 0.001 
  });

  // Rocket Y position: moves from top to bottom of viewport as you scroll
  const rocketY = useTransform(smoothProgress, [0, 1], [10, 85]);
  
  // Rocket X position: weaves left and right (sine wave effect)
  const rocketX = useTransform(smoothProgress, 
    [0, 0.12, 0.25, 0.37, 0.5, 0.62, 0.75, 0.87, 1],
    [85, 75, 88, 72, 85, 78, 90, 75, 85]
  );

  // Rotation: tilts based on horizontal direction
  const rocketRotate = useTransform(smoothProgress,
    [0, 0.12, 0.25, 0.37, 0.5, 0.62, 0.75, 0.87, 1],
    [0, 12, -10, 15, -5, 10, -12, 15, 0]
  );

  // Scale: slight pulse effect
  const rocketScale = useTransform(smoothProgress,
    [0, 0.5, 1],
    [1, 1.05, 1]
  );

  // Format values for CSS (must be at top level, not inside JSX)
  const rocketTopStyle = useTransform(rocketY, v => `${v}vh`);
  const rocketRightStyle = useTransform(rocketX, v => `${100 - v}vw`);

  // Show rocket after a short delay (don't show on initial load)
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 800);
    return () => clearTimeout(timer);
  }, []);

  // Emit particles from exhaust
  useEffect(() => {
    const interval = setInterval(() => {
      const id = nextId.current++;
      setParticles(prev => {
        const updated = [...prev, { id, x: Math.random() * 6 - 3, y: 0 }];
        // Keep only last 6 particles
        return updated.slice(-6);
      });
    }, 200);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="journey-rocket"
      style={{
        top: rocketTopStyle,
        right: rocketRightStyle,
        rotate: rocketRotate,
        scale: rocketScale,
        opacity: isVisible ? 1 : 0,
        pointerEvents: isVisible ? 'auto' as const : 'none' as const,
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.5 }}
    >
      {/* Glow aura behind rocket */}
      <div
        style={{
          position: 'absolute',
          inset: '-16px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.2), transparent 70%)',
          animation: 'pulse-glow 2s ease infinite',
          pointerEvents: 'none',
        }}
      />

      {/* Rocket icon */}
      <div className="rocket-body" style={{ position: 'relative', zIndex: 2 }}>
        <Rocket size={30} strokeWidth={1.5} style={{ transform: 'rotate(-45deg)' }} />
      </div>

      {/* Exhaust flame */}
      <div
        style={{
          position: 'absolute',
          bottom: '-4px',
          left: '50%',
          transform: 'translateX(-50%) rotate(45deg)',
          width: '10px',
          height: '18px',
          background: 'linear-gradient(to bottom, #f59e0b, #f43f5e, transparent)',
          borderRadius: '0 0 50% 50%',
          animation: 'rocket-flame 0.25s ease infinite',
          opacity: 0.85,
          zIndex: 1,
        }}
      />

      {/* Exhaust particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="rocket-particle"
          style={{
            left: `calc(50% + ${p.x}px)`,
            bottom: '-12px',
            transform: 'rotate(45deg)',
          }}
        />
      ))}
    </motion.div>
  );
}
