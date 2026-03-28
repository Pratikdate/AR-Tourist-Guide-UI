import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Settings, X } from 'lucide-react';

const eras = [
  { label: 'Present', year: 2026, value: 0, color: '#534ab7' },
  { label: '1800s', year: 1850, value: 33, color: '#7f77dd' },
  { label: '1600s', year: 1640, value: 66, color: '#afa9ec' },
  { label: 'Ancient', year: 500, value: 100, color: '#cebbf6' },
];

const eraInfo: Record<number, { title: string; description: string }> = {
  66: {
    title: 'What changed in 1640',
    description: 'Original red sandstone arches stood 3m taller before the 1857 partial demolition. The Mughal-era decorative elements were intact.',
  },
  33: {
    title: 'Victorian restoration (1850)',
    description: 'British colonial authorities reduced height and added supporting buttresses. Many original carvings were removed.',
  },
  100: {
    title: 'Ancient foundation (500 CE)',
    description: 'Temple complex was twice its current size. The main sanctum occupied this entire courtyard before the medieval reconstruction.',
  },
  0: {
    title: 'Present day',
    description: 'Modern conservation efforts have stabilized the structure. Some elements have been reconstructed based on archaeological evidence.',
  },
};

export function TimelineTab() {
  const navigate = useNavigate();
  const [sliderValue, setSliderValue] = useState(66);
  const [selectedQuickEra, setSelectedQuickEra] = useState(66);

  // Find current era based on slider value
  const currentEra = eras.reduce((prev, curr) => {
    return Math.abs(curr.value - sliderValue) < Math.abs(prev.value - sliderValue) ? curr : prev;
  });

  const ghostOpacity = sliderValue / 100;
  const currentInfo = eraInfo[selectedQuickEra] || eraInfo[66];

  const handleQuickJump = (value: number) => {
    setSelectedQuickEra(value);
    setSliderValue(value);
  };

  return (
    <div className="absolute inset-0" style={{ backgroundColor: '#100c1e' }}>
      {/* Camera base with purple overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1767766790478-9fc54b95b788?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwdGVtcGxlJTIwYXJjaGl0ZWN0dXJlJTIwbW9udW1lbnR8ZW58MXx8fHwxNzczMzM1MDk5fDA&ixlib=rb-4.1.0&q=80&w=1080')`,
        }}
      />
      
      <div 
        className="absolute inset-0"
        style={{ backgroundColor: '#1a0f3c', opacity: 0.7 }}
      />

      {/* Top HUD */}
      <div className="absolute top-0 left-0 right-0 h-8 bg-black/60 backdrop-blur-sm flex items-center justify-between px-4 z-50">
        <span className="text-white text-xs font-medium">Timeline Mode</span>
        <button onClick={() => navigate('/profile')} className="text-white hover:opacity-80 transition-opacity">
          <Settings className="w-4 h-4" />
        </button>
      </div>

      {/* Main content */}
      <div className="absolute inset-0 flex flex-col items-center justify-start pt-12 px-6 pb-24">
        {/* Era label */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-6"
        >
          <div className="rounded-full px-5 py-2.5" style={{ backgroundColor: 'rgba(83, 74, 183, 0.3)' }}>
            <span style={{ color: '#cebbf6' }} className="text-sm font-medium">
              Viewing: {currentEra.label} · {currentEra.year} CE
            </span>
          </div>
        </motion.div>

        {/* Ghost reconstruction zone */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative w-full max-w-md h-64 rounded-2xl border-2 border-dashed mb-8"
          style={{ 
            borderColor: '#534ab7',
            backgroundColor: '#1e1535',
          }}
        >
          {/* Glowing overlay based on slider */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ opacity: ghostOpacity * 0.6 }}
          >
            <div className="relative">
              <motion.div
                className="absolute inset-0 blur-3xl"
                style={{ backgroundColor: '#534ab7', opacity: 0.4 }}
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              {/* Ghosted architecture */}
              <div className="relative flex flex-col items-center gap-2 p-8">
                <div className="w-32 h-3 rounded" style={{ backgroundColor: '#7f77dd', opacity: 0.3 }} />
                <div className="w-24 h-2 rounded" style={{ backgroundColor: '#534ab7', opacity: 0.25 }} />
                <div className="w-40 h-32 rounded-lg border-2 border-dashed mt-4" style={{ borderColor: '#afa9ec', opacity: 0.4 }}>
                  <div className="flex justify-around items-end h-full p-4">
                    {/* Arches */}
                    <svg width="30" height="40" viewBox="0 0 30 40">
                      <path d="M5 40 Q15 20 25 40" stroke="#afa9ec" strokeWidth="1.5" fill="none" opacity="0.5" />
                    </svg>
                    <svg width="30" height="40" viewBox="0 0 30 40">
                      <path d="M5 40 Q15 20 25 40" stroke="#afa9ec" strokeWidth="1.5" fill="none" opacity="0.5" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs" style={{ color: '#7f77dd' }}>AR reconstruction</span>
          </div>
        </motion.div>

        {/* Quick jump pills */}
        <div className="w-full max-w-md mb-6">
          <p className="text-xs mb-3" style={{ color: '#afa9ec' }}>Jump to era</p>
          <div className="flex gap-2">
            {eras.filter(e => e.value !== 100).map((era) => (
              <button
                key={era.value}
                onClick={() => handleQuickJump(era.value)}
                className="px-4 py-2 rounded-full text-xs font-medium transition-all"
                style={{
                  backgroundColor: selectedQuickEra === era.value ? '#534ab7' : '#26215c',
                  color: selectedQuickEra === era.value ? '#cebbf6' : '#7f77dd',
                  border: selectedQuickEra === era.value ? 'none' : '1px solid #534ab7',
                }}
              >
                {era.label}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline slider */}
        <div className="w-full max-w-md mb-6">
          <p className="text-xs mb-3" style={{ color: '#7f77dd' }}>Historical period</p>
          
          {/* Slider track */}
          <div className="relative mb-8">
            <div className="h-1 rounded-full" style={{ backgroundColor: '#26215c' }}>
              <motion.div
                className="h-full rounded-full"
                style={{ 
                  backgroundColor: '#534ab7',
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
              className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full pointer-events-none border-2"
              style={{ 
                left: `${sliderValue}%`,
                x: '-50%',
                backgroundColor: '#7f77dd',
                borderColor: '#cebbf6',
              }}
            />
          </div>

          {/* Era markers */}
          <div className="relative flex justify-between px-1">
            {eras.map((era) => (
              <div key={era.value} className="flex flex-col items-center">
                <div className="w-px h-2 mb-1" style={{ backgroundColor: currentEra.value === era.value ? '#7f77dd' : '#534ab7' }} />
                <span 
                  className="text-[10px]"
                  style={{ color: currentEra.value === era.value ? '#7f77dd' : '#534ab7' }}
                >
                  {era.value === 100 ? 'Ancient' : era.year}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Info card */}
        <div 
          className="w-full max-w-md rounded-2xl p-5 border"
          style={{ 
            backgroundColor: '#1a1430',
            borderColor: 'rgba(83, 74, 183, 0.4)',
          }}
        >
          <h3 className="font-semibold mb-3 text-sm" style={{ color: '#cebbf6' }}>
            {currentInfo.title}
          </h3>
          <p className="text-xs leading-relaxed mb-4" style={{ color: '#7f77dd' }}>
            {currentInfo.description}
          </p>
          <button 
            className="px-4 py-2 rounded-full text-xs font-medium"
            style={{ 
              backgroundColor: 'rgba(83, 74, 183, 0.4)',
              color: '#cebbf6',
            }}
          >
            Read full history
          </button>
        </div>
      </div>
    </div>
  );
}
