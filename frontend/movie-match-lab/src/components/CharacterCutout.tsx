import { motion } from "framer-motion";
import { useMemo } from "react";

interface CharacterCutoutProps {
  name: string;
  position: { angle: number; distance: number };
  color: string;
  size: number;
  rotation: number;
  delay: number;
}

const CharacterCutout = ({
  name,
  position,
  color,
  size,
  rotation,
  delay,
}: CharacterCutoutProps) => {
  const { x, y } = useMemo(() => {
    const angleRad = (position.angle * Math.PI) / 180;
    return {
      x: Math.cos(angleRad) * position.distance,
      y: Math.sin(angleRad) * position.distance,
    };
  }, [position]);

  return (
    <motion.div
      className="character-container absolute"
      style={{
        left: `calc(50% + ${x}px)`,
        top: `calc(50% + ${y}px)`,
        transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
        zIndex: 8,
      }}
      initial={{ scale: 0, opacity: 0, rotate: rotation - 180 }}
      animate={{ scale: 1, opacity: 1, rotate: rotation }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 15,
        delay: delay,
      }}
      whileHover={{ scale: 1.08, zIndex: 20 }}
    >
      <div
        className="glitch-cutout relative overflow-hidden rounded-lg cursor-pointer"
        style={{
          width: size,
          height: size * 1.2,
          backgroundColor: color,
          boxShadow: `8px 8px 0 ${color}88, -4px -4px 0 rgba(255,255,255,0.8)`,
        }}
      >
        {/* Character placeholder with gradient and pattern */}
        <div 
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${color} 0%, ${color}88 50%, ${color}44 100%)`,
          }}
        >
          <div className="halftone-overlay absolute inset-0" />
          <div className="relative z-10 text-center p-4">
            <div 
              className="font-bangers text-lg md:text-xl leading-tight drop-shadow-lg"
              style={{ 
                color: 'white',
                textShadow: '2px 2px 0 rgba(0,0,0,0.3), -1px -1px 0 rgba(0,0,0,0.2)'
              }}
            >
              {name}
            </div>
            <div className="mt-2 text-xs font-nunito font-bold opacity-90" style={{ color: 'white' }}>
              3 Idiots
            </div>
          </div>
          {/* Decorative film strip effect */}
          <div className="absolute top-0 left-0 right-0 h-4 flex justify-between px-1">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="w-2 h-3 bg-foreground/20 rounded-sm" />
            ))}
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-4 flex justify-between px-1">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="w-2 h-3 bg-foreground/20 rounded-sm" />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CharacterCutout;
