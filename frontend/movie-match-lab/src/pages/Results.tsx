import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, RefreshCw, Home, Sparkles, Users } from "lucide-react";
import GroupMemberCard from "@/components/GroupMemberCard";
import GroupShareCard from "@/components/GroupShareCard";
import SketchOverlay from "@/components/SketchOverlay";
import { Character } from "@/data/characters";
import { API_ENDPOINTS } from "@/config";
import { Progress } from "@/components/ui/progress";

interface ParticipantResult {
  name: string;
  character: Character;
  similarity_score?: number;
  participant_description?: string;
}

interface ProgressInfo {
  stage: string;
  message: string;
  current: number;
  total: number;
  percentage: number;
}

const Results = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session");
  const [participants, setParticipants] = useState<ParticipantResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState<ProgressInfo | null>(null);

  useEffect(() => {
    if (!sessionId) {
      setError("No session ID provided. Please upload a chat file first.");
      setIsLoading(false);
      return;
    }

    let pollInterval: NodeJS.Timeout;

    const fetchResults = async () => {
      try {
        const response = await fetch(API_ENDPOINTS.results(sessionId));
        
        if (!response.ok) {
          if (response.status === 404) {
            setError("Session not found. Please upload a new chat file.");
            setIsLoading(false);
            return;
          }
          throw new Error("Failed to fetch results");
        }

        const data = await response.json();

        if (data.progress) {
          setProgress(data.progress);
        }

        if (data.status === "completed") {
          setParticipants(data.participants || []);
          setIsLoading(false);
          clearInterval(pollInterval);
        } else if (data.status === "error") {
          setError(data.error || "Analysis failed");
          setIsLoading(false);
          clearInterval(pollInterval);
        }
        // If still processing, continue polling
      } catch (err) {
        console.error("Error fetching results:", err);
        setError("Failed to fetch results. Please try again.");
        setIsLoading(false);
        clearInterval(pollInterval);
      }
    };

    // Start polling
    fetchResults();
    pollInterval = setInterval(fetchResults, 2000);

    return () => {
      if (pollInterval) {
        clearInterval(pollInterval);
      }
    };
  }, [sessionId]);

  const handleTryAgain = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen graph-paper-bg relative overflow-x-hidden">
      {/* Sketch Overlay */}
      <SketchOverlay />

      {/* Halftone overlay */}
      <div className="fixed inset-0 halftone-overlay opacity-[0.02] pointer-events-none z-[1]" />

      {/* Navigation */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 p-4 flex justify-between items-center bg-background/80 backdrop-blur-sm"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <motion.button
          className="flex items-center gap-2 px-4 py-2 bg-card rounded-xl font-nunito font-bold border-2 border-foreground/20 shadow-md"
          onClick={() => navigate("/")}
          whileHover={{ scale: 1.05, x: -5 }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft size={20} />
          <span className="hidden sm:inline">Back</span>
        </motion.button>

        <motion.div
          className="font-bangers text-2xl text-hotPink"
          style={{ textShadow: "2px 2px 0 hsl(54, 100%, 62%)" }}
        >
          MOVIEMATCH
        </motion.div>

        <motion.button
          className="flex items-center gap-2 px-4 py-2 bg-hotPink text-primary-foreground rounded-xl font-nunito font-bold shadow-md"
          onClick={handleTryAgain}
          whileHover={{ scale: 1.05, rotate: 5 }}
          whileTap={{ scale: 0.95 }}
        >
          <RefreshCw size={20} />
          <span className="hidden sm:inline">Try Again</span>
        </motion.button>
      </motion.nav>

      {/* Main Content */}
      <div className="relative pt-20 pb-12 px-4 min-h-screen flex flex-col items-center">
        <AnimatePresence mode="wait">
          {error ? (
            <motion.div
              key="error"
              className="flex-1 flex flex-col items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="text-center p-8 bg-card rounded-xl border-4 border-red-500 max-w-md">
                <h2 className="font-bangers text-3xl text-red-500 mb-4">Oops!</h2>
                <p className="font-nunito text-muted-foreground mb-6">{error}</p>
                <motion.button
                  className="px-6 py-3 bg-hotPink text-white rounded-xl font-nunito font-bold"
                  onClick={() => navigate("/")}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Upload New Chat
                </motion.button>
              </div>
            </motion.div>
          ) : isLoading ? (
            <motion.div
              key="loading"
              className="flex-1 flex flex-col items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Loading Animation */}
              <motion.div
                className="relative w-40 h-40 mb-8"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: "conic-gradient(from 0deg, hsl(340, 82%, 52%), hsl(207, 90%, 54%), hsl(54, 100%, 62%), hsl(88, 100%, 51%), hsl(340, 82%, 52%))",
                    filter: "blur(8px)",
                  }}
                />
                <div className="absolute inset-4 bg-background rounded-full flex items-center justify-center">
                  <Users className="w-12 h-12 text-hotPink animate-pulse" />
                </div>
              </motion.div>

              <motion.h2
                className="font-bangers text-3xl text-foreground mb-2 text-center"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                {progress?.message || "Analyzing Group Chat..."}
              </motion.h2>
              <p className="font-nunito text-muted-foreground text-center mb-4">
                {progress ? `${progress.percentage}% complete` : "Matching everyone to their perfect character!"}
              </p>

              {/* Progress Bar */}
              <div className="w-full max-w-md px-4 mb-6">
                <Progress 
                  value={progress?.percentage || 0} 
                  className="h-3"
                />
              </div>

              {/* Loading dots */}
              <div className="flex gap-2 mt-6">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-4 h-4 rounded-full bg-hotPink"
                    animate={{ y: [0, -15, 0] }}
                    transition={{
                      duration: 0.6,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          ) : participants.length > 0 ? (
            <motion.div
              key="results"
              className="flex-1 flex flex-col items-center w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {/* Header */}
              <motion.div
                className="text-center mb-8 mt-4"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <motion.div
                  className="inline-flex items-center gap-3 mb-2"
                  animate={{ rotate: [0, 1, -1, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Sparkles className="text-brightYellow" size={32} />
                  <h1
                    className="font-bangers text-4xl md:text-5xl text-foreground"
                    style={{ textShadow: "4px 4px 0 hsl(340, 82%, 52%)" }}
                  >
                    Group Results!
                  </h1>
                  <Sparkles className="text-brightYellow" size={32} />
                </motion.div>
                <p className="font-nunito text-lg text-muted-foreground font-semibold">
                  {participants.length} friends matched to their 3 Idiots characters
                </p>
              </motion.div>

              {/* Participants Grid */}
              <div className="w-full max-w-6xl px-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {participants.map((participant, index) => (
                    <GroupMemberCard
                      key={participant.name}
                      participantName={participant.name}
                      character={participant.character}
                      index={index}
                      participantDescription={participant.participant_description}
                    />
                  ))}
                </div>
              </div>

              {/* Share Section */}
              <GroupShareCard
                participants={participants.map(p => ({
                  name: p.name,
                  characterName: p.character.name,
                  emoji: p.character.emoji,
                  color: p.character.color,
                }))}
              />

              {/* Bottom CTA */}
              <motion.div
                className="mt-12 text-center pb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2 }}
              >
                <motion.button
                  className="inline-flex items-center gap-3 px-8 py-4 bg-brightYellow rounded-xl font-bangers text-xl text-foreground border-4 border-foreground/20"
                  style={{
                    boxShadow: "6px 6px 0 hsl(340, 82%, 52%), 0 10px 30px rgba(0,0,0,0.1)",
                  }}
                  onClick={() => navigate("/")}
                  whileHover={{ scale: 1.05, rotate: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Home size={24} />
                  Try with another chat!
                </motion.button>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Results;
