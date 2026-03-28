import { motion } from 'motion/react';
import { X, Play, RotateCcw, Calendar, MapPin, User, Ruler, Maximize2 } from 'lucide-react';

interface ARInfoCardProps {
  object: {
    name: string;
    era: string;
    description: string;
    facts: Array<{ icon: string; label: string; value: string }>;
  };
  anchorPosition: { x: number; y: number };
  onClose: () => void;
  onAudioGuide: () => void;
  onTimeTravel: () => void;
}

const iconMap: Record<string, any> = {
  calendar: Calendar,
  location: MapPin,
  creator: User,
  dimensions: Ruler,
};

export function ARInfoCard({ object, anchorPosition, onClose, onAudioGuide, onTimeTravel }: ARInfoCardProps) {
  return (
    <>
      {/* Animated leader line with glow */}
      <svg className="absolute inset-0 pointer-events-none z-30" style={{ overflow: 'visible' }}>
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Outer glow line */}
        <motion.line
          x1={`${anchorPosition.x}%`}
          y1={`${anchorPosition.y}%`}
          x2="50%"
          y2="calc(100% - 280px)"
          stroke="#22c97a"
          strokeWidth="3"
          opacity="0.3"
          filter="url(#glow)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
        
        {/* Main line */}
        <motion.line
          x1={`${anchorPosition.x}%`}
          y1={`${anchorPosition.y}%`}
          x2="50%"
          y2="calc(100% - 280px)"
          stroke="#22c97a"
          strokeWidth="2"
          strokeDasharray="6 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.8 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
        />
      </svg>

      {/* Card with realistic AR styling */}
      <motion.div
        initial={{ y: 150, opacity: 0, scale: 0.85, rotateX: 15 }}
        animate={{ y: 0, opacity: 1, scale: 1, rotateX: 0 }}
        exit={{ y: 150, opacity: 0, scale: 0.85, rotateX: 15 }}
        transition={{ type: 'spring', damping: 20, stiffness: 200 }}
        className="absolute bottom-20 left-1/2 -translate-x-1/2 w-[85%] max-w-md z-40"
        style={{
          perspective: '1000px',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Outer glow/shadow */}
        <div className="absolute inset-0 rounded-3xl blur-2xl opacity-40" style={{ backgroundColor: '#22c97a', transform: 'translateZ(-10px)' }} />
        
        {/* Main card */}
        <div 
          className="relative rounded-3xl overflow-hidden"
          style={{
            background: 'rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(40px)',
            WebkitBackdropFilter: 'blur(40px)',
            border: '1.5px solid rgba(255, 255, 255, 0.25)',
            boxShadow: `
              0 8px 32px 0 rgba(34, 201, 122, 0.2),
              0 20px 60px 0 rgba(0, 0, 0, 0.4),
              inset 0 1px 0 0 rgba(255, 255, 255, 0.3)
            `,
          }}
        >
          {/* Gradient accent at top */}
          <div 
            className="absolute top-0 left-0 right-0 h-1"
            style={{
              background: 'linear-gradient(90deg, rgba(34, 201, 122, 0.8), rgba(34, 201, 122, 0.4), rgba(34, 201, 122, 0.8))',
            }}
          />
          
          {/* Header with frosted glass */}
          <div 
            className="relative px-5 py-4 border-b"
            style={{
              background: 'linear-gradient(135deg, rgba(34, 201, 122, 0.15), rgba(34, 201, 122, 0.05))',
              borderColor: 'rgba(255, 255, 255, 0.1)',
            }}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1 pr-8">
                <h3 className="text-white font-bold text-lg tracking-tight mb-1 drop-shadow-lg">
                  {object.name}
                </h3>
                <div className="flex items-center gap-2">
                  <div 
                    className="px-3 py-1 rounded-full text-xs font-semibold"
                    style={{
                      background: 'rgba(34, 201, 122, 0.25)',
                      color: '#22c97a',
                      border: '1px solid rgba(34, 201, 122, 0.4)',
                      backdropFilter: 'blur(10px)',
                    }}
                  >
                    {object.era}
                  </div>
                  <Maximize2 className="w-3 h-3 text-white/50" />
                </div>
              </div>
              
              {/* Close button */}
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full flex items-center justify-center transition-all active:scale-90"
                style={{
                  background: 'rgba(0, 0, 0, 0.3)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                }}
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
          
          {/* Body */}
          <div className="p-5 space-y-4">
            {/* Facts grid with glassmorphism cards */}
            <div className="grid grid-cols-2 gap-3">
              {object.facts.map((fact, idx) => {
                const Icon = iconMap[fact.icon] || Calendar;
                return (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + idx * 0.05 }}
                    className="rounded-xl p-3"
                    style={{
                      background: 'rgba(255, 255, 255, 0.06)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      backdropFilter: 'blur(10px)',
                    }}
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <div 
                        className="w-6 h-6 rounded-lg flex items-center justify-center"
                        style={{
                          background: 'rgba(34, 201, 122, 0.15)',
                        }}
                      >
                        <Icon className="w-3.5 h-3.5" style={{ color: '#22c97a' }} />
                      </div>
                      <div className="text-white/60 text-[10px] font-medium uppercase tracking-wide">
                        {fact.label}
                      </div>
                    </div>
                    <div className="text-white font-semibold text-sm pl-0.5">
                      {fact.value}
                    </div>
                  </motion.div>
                );
              })}
            </div>
            
            {/* Description with subtle background */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="rounded-xl p-3"
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <p className="text-white/80 text-xs leading-relaxed">
                {object.description}
              </p>
            </motion.div>
            
            {/* Action buttons */}
            <div className="flex gap-3 pt-2">
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                onClick={onAudioGuide}
                className="flex-1 flex items-center justify-center gap-2 rounded-2xl px-4 py-3.5 transition-all active:scale-95"
                style={{
                  background: 'rgba(34, 201, 122, 0.25)',
                  border: '1.5px solid rgba(34, 201, 122, 0.5)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <Play className="w-4 h-4" style={{ color: '#22c97a' }} />
                <span className="text-sm font-semibold" style={{ color: '#22c97a' }}>
                  Listen
                </span>
              </motion.button>
              
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.55 }}
                onClick={onTimeTravel}
                className="flex-1 flex items-center justify-center gap-2 rounded-2xl px-4 py-3.5 transition-all active:scale-95"
                style={{
                  background: 'rgba(147, 51, 234, 0.25)',
                  border: '1.5px solid rgba(147, 51, 234, 0.5)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <RotateCcw className="w-4 h-4" style={{ color: '#a78bfa' }} />
                <span className="text-sm font-semibold" style={{ color: '#a78bfa' }}>
                  Time Travel
                </span>
              </motion.button>
            </div>
          </div>
          
          {/* Bottom shine effect */}
          <div 
            className="absolute bottom-0 left-0 right-0 h-px"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
            }}
          />
        </div>
        
        {/* Floating animation effect */}
        <motion.div
          animate={{
            y: [0, -5, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute inset-0 pointer-events-none"
        />
      </motion.div>
    </>
  );
}