import { motion } from "framer-motion";
import { useMemo } from "react";

export const AnimatedBackground = () => {
  // Generate particles only once using useMemo for performance
  const particles = useMemo(() => 
    [...Array(12)].map((_, i) => ({
      id: i,
      left: `${(i * 8.5) % 100}%`,
      top: `${(i * 7.3 + 10) % 100}%`,
      duration: 4 + (i % 3) * 2,
      delay: (i % 4) * 0.5,
    })), []
  );

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      {/* Main gradient background */}
      <div className="absolute inset-0 bg-background" />
      
      {/* Large animated gradient orbs - GPU optimized with will-change */}
      <motion.div
        initial={{ x: 0, y: 0, scale: 1 }}
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute w-[800px] h-[800px] -top-60 -left-60 rounded-full bg-primary/10 blur-[150px] will-change-transform"
      />
      
      <motion.div
        initial={{ x: 0, y: 0, scale: 1 }}
        animate={{
          x: [0, -80, 0],
          y: [0, 80, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute w-[700px] h-[700px] top-1/4 -right-60 rounded-full bg-accent/10 blur-[150px] will-change-transform"
      />
      
      <motion.div
        initial={{ x: 0, y: 0, scale: 1 }}
        animate={{
          x: [0, 60, 0],
          y: [0, -60, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute w-[600px] h-[600px] bottom-20 left-1/4 rounded-full bg-pink-500/8 blur-[150px] will-change-transform"
      />

      {/* Subtle grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `
            linear-gradient(to right, hsl(var(--foreground)) 1px, transparent 1px),
            linear-gradient(to bottom, hsl(var(--foreground)) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
        }}
      />

      {/* Radial gradient overlay for depth */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, hsl(var(--background)) 70%)',
        }}
      />

      {/* Subtle floating particles - reduced count for performance */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-1 h-1 rounded-full bg-primary/20"
          style={{
            left: particle.left,
            top: particle.top,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};
