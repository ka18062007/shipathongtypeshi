import { motion } from "framer-motion";

const paperScraps = [
  { text: "All is well!", bg: "bg-brightYellow", x: "5%", y: "15%", rotate: -8 },
  { text: "3 Idiots", bg: "bg-hotPink", x: "85%", y: "20%", rotate: 5 },
  { text: "Bollywood", bg: "bg-electricBlue", x: "10%", y: "75%", rotate: 12 },
  { text: "Engineering", bg: "bg-limeGreen", x: "88%", y: "70%", rotate: -6 },
  { text: "⭐ MATCH ⭐", bg: "bg-vividOrange", x: "3%", y: "45%", rotate: 15 },
  { text: "🎬 MOVIE 🎬", bg: "bg-deepPurple text-primary-foreground", x: "92%", y: "45%", rotate: -10 },
];

const DecorativeElements = () => {
  return (
    <>
      {paperScraps.map((scrap, index) => (
        <motion.div
          key={index}
          className={`paper-scrap ${scrap.bg} absolute hidden md:block`}
          style={{
            left: scrap.x,
            top: scrap.y,
            transform: `rotate(${scrap.rotate}deg)`,
            zIndex: 4,
          }}
          initial={{ scale: 0, opacity: 0, rotate: scrap.rotate + 180 }}
          animate={{ scale: 1, opacity: 1, rotate: scrap.rotate }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 20,
            delay: 1.5 + index * 0.1,
          }}
          whileHover={{
            scale: 1.15,
            rotate: scrap.rotate + 5,
            zIndex: 50,
          }}
        >
          {scrap.text}
        </motion.div>
      ))}

      {/* Washi tape strips */}
      <motion.div
        className="absolute hidden lg:block"
        style={{
          left: "8%",
          top: "30%",
          width: "80px",
          height: "25px",
          background: "repeating-linear-gradient(45deg, hsl(340, 82%, 52%), hsl(340, 82%, 52%) 5px, hsl(340, 82%, 70%) 5px, hsl(340, 82%, 70%) 10px)",
          transform: "rotate(-25deg)",
          opacity: 0.8,
          zIndex: 3,
        }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 0.8 }}
        transition={{ duration: 0.5, delay: 1.8 }}
      />
      
      <motion.div
        className="absolute hidden lg:block"
        style={{
          right: "10%",
          top: "35%",
          width: "70px",
          height: "22px",
          background: "repeating-linear-gradient(-45deg, hsl(207, 90%, 54%), hsl(207, 90%, 54%) 4px, hsl(207, 90%, 70%) 4px, hsl(207, 90%, 70%) 8px)",
          transform: "rotate(20deg)",
          opacity: 0.8,
          zIndex: 3,
        }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 0.8 }}
        transition={{ duration: 0.5, delay: 1.9 }}
      />

      <motion.div
        className="absolute hidden lg:block"
        style={{
          left: "12%",
          bottom: "25%",
          width: "60px",
          height: "20px",
          background: "repeating-linear-gradient(45deg, hsl(54, 100%, 62%), hsl(54, 100%, 62%) 6px, hsl(54, 100%, 75%) 6px, hsl(54, 100%, 75%) 12px)",
          transform: "rotate(35deg)",
          opacity: 0.85,
          zIndex: 3,
        }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 0.85 }}
        transition={{ duration: 0.5, delay: 2.0 }}
      />

      <motion.div
        className="absolute hidden lg:block"
        style={{
          right: "8%",
          bottom: "30%",
          width: "75px",
          height: "24px",
          background: "repeating-linear-gradient(-45deg, hsl(88, 100%, 51%), hsl(88, 100%, 51%) 5px, hsl(88, 100%, 70%) 5px, hsl(88, 100%, 70%) 10px)",
          transform: "rotate(-15deg)",
          opacity: 0.8,
          zIndex: 3,
        }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 0.8 }}
        transition={{ duration: 0.5, delay: 2.1 }}
      />

      {/* Polka dot decorations */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`dot-${i}`}
          className="absolute rounded-full hidden md:block"
          style={{
            width: 15 + Math.random() * 20,
            height: 15 + Math.random() * 20,
            left: `${5 + (i % 4) * 25 + Math.random() * 10}%`,
            top: `${10 + Math.floor(i / 4) * 70 + Math.random() * 20}%`,
            backgroundColor: [
              "hsl(340, 82%, 52%)",
              "hsl(207, 90%, 54%)",
              "hsl(54, 100%, 62%)",
              "hsl(88, 100%, 51%)",
              "hsl(36, 100%, 50%)",
              "hsl(291, 64%, 42%)",
              "hsl(187, 100%, 42%)",
              "hsl(4, 90%, 58%)",
            ][i % 8],
            opacity: 0.6,
            zIndex: 2,
          }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 15,
            delay: 2.2 + i * 0.05,
          }}
        />
      ))}
    </>
  );
};

export default DecorativeElements;
