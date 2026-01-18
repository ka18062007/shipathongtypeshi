import { motion } from "framer-motion";
import { Share2, Twitter, Facebook, Link2, Download } from "lucide-react";
import { toast } from "sonner";

interface ParticipantResult {
  name: string;
  characterName: string;
  emoji: string;
  color: string;
}

interface GroupShareCardProps {
  participants: ParticipantResult[];
}

const GroupShareCard = ({ participants }: GroupShareCardProps) => {
  const shareText = `🎬 Our Group Chat MovieMatch Results!\n\n${participants.map(p => `${p.emoji} ${p.name} → ${p.characterName}`).join('\n')}\n\nFind out which 3 Idiots character YOU are!`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareText);
    toast.success("Copied to clipboard!", {
      style: {
        background: "hsl(54, 100%, 62%)",
        border: "3px solid hsl(340, 82%, 52%)",
        fontFamily: "Bangers, cursive",
      },
    });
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
      className="max-w-4xl mx-auto mt-12 p-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5 }}
    >
      {/* Section Title */}
      <motion.div className="text-center mb-6">
        <h3
          className="font-bangers text-3xl text-foreground inline-flex items-center gap-3"
          style={{ textShadow: "3px 3px 0 hsl(54, 100%, 62%)" }}
        >
          <Share2 className="text-hotPink" size={28} />
          Share Your Group Results!
        </h3>
      </motion.div>

      {/* Preview Card */}
      <motion.div
        className="bg-card rounded-2xl border-4 border-hotPink p-6 mb-6"
        style={{
          boxShadow: "8px 8px 0 hsl(207, 90%, 54%), 0 15px 40px rgba(0,0,0,0.1)",
        }}
        whileHover={{ scale: 1.02 }}
      >
        <div className="text-center mb-4">
          <span className="font-bangers text-xl text-hotPink">🎬 Group MovieMatch Results 🎬</span>
        </div>

        {/* Participant Grid in Preview */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {participants.map((p, index) => (
            <motion.div
              key={index}
              className="rounded-lg p-3 text-center"
              style={{ backgroundColor: `${p.color}20`, borderLeft: `3px solid ${p.color}` }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.7 + index * 0.05 }}
            >
              <div className="text-2xl mb-1">{p.emoji}</div>
              <div className="font-nunito font-bold text-sm truncate">{p.name}</div>
              <div className="font-bangers text-xs" style={{ color: p.color }}>
                {p.characterName}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Film strip decoration */}
        <div className="mt-4 flex justify-center gap-2">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="w-3 h-4 bg-foreground/20 rounded-sm" />
          ))}
        </div>
      </motion.div>

      {/* Share Buttons */}
      <div className="flex flex-wrap justify-center gap-4">
        <motion.button
          className="flex items-center gap-2 px-6 py-3 bg-[#1DA1F2] text-white rounded-xl font-nunito font-bold shadow-md"
          onClick={handleTwitterShare}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          <Twitter size={20} />
          Share on Twitter
        </motion.button>

        <motion.button
          className="flex items-center gap-2 px-6 py-3 bg-[#4267B2] text-white rounded-xl font-nunito font-bold shadow-md"
          onClick={handleFacebookShare}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          <Facebook size={20} />
          Share on Facebook
        </motion.button>

        <motion.button
          className="flex items-center gap-2 px-6 py-3 bg-brightYellow text-foreground rounded-xl font-nunito font-bold shadow-md border-2 border-foreground/20"
          onClick={handleCopyLink}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link2 size={20} />
          Copy Results
        </motion.button>
      </div>
    </motion.div>
  );
};

export default GroupShareCard;
