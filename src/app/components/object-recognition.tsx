import { motion } from 'motion/react';

interface ObjectRecognitionProps {
  name: string;
  era: string;
  bounds: { x: number; y: number; width: number; height: number };
}

export function ObjectRecognition({ name, era, bounds }: ObjectRecognitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="absolute z-20"
      style={{
        left: `${bounds.x}%`,
        top: `${bounds.y}%`,
        width: `${bounds.width}%`,
        height: `${bounds.height}%`,
      }}
    >
      {/* Dashed frame */}
      <svg
        className="absolute inset-0 w-full h-full"
        style={{ overflow: 'visible' }}
      >
        <motion.rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          fill="none"
          stroke="#22c97a"
          strokeWidth="2"
          strokeDasharray="8 4"
          rx="12"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5 }}
        />
      </svg>
      
      {/* Info chip - above frame */}
      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap"
      >
        <div className="bg-black/80 backdrop-blur-md rounded-full px-3 py-1.5 flex items-center gap-2">
          <span className="text-white text-xs font-medium">{name}</span>
          <span className="text-white/60 text-xs">·</span>
          <span className="text-white/80 text-xs">{era}</span>
        </div>
      </motion.div>
      
      {/* Tap to explore chip - below frame */}
      <motion.div
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute -bottom-10 left-1/2 -translate-x-1/2"
      >
        <div 
          className="rounded-full px-4 py-1.5"
          style={{ backgroundColor: '#22c97a' }}
        >
          <span className="text-white text-xs font-medium">Tap to explore →</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
