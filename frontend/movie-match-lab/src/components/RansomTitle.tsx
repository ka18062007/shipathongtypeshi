import RansomLetter from "./RansomLetter";
import { motion } from "framer-motion";

interface RansomTitleProps {
  text: string;
}

const RansomTitle = ({ text }: RansomTitleProps) => {
  const letters = text.split("");
  
  return (
    <motion.div 
      className="flex flex-wrap justify-center items-center gap-2 md:gap-4 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {letters.map((letter, index) => (
        <RansomLetter
          key={`${letter}-${index}`}
          letter={letter}
          index={index}
          totalLetters={letters.length}
        />
      ))}
    </motion.div>
  );
};

export default RansomTitle;
