import { motion } from "framer-motion";

const SketchOverlay = () => {
  const sketchElements = [
    // Stars
    { type: "star", x: 150, y: 120, color: "#FF0000", size: 50, rotation: -15 },
    { type: "star", x: 1700, y: 180, color: "#0000FF", size: 60, rotation: 20 },
    { type: "star", x: 200, y: 800, color: "#FFFF00", size: 45, rotation: 10 },
    { type: "star", x: 1650, y: 750, color: "#FF00FF", size: 55, rotation: -25 },
    { type: "star", x: 100, y: 450, color: "#00FF00", size: 40, rotation: 5 },
    { type: "star", x: 1800, y: 500, color: "#FF6600", size: 50, rotation: -10 },
    { type: "star", x: 350, y: 200, color: "#FF1493", size: 35, rotation: 30 },
    { type: "star", x: 1500, y: 100, color: "#00FFFF", size: 45, rotation: -20 },
    
    // Circles
    { type: "circle", x: 1600, y: 220, color: "#FFFF00", size: 60, rotation: 0 },
    { type: "circle", x: 180, y: 650, color: "#0000FF", size: 50, rotation: 0 },
    { type: "circle", x: 1750, y: 600, color: "#FF0000", size: 45, rotation: 0 },
    { type: "circle", x: 250, y: 350, color: "#FF00FF", size: 55, rotation: 0 },
    { type: "circle", x: 1550, y: 400, color: "#00FF00", size: 40, rotation: 0 },
    
    // Hearts
    { type: "heart", x: 120, y: 280, color: "#FF1493", size: 45, rotation: -10 },
    { type: "heart", x: 1700, y: 350, color: "#FF0000", size: 50, rotation: 15 },
    { type: "heart", x: 200, y: 550, color: "#FF00FF", size: 40, rotation: -5 },
    { type: "heart", x: 1650, y: 850, color: "#FF6600", size: 55, rotation: 20 },
    
    // Lightning bolts
    { type: "lightning", x: 300, y: 100, color: "#FFFF00", size: 70, rotation: -15 },
    { type: "lightning", x: 1550, y: 150, color: "#FF6600", size: 60, rotation: 10 },
    { type: "lightning", x: 150, y: 750, color: "#FF0000", size: 55, rotation: -20 },
    { type: "lightning", x: 1750, y: 450, color: "#FFFF00", size: 65, rotation: 5 },
    
    // Spirals
    { type: "spiral", x: 250, y: 150, color: "#00FFFF", size: 50, rotation: 0 },
    { type: "spiral", x: 1680, y: 280, color: "#FF00FF", size: 45, rotation: 0 },
    { type: "spiral", x: 130, y: 500, color: "#00FF00", size: 55, rotation: 0 },
    { type: "spiral", x: 1720, y: 680, color: "#0000FF", size: 40, rotation: 0 },
    
    // Scribbles (diagonal lines)
    { type: "scribble", x: 400, y: 80, color: "#0000FF", size: 80, rotation: 45 },
    { type: "scribble", x: 1400, y: 120, color: "#FF0000", size: 70, rotation: -30 },
    { type: "scribble", x: 350, y: 850, color: "#00FF00", size: 75, rotation: 60 },
    { type: "scribble", x: 1480, y: 800, color: "#FFFF00", size: 65, rotation: -45 },
    { type: "scribble", x: 80, y: 350, color: "#FF6600", size: 60, rotation: 30 },
    { type: "scribble", x: 1820, y: 380, color: "#FF00FF", size: 70, rotation: -60 },
    
    // Arrows
    { type: "arrow", x: 280, y: 700, color: "#FF0000", size: 80, rotation: 45 },
    { type: "arrow", x: 1580, y: 550, color: "#0000FF", size: 70, rotation: -30 },
    { type: "arrow", x: 100, y: 200, color: "#00FF00", size: 60, rotation: 90 },
    { type: "arrow", x: 1780, y: 150, color: "#FF6600", size: 75, rotation: -120 },
  ];

  const renderElement = (el: typeof sketchElements[0], index: number) => {
    const animationDelay = index * 0.03;
    
    switch (el.type) {
      case "star":
        return (
          <motion.path
            key={index}
            d={`M ${el.x},${el.y - el.size/2} 
                L ${el.x + el.size/5},${el.y - el.size/6} 
                L ${el.x + el.size/2},${el.y - el.size/6} 
                L ${el.x + el.size/4},${el.y + el.size/8} 
                L ${el.x + el.size/3},${el.y + el.size/2} 
                L ${el.x},${el.y + el.size/4} 
                L ${el.x - el.size/3},${el.y + el.size/2} 
                L ${el.x - el.size/4},${el.y + el.size/8} 
                L ${el.x - el.size/2},${el.y - el.size/6} 
                L ${el.x - el.size/5},${el.y - el.size/6} Z`}
            fill="none"
            stroke={el.color}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform={`rotate(${el.rotation} ${el.x} ${el.y})`}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: animationDelay }}
            className="sketch-float"
            style={{ animationDelay: `${animationDelay}s` }}
          />
        );
      
      case "circle":
        return (
          <motion.circle
            key={index}
            cx={el.x}
            cy={el.y}
            r={el.size / 2}
            fill="none"
            stroke={el.color}
            strokeWidth="5"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: animationDelay }}
            className="sketch-float"
            style={{ animationDelay: `${animationDelay + 0.5}s` }}
          />
        );
      
      case "heart":
        return (
          <motion.path
            key={index}
            d={`M ${el.x},${el.y + el.size/4} 
                C ${el.x - el.size/2},${el.y - el.size/4} 
                  ${el.x - el.size/2},${el.y - el.size/2} 
                  ${el.x},${el.y - el.size/4}
                C ${el.x + el.size/2},${el.y - el.size/2} 
                  ${el.x + el.size/2},${el.y - el.size/4} 
                  ${el.x},${el.y + el.size/4}`}
            fill="none"
            stroke={el.color}
            strokeWidth="4"
            strokeLinecap="round"
            transform={`rotate(${el.rotation} ${el.x} ${el.y})`}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: animationDelay }}
            className="sketch-float"
            style={{ animationDelay: `${animationDelay + 1}s` }}
          />
        );
      
      case "lightning":
        return (
          <motion.path
            key={index}
            d={`M ${el.x},${el.y} 
                L ${el.x + el.size/4},${el.y + el.size/3} 
                L ${el.x + el.size/8},${el.y + el.size/3} 
                L ${el.x + el.size/3},${el.y + el.size} 
                L ${el.x},${el.y + el.size/2} 
                L ${el.x + el.size/6},${el.y + el.size/2} Z`}
            fill="none"
            stroke={el.color}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform={`rotate(${el.rotation} ${el.x} ${el.y + el.size/2})`}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: animationDelay }}
            className="sketch-float"
            style={{ animationDelay: `${animationDelay + 0.3}s` }}
          />
        );
      
      case "spiral":
        return (
          <motion.path
            key={index}
            d={`M ${el.x},${el.y} 
                Q ${el.x + el.size/4},${el.y - el.size/4} ${el.x + el.size/3},${el.y}
                Q ${el.x + el.size/2},${el.y + el.size/3} ${el.x + el.size/4},${el.y + el.size/2}
                Q ${el.x - el.size/4},${el.y + el.size/2} ${el.x - el.size/3},${el.y + el.size/4}
                Q ${el.x - el.size/2},${el.y - el.size/4} ${el.x},${el.y - el.size/3}`}
            fill="none"
            stroke={el.color}
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: animationDelay }}
            className="sketch-float"
            style={{ animationDelay: `${animationDelay + 0.7}s` }}
          />
        );
      
      case "scribble":
        return (
          <motion.g key={index} transform={`rotate(${el.rotation} ${el.x} ${el.y})`}>
            {[0, 1, 2].map((i) => (
              <motion.line
                key={i}
                x1={el.x}
                y1={el.y + i * 6}
                x2={el.x + el.size}
                y2={el.y + i * 6 - el.size/3}
                stroke={el.color}
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.4, delay: animationDelay + i * 0.1 }}
                className="sketch-float"
                style={{ animationDelay: `${animationDelay + 0.2 + i * 0.5}s` }}
              />
            ))}
          </motion.g>
        );
      
      case "arrow":
        return (
          <motion.g key={index} transform={`rotate(${el.rotation} ${el.x} ${el.y})`}>
            <motion.line
              x1={el.x}
              y1={el.y}
              x2={el.x + el.size}
              y2={el.y}
              stroke={el.color}
              strokeWidth="5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: animationDelay }}
            />
            <motion.path
              d={`M ${el.x + el.size - 15},${el.y - 12} L ${el.x + el.size},${el.y} L ${el.x + el.size - 15},${el.y + 12}`}
              fill="none"
              stroke={el.color}
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.3, delay: animationDelay + 0.3 }}
              className="sketch-float"
              style={{ animationDelay: `${animationDelay}s` }}
            />
          </motion.g>
        );
      
      default:
        return null;
    }
  };

  return (
    <svg
      className="fixed inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 1920 1080"
      preserveAspectRatio="xMidYMid slice"
      style={{ zIndex: 5, opacity: 0.3 }}
    >
      {sketchElements.map((el, index) => renderElement(el, index))}
    </svg>
  );
};

export default SketchOverlay;
