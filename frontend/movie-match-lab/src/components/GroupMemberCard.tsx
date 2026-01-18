import React from "react";
import { motion } from "framer-motion";
import { Character } from "@/data/characters";

interface GroupMemberCardProps {
  participantName: string;
  character: Character;
  index: number;
  participantDescription?: string;
}

// Map character IDs to photo filenames
const characterPhotoMap: Record<string, string> = {
  rancho: "/PHOTOS/joy.jpeg", // Note: Using joy.jpeg as placeholder for rancho
  farhan: "/PHOTOS/farhan.jpeg",
  raju: "/PHOTOS/raju.jpeg",
  pia: "/PHOTOS/pia.jpeg",
  virus: "/PHOTOS/virus.jpeg",
  chatur: "/PHOTOS/chatur.jpeg",
  joy: "/PHOTOS/joy.jpeg",
  mms: "/PHOTOS/millimeter.jpeg",
};

const GroupMemberCard = ({ participantName, character, index, participantDescription }: GroupMemberCardProps) => {
  const photoPath = characterPhotoMap[character.id] || `/PHOTOS/${character.id}.jpeg`;
  const [imageError, setImageError] = React.useState(false);
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.2 + index * 0.1, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.03, rotate: 1, zIndex: 10 }}
    >
      <div
        className="relative rounded-2xl overflow-hidden border-4 p-4"
        style={{
          backgroundColor: "hsl(var(--card))",
          borderColor: character.color,
          boxShadow: `6px 6px 0 ${character.color}66, 0 10px 30px rgba(0,0,0,0.1)`,
        }}
      >
        {/* Participant Name Banner */}
        <div
          className="absolute top-0 left-0 right-0 py-2 px-3 text-center"
          style={{
            background: `linear-gradient(135deg, ${character.color}, ${character.colorSecondary})`,
          }}
        >
          <span className="font-bangers text-lg text-white drop-shadow-md truncate block">
            {participantName}
          </span>
        </div>

        {/* Character Content */}
        <div className="pt-10 text-center">
          {/* Character Photo or Emoji Fallback */}
          <motion.div
            className="mb-3 flex justify-center"
            animate={{ rotate: [0, 2, -2, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
          >
            {!imageError ? (
              <img
                src={photoPath}
                alt={character.name}
                className="w-20 h-20 rounded-full object-cover border-4"
                style={{ borderColor: character.color }}
                onError={() => setImageError(true)}
              />
            ) : (
              <div
                className="w-20 h-20 rounded-full border-4 flex items-center justify-center text-4xl"
                style={{ borderColor: character.color, backgroundColor: `${character.color}20` }}
              >
                {character.emoji}
              </div>
            )}
          </motion.div>

          {/* Character Name */}
          <h3
            className="font-bangers text-2xl mb-1"
            style={{ color: character.color }}
          >
            {character.name}
          </h3>

          {/* Tagline */}
          <p className="font-nunito text-sm text-muted-foreground font-semibold mb-2">
            {character.tagline}
          </p>

          {/* Participant Description */}
          {participantDescription && (
            <motion.p
              className="font-nunito text-xs text-muted-foreground italic mb-3 px-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              {participantDescription}
            </motion.p>
          )}

          {/* Top 3 Traits */}
          <div className="space-y-2">
            {character.traits.slice(0, 3).map((trait, i) => (
              <div key={trait.name} className="relative">
                <div className="flex justify-between text-xs font-nunito font-bold mb-1">
                  <span>{trait.name}</span>
                  <span>{trait.percentage}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: trait.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${trait.percentage}%` }}
                    transition={{ delay: 0.5 + index * 0.1 + i * 0.1, duration: 0.6 }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Iconic Quote */}
          {character.iconicQuote && (
            <motion.div
              className="mt-3 py-2 px-3 rounded-lg border-2"
              style={{ 
                backgroundColor: `${character.color}15`,
                borderColor: character.color
              }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + index * 0.1 }}
            >
              <p
                className="font-bangers text-xs leading-tight"
                style={{ color: character.color }}
              >
              "{character.iconicQuote}"
              </p>
            </motion.div>
          )}
          
          {/* Catchphrase (if no iconic quote) */}
          {!character.iconicQuote && (
            <motion.div
              className="mt-3 py-2 px-3 rounded-lg"
              style={{ backgroundColor: `${character.color}20` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 + index * 0.1 }}
            >
              <p
                className="font-bangers text-sm"
                style={{ color: character.color }}
              >
                "{character.catchphrase}"
              </p>
            </motion.div>
          )}
        </div>

        {/* Film strip decorations */}
        <div className="absolute top-8 left-0 right-0 h-2 flex justify-between px-1">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 bg-foreground/10 rounded-sm" />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default GroupMemberCard;
