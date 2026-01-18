import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { CloudUpload, FileText } from "lucide-react";

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
}

const UploadZone = ({ onFileSelect }: UploadZoneProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      
      const files = e.dataTransfer.files;
      if (files.length > 0) {
        const file = files[0];
        if (file.name.endsWith(".txt")) {
          onFileSelect(file);
        } else {
          alert("Please upload a .txt file");
        }
      }
    },
    [onFileSelect]
  );

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (file.name.endsWith(".txt")) {
        onFileSelect(file);
      } else {
        alert("Please upload a .txt file");
      }
    }
  };

  return (
    <motion.div
      className={`upload-zone cursor-pointer p-8 md:p-12 w-[90%] max-w-[450px] gentle-pulse ${
        isDragging ? "dragging" : ""
      }`}
      style={{ zIndex: 100 }}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 20,
        delay: 0.8,
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".txt"
        onChange={handleFileChange}
        className="hidden"
      />
      
      <div className="flex flex-col items-center gap-4">
        {/* Upload Icon */}
        <motion.div
          className="icon-bounce"
          style={{
            background: "linear-gradient(135deg, hsl(340, 82%, 52%) 0%, hsl(207, 90%, 54%) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          <CloudUpload 
            size={80} 
            strokeWidth={2.5}
            className="text-hotPink"
            style={{ stroke: "url(#icon-gradient)" }}
          />
          <svg width="0" height="0">
            <defs>
              <linearGradient id="icon-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(340, 82%, 52%)" />
                <stop offset="100%" stopColor="hsl(207, 90%, 54%)" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>

        {/* Primary Text */}
        <h2 className="font-marker text-2xl md:text-3xl text-foreground text-shadow-yellow text-center">
          Drop Your Chat Here
        </h2>

        {/* Secondary Text */}
        <div className="flex items-center gap-2 text-muted-foreground font-nunito text-lg font-semibold">
          <FileText size={20} className="text-vividOrange" />
          <span>or click to browse</span>
        </div>

        {/* File Badge */}
        <motion.div
          className="bg-brightYellow border-2 border-foreground px-4 py-1 font-nunito font-bold text-sm text-foreground rounded-md"
          style={{ transform: "rotate(-2deg)" }}
          whileHover={{ rotate: 2, scale: 1.05 }}
        >
          .txt files only
        </motion.div>
      </div>

      {/* Dragging overlay effect */}
      {isDragging && (
        <motion.div
          className="absolute inset-0 rounded-3xl bg-turquoise/20 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />
      )}
    </motion.div>
  );
};

export default UploadZone;
