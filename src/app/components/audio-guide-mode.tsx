import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Pause, ChevronUp, ArrowRight } from 'lucide-react';
import { useState } from 'react';

interface AudioGuideModeProps {
  onClose: () => void;
}

const transcript = [
  "Welcome to the ancient pillar capital, a masterpiece of 17th-century craftsmanship.",
  "Notice the intricate floral patterns carved into the stone, each petal carefully sculpted by hand.",
  "This architectural element supported the grand entrance hall for over 300 years.",
  "The restoration in 1850 preserved much of its original detail, visible in the weathered surfaces.",
];

export function AudioGuideMode({ onClose }: AudioGuideModeProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentSentence, setCurrentSentence] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  
  // Simulate waveform animation
  const waveformBars = Array.from({ length: 24 }, (_, i) => i);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-50 pointer-events-none"
    >
      {/* AR directional arrows on ground plane */}
      <div className="absolute inset-0 flex items-end justify-center pb-64 pointer-events-none">
        <div className="flex flex-col items-center gap-3">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: -20 }}
              animate={{ 
                opacity: [0.3, 0.8, 0.3],
                y: 0,
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            >
              <ArrowRight 
                className="w-8 h-8 rotate-90"
                style={{ color: '#22c97a' }}
              />
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Audio bar */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="absolute bottom-20 left-1/2 -translate-x-1/2 pointer-events-auto"
      >
        {/* Waveform visualizer */}
        <div className="bg-black/70 backdrop-blur-md rounded-full px-6 py-3 flex items-center gap-3 mb-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-6 h-6 rounded-full flex items-center justify-center"
            style={{ backgroundColor: '#22c97a' }}
          >
            {isPlaying ? (
              <Pause className="w-3 h-3 text-white" fill="white" />
            ) : (
              <Play className="w-3 h-3 text-white ml-0.5" fill="white" />
            )}
          </button>
          
          <div className="flex items-center gap-0.5 h-6">
            {waveformBars.map((i) => (
              <motion.div
                key={i}
                className="w-1 rounded-full"
                style={{ backgroundColor: '#22c97a' }}
                animate={isPlaying ? {
                  height: [
                    Math.random() * 12 + 8,
                    Math.random() * 12 + 8,
                    Math.random() * 12 + 8,
                  ],
                } : { height: 4 }}
                transition={{
                  duration: 0.5,
                  repeat: isPlaying ? Infinity : 0,
                  delay: i * 0.05,
                }}
              />
            ))}
          </div>
          
          <button
            onClick={onClose}
            className="w-6 h-6 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
          >
            <X className="w-3 h-3 text-white" />
          </button>
        </div>
        
        {/* Transcript card */}
        <AnimatePresence>
          {!isExpanded ? (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-black/70 backdrop-blur-md rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setIsExpanded(true)}
                className="w-full px-4 py-3 flex items-start gap-2 hover:bg-white/5 transition-colors"
              >
                <div className="flex-1 text-left">
                  <p className="text-white/60 text-xs leading-relaxed">
                    {transcript.map((sentence, idx) => (
                      <span
                        key={idx}
                        className={idx === currentSentence ? 'text-white font-medium' : ''}
                      >
                        {sentence}{' '}
                      </span>
                    ))}
                  </p>
                </div>
                <ChevronUp className="w-4 h-4 text-white/40 rotate-180 flex-shrink-0 mt-1" />
              </button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-black/70 backdrop-blur-md rounded-2xl overflow-hidden"
            >
              <div className="p-4 space-y-2 max-h-64 overflow-y-auto">
                {transcript.map((sentence, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0.5 }}
                    animate={{ opacity: idx === currentSentence ? 1 : 0.5 }}
                    className={`text-xs leading-relaxed transition-colors ${
                      idx === currentSentence ? 'text-white font-medium' : 'text-white/60'
                    }`}
                  >
                    {sentence}
                  </motion.p>
                ))}
              </div>
              <button
                onClick={() => setIsExpanded(false)}
                className="w-full px-4 py-2 flex items-center justify-center gap-1 border-t border-white/10 hover:bg-white/5 transition-colors"
              >
                <ChevronUp className="w-4 h-4 text-white/60" />
                <span className="text-white/60 text-xs">Collapse</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
