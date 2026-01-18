import { motion } from "framer-motion";

interface CurvedTextProps {
  text: string;
  radius: number;
  startAngle: number;
  color: string;
  isTop?: boolean;
}

const CurvedText = ({ text, radius, startAngle, color, isTop = true }: CurvedTextProps) => {
  const pathId = `curve-${isTop ? 'top' : 'bottom'}-${radius}`;
  
  return (
    <motion.svg
      className="absolute pointer-events-none"
      style={{
        width: radius * 2 + 100,
        height: radius + 60,
        left: "50%",
        transform: "translateX(-50%)",
        top: isTop ? `calc(50% - ${radius + 30}px)` : undefined,
        bottom: isTop ? undefined : `calc(50% - ${radius + 30}px)`,
        zIndex: 12,
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 1.2 }}
    >
      <defs>
        <path
          id={pathId}
          d={
            isTop
              ? `M 50,${radius + 30} A ${radius},${radius} 0 0,1 ${radius * 2 + 50},${radius + 30}`
              : `M 50,30 A ${radius},${radius} 0 0,0 ${radius * 2 + 50},30`
          }
          fill="none"
        />
      </defs>
      <text
        className="font-marker"
        style={{
          fontSize: "20px",
          letterSpacing: "4px",
          fill: color,
          stroke: "white",
          strokeWidth: "3px",
          paintOrder: "stroke fill",
        }}
      >
        <textPath
          href={`#${pathId}`}
          startOffset="50%"
          textAnchor="middle"
        >
          {text}
        </textPath>
      </text>
    </motion.svg>
  );
};

export default CurvedText;
