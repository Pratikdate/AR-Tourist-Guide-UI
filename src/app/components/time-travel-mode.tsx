import { motion } from 'motion/react';
import { X } from 'lucide-react';
import { useState } from 'react';

interface TimeTravelModeProps {
  objectName: string;
  onClose: () => void;
}

const eras = [
  { label: 'Present', year: '2026', value: 0 },
  { label: '1800s', year: '1850', value: 33 },
  { label: '1600s', year: '1640', value: 66 },
  { label: 'Ancient', year: '500', value: 100 },
];

export function TimeTravelMode({ objectName, onClose }: TimeTravelModeProps) {
  const [sliderValue, setSliderValue] = useState(66);
  
  // Find current era based on slider value
  const currentEra = eras.reduce((prev, curr) => {
    return Math.abs(curr.value - sliderValue) < Math.abs(prev.value - sliderValue) ? curr : prev;
  });
  
  // Calculate ghost overlay opacity based on slider (more visible as you go back in time)
  const ghostOpacity = sliderValue / 100;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-50"
    >
      {/* Purple overlay */}
      <div 
        className="absolute inset-0"
        style={{ backgroundColor: '#1a0f3c', opacity: 0.7 }}
      />
      
      {/* Ghost reconstruction overlay */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{ opacity: ghostOpacity }}
      >
        <div className="relative">
          {/* Glowing effect */}
          <motion.div
            className="absolute inset-0 blur-3xl"
            style={{ backgroundColor: '#22c97a', opacity: 0.3 }}
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          {/* Reconstruction silhouette */}
          <div className="relative w-64 h-64 border-4 border-white/30 rounded-lg flex items-center justify-center">
            <span className="text-white/50 text-sm text-center px-4">
              AR Reconstruction
              <br />
              <span className="text-xs">{currentEra.label}</span>
            </span>
          </div>
        </div>
      </motion.div>
      
      {/* Top label */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="absolute top-12 left-1/2 -translate-x-1/2"
      >
        <div className="bg-white/10 backdrop-blur-md rounded-full px-4 py-2">
          <span className="text-white text-sm font-medium">
            Viewing: {currentEra.year} CE restoration
          </span>
        </div>
      </motion.div>
      
      {/* Timeline slider */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="absolute bottom-24 left-1/2 -translate-x-1/2 w-[80%] max-w-md"
      >
        <div className="bg-black/60 backdrop-blur-md rounded-2xl px-6 py-4 space-y-4">
          {/* Era markers */}
          <div className="flex justify-between">
            {eras.map((era) => (
              <button
                key={era.value}
                onClick={() => setSliderValue(era.value)}
                className="flex flex-col items-center gap-1 transition-opacity hover:opacity-100"
                style={{ opacity: currentEra.value === era.value ? 1 : 0.5 }}
              >
                <span className="text-white text-xs font-medium">{era.label}</span>
                <span className="text-white/60 text-[10px]">{era.year}</span>
              </button>
            ))}
          </div>
          
          {/* Slider */}
          <div className="relative">
            <div className="h-1 bg-white/20 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ 
                  backgroundColor: '#22c97a',
                  width: `${sliderValue}%`,
                }}
              />
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={sliderValue}
              onChange={(e) => setSliderValue(Number(e.target.value))}
              className="absolute inset-0 w-full opacity-0 cursor-pointer"
            />
            <motion.div
              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white shadow-lg pointer-events-none"
              style={{ left: `${sliderValue}%`, x: '-50%' }}
            />
          </div>
        </div>
      </motion.div>
      
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-12 right-6 w-8 h-8 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center transition-colors"
      >
        <X className="w-4 h-4 text-white" />
      </button>
    </motion.div>
  );
}
