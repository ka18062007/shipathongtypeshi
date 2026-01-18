import { motion } from "framer-motion";
import { Character } from "@/data/characters";
import { Sparkles } from "lucide-react";

interface CharacterRevealProps {
  character: Character;
  onRevealComplete: () => void;
}

const CharacterReveal = ({ character, onRevealComplete }: CharacterRevealProps) => {
  return (
    <motion.div
      className="relative flex flex-col items-center justify-center"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 15,
        delay: 0.3,
      }}
      onAnimationComplete={onRevealComplete}
    >
      {/* Glowing ring effect */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 320,
          height: 320,
          background: `conic-gradient(from 0deg, ${character.color}, ${character.colorSecondary}, ${character.color})`,
          filter: "blur(20px)",
        }}
        animate={{
          rotate: 360,
          scale: [1, 1.1, 1],
        }}
        transition={{
          rotate: { duration: 8, repeat: Infinity, ease: "linear" },
          scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
        }}
      />

      {/* Main character card */}
      <motion.div
        className="relative z-10 rounded-3xl p-8 text-center"
        style={{
          background: `linear-gradient(135deg, ${character.color} 0%, ${character.colorSecondary} 100%)`,
          boxShadow: `0 20px 60px ${character.color}66, 0 8px 20px rgba(0,0,0,0.3)`,
          width: 280,
          height: 340,
        }}
        initial={{ rotateY: 180, opacity: 0 }}
        animate={{ rotateY: 0, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 100,
          damping: 15,
          delay: 0.5,
        }}
      >
        {/* Film strip decoration */}
        <div className="absolute top-0 left-0 right-0 h-6 flex justify-between px-2 pt-1">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="w-3 h-4 bg-foreground/20 rounded-sm" />
          ))}
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-6 flex justify-between px-2 pb-1">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="w-3 h-4 bg-foreground/20 rounded-sm" />
          ))}
        </div>

        {/* Emoji */}
        <motion.div
          className="text-7xl mt-4 mb-4"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300, delay: 0.8 }}
        >
          {character.emoji}
        </motion.div>

        {/* Character Name */}
        <motion.h2
          className="font-bangers text-4xl md:text-5xl mb-2 drop-shadow-lg"
          style={{ 
            color: 'white',
            textShadow: '3px 3px 0 rgba(0,0,0,0.3)'
          }}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {character.name}
        </motion.h2>

        {/* Tagline */}
        <motion.p
          className="font-marker text-xl opacity-90"
          style={{ color: 'white' }}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 0.9 }}
          transition={{ delay: 1.2 }}
        >
          {character.tagline}
        </motion.p>

        {/* Sparkle decoration */}
        <motion.div
          className="absolute -top-4 -right-4"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 1.4, type: "spring" }}
        >
          <Sparkles className="w-10 h-10 text-brightYellow drop-shadow-lg" />
        </motion.div>
      </motion.div>

      {/* "You Are" label */}
      <motion.div
        className="absolute -top-16 left-1/2 -translate-x-1/2 paper-scrap bg-brightYellow px-6 py-2"
        initial={{ y: -50, opacity: 0, rotate: -10 }}
        animate={{ y: 0, opacity: 1, rotate: -5 }}
        transition={{ delay: 0.2, type: "spring" }}
      >
        <span className="font-bangers text-2xl text-foreground">YOU ARE...</span>
      </motion.div>
    </motion.div>
  );
};

export default CharacterReveal;
