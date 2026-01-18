import { motion } from "framer-motion";
import { Character } from "@/data/characters";
import { Share2, Download, Twitter, Facebook, Copy, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface ShareCardProps {
  character: Character;
}

const ShareCard = ({ character }: ShareCardProps) => {
  const [copied, setCopied] = useState(false);

  const shareText = `I'm ${character.name} from 3 Idiots! 🎬 ${character.tagline}\n\n"${character.catchphrase}"\n\nFind out your character at MovieMatch!`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      toast.success("Copied to clipboard!", {
        style: {
          background: "hsl(88, 100%, 51%)",
          border: "3px solid hsl(340, 82%, 52%)",
          fontFamily: "Bangers, cursive",
        },
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy");
    }
  };

  const handleTwitterShare = () => {
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;
    window.open(twitterUrl, "_blank");
  };

  const handleFacebookShare = () => {
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?quote=${encodeURIComponent(shareText)}`;
    window.open(facebookUrl, "_blank");
  };

  return (
    <motion.div
      className="w-full max-w-md mx-auto mt-8"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 3.2 }}
    >
      {/* Share Card Preview */}
      <motion.div
        className="relative rounded-2xl overflow-hidden mb-6"
        style={{
          background: `linear-gradient(135deg, ${character.color} 0%, ${character.colorSecondary} 100%)`,
          boxShadow: `0 20px 40px ${character.color}44`,
        }}
        whileHover={{ scale: 1.02 }}
      >
        {/* Halftone overlay */}
        <div className="halftone-overlay absolute inset-0 opacity-10" />
        
        <div className="relative z-10 p-6 text-center">
          {/* MovieMatch branding */}
          <div className="font-bangers text-sm opacity-80 mb-2" style={{ color: 'white' }}>
            MOVIEMATCH
          </div>
          
          {/* Character emoji */}
          <div className="text-6xl mb-3">{character.emoji}</div>
          
          {/* Character info */}
          <h3 className="font-bangers text-3xl mb-1" style={{ color: 'white', textShadow: '2px 2px 0 rgba(0,0,0,0.2)' }}>
            I'm {character.name}!
          </h3>
          <p className="font-marker text-lg opacity-90 mb-3" style={{ color: 'white' }}>
            {character.tagline}
          </p>
          
          {/* Catchphrase */}
          <div className="inline-block bg-foreground/10 backdrop-blur-sm rounded-lg px-4 py-2">
            <span className="font-nunito font-bold" style={{ color: 'white' }}>
              "{character.catchphrase}"
            </span>
          </div>
          
          {/* Film strip edges */}
          <div className="absolute top-0 left-0 right-0 h-4 flex justify-between px-2 pt-1">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="w-2 h-2.5 bg-foreground/20 rounded-sm" />
            ))}
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-4 flex justify-between px-2 pb-1">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="w-2 h-2.5 bg-foreground/20 rounded-sm" />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Share Buttons */}
      <div className="flex justify-center gap-4 flex-wrap">
        <motion.button
          className="flex items-center gap-2 px-5 py-3 rounded-xl font-nunito font-bold transition-all"
          style={{
            background: "#1DA1F2",
            color: "white",
            boxShadow: "4px 4px 0 rgba(0,0,0,0.2)",
          }}
          onClick={handleTwitterShare}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 3.4 }}
        >
          <Twitter size={20} />
          Twitter
        </motion.button>

        <motion.button
          className="flex items-center gap-2 px-5 py-3 rounded-xl font-nunito font-bold transition-all"
          style={{
            background: "#4267B2",
            color: "white",
            boxShadow: "4px 4px 0 rgba(0,0,0,0.2)",
          }}
          onClick={handleFacebookShare}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.5 }}
        >
          <Facebook size={20} />
          Facebook
        </motion.button>

        <motion.button
          className="flex items-center gap-2 px-5 py-3 rounded-xl font-nunito font-bold transition-all"
          style={{
            background: character.color,
            color: "white",
            boxShadow: "4px 4px 0 rgba(0,0,0,0.2)",
          }}
          onClick={handleCopyLink}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 3.6 }}
        >
          {copied ? <Check size={20} /> : <Copy size={20} />}
          {copied ? "Copied!" : "Copy"}
        </motion.button>
      </div>

      {/* Share CTA */}
      <motion.p
        className="text-center mt-6 font-nunito text-muted-foreground flex items-center justify-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.8 }}
      >
        <Share2 size={16} />
        Share your result with friends!
      </motion.p>
    </motion.div>
  );
};

export default ShareCard;
