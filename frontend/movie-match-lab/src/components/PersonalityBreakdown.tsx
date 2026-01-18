import { motion } from "framer-motion";
import { Character } from "@/data/characters";
import { Quote, Star, Zap, Heart } from "lucide-react";

interface PersonalityBreakdownProps {
  character: Character;
}

const PersonalityBreakdown = ({ character }: PersonalityBreakdownProps) => {
  return (
    <motion.div
      className="w-full max-w-2xl mx-auto space-y-8"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5, duration: 0.6 }}
    >
      {/* Description Card */}
      <motion.div
        className="bg-card rounded-2xl p-6 border-4 relative overflow-hidden"
        style={{ borderColor: character.color }}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        <div 
          className="absolute inset-0 opacity-5"
          style={{ background: `linear-gradient(135deg, ${character.color} 0%, transparent 100%)` }}
        />
        <div className="relative z-10">
          <h3 className="font-bangers text-2xl mb-3 flex items-center gap-2" style={{ color: character.color }}>
            <Heart className="w-6 h-6" />
            About You
          </h3>
          <p className="font-nunito text-lg leading-relaxed text-foreground/90">
            {character.description}
          </p>
        </div>
      </motion.div>

      {/* Traits Progress Bars */}
      <motion.div
        className="bg-card rounded-2xl p-6 border-4 border-electricBlue"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <h3 className="font-bangers text-2xl mb-4 flex items-center gap-2 text-electricBlue">
          <Zap className="w-6 h-6" />
          Your Traits
        </h3>
        <div className="space-y-4">
          {character.traits.map((trait, index) => (
            <motion.div
              key={trait.name}
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 2 + index * 0.15 }}
            >
              <div className="flex justify-between mb-1">
                <span className="font-nunito font-bold text-foreground">{trait.name}</span>
                <span className="font-bangers text-lg" style={{ color: trait.color }}>
                  {trait.percentage}%
                </span>
              </div>
              <div className="h-4 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: trait.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${trait.percentage}%` }}
                  transition={{ delay: 2.2 + index * 0.15, duration: 0.8, ease: "easeOut" }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Strengths */}
      <motion.div
        className="bg-card rounded-2xl p-6 border-4 border-limeGreen"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2.2 }}
      >
        <h3 className="font-bangers text-2xl mb-4 flex items-center gap-2 text-limeGreen">
          <Star className="w-6 h-6" />
          Your Strengths
        </h3>
        <div className="flex flex-wrap gap-3">
          {character.strengths.map((strength, index) => (
            <motion.div
              key={strength}
              className="paper-scrap px-4 py-2"
              style={{ backgroundColor: character.color }}
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: (index % 2 === 0 ? -3 : 3) }}
              transition={{ delay: 2.4 + index * 0.1, type: "spring" }}
              whileHover={{ scale: 1.1, rotate: 0 }}
            >
              <span className="font-bangers text-lg" style={{ color: 'white' }}>{strength}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Quotes */}
      <motion.div
        className="bg-card rounded-2xl p-6 border-4 border-vividOrange"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2.6 }}
      >
        <h3 className="font-bangers text-2xl mb-4 flex items-center gap-2 text-vividOrange">
          <Quote className="w-6 h-6" />
          Signature Quotes
        </h3>
        <div className="space-y-3">
          {character.quotes.map((quote, index) => (
            <motion.div
              key={index}
              className="flex items-start gap-3"
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 2.8 + index * 0.15 }}
            >
              <span className="text-2xl">💬</span>
              <p className="font-marker text-lg text-foreground/80 italic">"{quote}"</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Catchphrase Banner */}
      <motion.div
        className="relative py-8 text-center"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 3, type: "spring" }}
      >
        <div
          className="inline-block px-8 py-4 rounded-xl transform -rotate-2"
          style={{
            background: `linear-gradient(135deg, ${character.color} 0%, ${character.colorSecondary} 100%)`,
            boxShadow: `6px 6px 0 rgba(0,0,0,0.2), 0 10px 30px ${character.color}44`,
          }}
        >
          <span className="font-bangers text-3xl md:text-4xl" style={{ color: 'white', textShadow: '2px 2px 0 rgba(0,0,0,0.2)' }}>
            {character.catchphrase}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PersonalityBreakdown;
