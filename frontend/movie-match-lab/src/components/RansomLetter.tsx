import { motion } from "framer-motion";
import { useMemo } from "react";

interface RansomLetterProps {
  letter: string;
  index: number;
  totalLetters: number;
}

const letterStyles = [
  { bg: "bg-hotPink", text: "text-foreground", rotate: -4 },
  { bg: "bg-brightYellow", text: "text-foreground", rotate: 3 },
  { bg: "bg-electricBlue", text: "text-primary-foreground", rotate: -5 },
  { bg: "bg-vividOrange", text: "text-foreground", rotate: 2 },
  { bg: "bg-limeGreen", text: "text-foreground", rotate: 4 },
  { bg: "bg-deepPurple", text: "text-primary-foreground", rotate: -3 },
  { bg: "bg-turquoise", text: "text-foreground", rotate: 5 },
  { bg: "bg-vividRed", text: "text-primary-foreground", rotate: -2 },
  { bg: "bg-amber", text: "text-foreground", rotate: 3 },
  { bg: "bg-teal", text: "text-primary-foreground", rotate: -4 },
];

const RansomLetter = ({ letter, index, totalLetters }: RansomLetterProps) => {
  const style = useMemo(() => {
    return letterStyles[index % letterStyles.length];
  }, [index]);

  const verticalOffset = useMemo(() => {
    return Math.sin(index * 1.5) * 10;
  }, [index]);

  return (
    <motion.span
      className={`ransom-letter ${style.bg} ${style.text} inline-block`}
      style={{
        transform: `rotate(${style.rotate}deg) translateY(${verticalOffset}px)`,
      }}
      initial={{ y: -100, opacity: 0, rotate: -180 }}
      animate={{ y: 0, opacity: 1, rotate: style.rotate }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
        delay: index * 0.08,
      }}
      whileHover={{
        scale: 1.1,
        rotate: style.rotate + 5,
        transition: { duration: 0.2 },
      }}
    >
      {letter}
    </motion.span>
  );
};

export default RansomLetter;
