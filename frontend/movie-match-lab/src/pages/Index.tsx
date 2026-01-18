import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import RansomTitle from "@/components/RansomTitle";
import CharacterCutout from "@/components/CharacterCutout";
import SketchOverlay from "@/components/SketchOverlay";
import UploadZone from "@/components/UploadZone";
import CurvedText from "@/components/CurvedText";
import DecorativeElements from "@/components/DecorativeElements";
import { toast } from "sonner";
import { API_ENDPOINTS } from "@/config";

const characters = [
  { name: "Rancho", angle: -90, distance: 280, color: "hsl(340, 82%, 52%)", size: 100, rotation: -3 },
  { name: "Farhan", angle: -35, distance: 300, color: "hsl(207, 90%, 54%)", size: 95, rotation: 5 },
  { name: "Raju", angle: 35, distance: 300, color: "hsl(54, 100%, 62%)", size: 95, rotation: -6 },
  { name: "Virus", angle: 90, distance: 280, color: "hsl(291, 64%, 42%)", size: 100, rotation: 4 },
  { name: "Pia", angle: 145, distance: 300, color: "hsl(88, 100%, 51%)", size: 95, rotation: -2 },
  { name: "Chatur", angle: -145, distance: 300, color: "hsl(36, 100%, 50%)", size: 95, rotation: 6 },
  { name: "Group Shot", angle: 180, distance: 280, color: "hsl(187, 100%, 42%)", size: 100, rotation: -4 },
  { name: "Joy Lobo", angle: -180, distance: 280, color: "hsl(4, 90%, 58%)", size: 100, rotation: 3 },
];

const Index = () => {
  const navigate = useNavigate();
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileSelect = useCallback(async (file: File) => {
    setUploadedFile(file);
    setIsUploading(true);
    
    toast.success(`Uploaded: ${file.name}`, {
      description: "Uploading your chat to analyze...",
      style: {
        background: "hsl(54, 100%, 62%)",
        border: "3px solid hsl(340, 82%, 52%)",
        fontFamily: "Bangers, cursive",
      },
    });

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(API_ENDPOINTS.upload, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Upload failed");
      }

      const data = await response.json();
      const sessionId = data.session_id;

      toast.success("Upload successful!", {
        description: "Analyzing your chat to find character matches...",
      });

      // Navigate to results with session ID
      navigate(`/results?session=${sessionId}`);
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Upload failed", {
        description: "Please try again. Make sure the backend is running.",
      });
      setIsUploading(false);
      setUploadedFile(null);
    }
  }, [navigate]);

  return (
    <div className="min-h-screen graph-paper-bg relative overflow-hidden">
      {/* Halftone overlay for print magazine feel */}
      <div className="fixed inset-0 halftone-overlay opacity-[0.02] pointer-events-none z-[1]" />
      
      {/* Sketch Overlay - Crayon doodles */}
      <SketchOverlay />
      
      {/* Decorative paper scraps and elements */}
      <DecorativeElements />

      {/* Main content container */}
      <div className="relative min-h-screen flex flex-col items-center justify-center py-12 px-4">
        
        {/* Title Section */}
        <motion.div
          className="mb-6 md:mb-10"
          style={{ zIndex: 10 }}
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <RansomTitle text="MOVIEMATCH" />
          
          {/* Subtitle */}
          <motion.p
            className="text-center mt-3 font-nunito text-base md:text-lg font-bold text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            Which 3 Idiots character are you?
          </motion.p>
        </motion.div>

        {/* Central area with upload zone and characters */}
        <div className="relative w-full max-w-2xl h-[500px] md:h-[550px] flex items-center justify-center">
          
          {/* Character cutouts arranged radially */}
          <div className="hidden md:block">
            {characters.map((char, index) => (
              <CharacterCutout
                key={char.name}
                name={char.name}
                position={{ angle: char.angle, distance: char.distance }}
                color={char.color}
                size={char.size}
                rotation={char.rotation}
                delay={0.4 + index * 0.15}
              />
            ))}
          </div>

          {/* Mobile character cutouts - simplified layout */}
          <div className="md:hidden absolute inset-0 pointer-events-none">
            {characters.slice(0, 4).map((char, index) => {
              const mobilePositions = [
                { x: -100, y: -120 },
                { x: 100, y: -120 },
                { x: -100, y: 120 },
                { x: 100, y: 120 },
              ];
              return (
                <motion.div
                  key={char.name}
                  className="character-container absolute pointer-events-auto"
                  style={{
                    left: `calc(50% + ${mobilePositions[index].x}px)`,
                    top: `calc(50% + ${mobilePositions[index].y}px)`,
                    transform: `translate(-50%, -50%) rotate(${char.rotation}deg)`,
                    zIndex: 8 + index,
                  }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <div
                    className="glitch-cutout rounded-lg overflow-hidden"
                    style={{
                      width: 80,
                      height: 96,
                      backgroundColor: char.color,
                      boxShadow: `4px 4px 0 ${char.color}88`,
                    }}
                  >
                    <div className="w-full h-full flex items-center justify-center p-2">
                      <span className="font-bangers text-sm text-center leading-tight drop-shadow-md" style={{ color: 'white', textShadow: '1px 1px 0 rgba(0,0,0,0.3)' }}>
                        {char.name}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Curved text - desktop only */}
          <div className="hidden lg:block">
            <CurvedText
              text="✨ YOUR CHAT • YOUR CHARACTER ✨"
              radius={200}
              startAngle={180}
              color="hsl(340, 82%, 52%)"
              isTop={true}
            />
            <CurvedText
              text="🎬 ANALYZE • MATCH • DISCOVER 🎬"
              radius={200}
              startAngle={0}
              color="hsl(207, 90%, 54%)"
              isTop={false}
            />
          </div>

          {/* Central Upload Zone */}
          <div className="relative z-[100] flex items-center justify-center">
            <UploadZone onFileSelect={handleFileSelect} />
          </div>
        </div>

        {/* Result display when file is uploaded */}
        {uploadedFile && (
          <motion.div
            className="mt-8 p-6 bg-card rounded-xl border-4 border-hotPink shadow-lg"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            style={{ zIndex: 100 }}
          >
            <p className="font-bangers text-2xl text-foreground text-shadow-yellow">
              🎬 Analyzing: {uploadedFile.name}
            </p>
            <p className="font-nunito text-muted-foreground mt-2">
              Finding your perfect character match...
            </p>
          </motion.div>
        )}

        {/* Footer text */}
        <motion.footer
          className="mt-6 text-center"
          style={{ zIndex: 10 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.5 }}
        >
          <p className="font-nunito text-sm text-muted-foreground">
            Upload your chat to discover which character you are!
          </p>
        </motion.footer>
      </div>
    </div>
  );
};

export default Index;
