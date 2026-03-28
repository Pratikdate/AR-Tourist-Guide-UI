import { motion } from 'motion/react';

interface AnchorDotProps {
  x: number;
  y: number;
  onClick: () => void;
  isActive?: boolean;
}

export function AnchorDot({ x, y, onClick, isActive = false }: AnchorDotProps) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="absolute cursor-pointer"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transform: 'translate(-50%, -50%)',
      }}
      onClick={onClick}
    >
      {/* Ripple rings */}
      <motion.div
        className="absolute inset-0"
        style={{
          width: '24px',
          height: '24px',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      >
        <motion.div
          className="absolute inset-0 rounded-full border-2"
          style={{ borderColor: '#22c97a' }}
          animate={{
            scale: [1, 2.5],
            opacity: [0.6, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
        <motion.div
          className="absolute inset-0 rounded-full border-2"
          style={{ borderColor: '#22c97a' }}
          animate={{
            scale: [1, 2.5],
            opacity: [0.6, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeOut',
            delay: 1,
          }}
        />
      </motion.div>
      
      {/* Center dot */}
      <motion.div
        className="w-2 h-2 rounded-full relative z-10"
        style={{ backgroundColor: '#22c97a' }}
        animate={isActive ? { scale: [1, 1.2, 1] } : {}}
        transition={{
          duration: 0.5,
          repeat: isActive ? Infinity : 0,
        }}
      />
    </motion.div>
  );
}
