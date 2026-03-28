import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, Play, Pause, SkipBack, SkipForward, ChevronUp, ChevronDown } from 'lucide-react';

const transcript = [
  "Welcome to the Eastern Corridor, one of the best-preserved sections of the complex.",
  "The garden was commissioned by Emperor Shah Jahan in 1632 as part of his grand vision.",
  "The eastern pillars you see now are original 17th century work.",
  "Notice the floral carvings at eye level — each one is unique.",
  "Ahead, you'll pass through the archway into the meditation courtyard.",
  "The fountain you hear was restored in 1998 using original water channels.",
];

const languages = [
  { code: 'EN', name: 'English' },
  { code: 'HI', name: 'Hindi' },
  { code: 'FR', name: 'French' },
  { code: 'JP', name: 'Japanese' },
];

export function AudioTab() {
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentSentence, setCurrentSentence] = useState(2);
  const [selectedLanguage, setSelectedLanguage] = useState('EN');
  const [speed, setSpeed] = useState(1.0);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [isTranscriptExpanded, setIsTranscriptExpanded] = useState(false);

  // Simulate waveform
  const waveformBars = Array.from({ length: 32 }, (_, i) => i);

  return (
    <div className="absolute inset-0" style={{ backgroundColor: '#0a1a14' }}>
      {/* Camera base with green tint */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1767766790478-9fc54b95b788?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwdGVtcGxlJTIwYXJjaGl0ZWN0dXJlJTIwbW9udW1lbnR8ZW58MXx8fHwxNzczMzM1MDk5fDA&ixlib=rb-4.1.0&q=80&w=1080')`,
        }}
      />

      {/* Top HUD */}
      <div className="absolute top-0 left-0 right-0 h-8 bg-black/60 backdrop-blur-sm flex items-center justify-between px-4 z-50">
        <span className="text-white text-xs font-medium">Audio Guide</span>
        <button onClick={() => navigate('/profile')} className="text-white hover:opacity-80 transition-opacity">
          <Settings className="w-4 h-4" />
        </button>
      </div>

      {/* Main content */}
      <div className="absolute inset-0 flex flex-col items-center pt-12 px-6 pb-24 overflow-y-auto">
        {/* Now playing */}
        <div 
          className="w-full max-w-md rounded-xl p-4 mb-4 border"
          style={{ 
            backgroundColor: '#0d2219',
            borderColor: '#1d9e75',
          }}
        >
          <p className="font-semibold text-sm mb-1" style={{ color: '#9fe1cb' }}>Now narrating</p>
          <p className="text-xs" style={{ color: '#5dcaa5' }}>Eastern Corridor — Stop 3 of 9</p>
        </div>

        {/* Waveform visualizer */}
        <div 
          className="w-full max-w-md rounded-xl p-4 mb-4 border flex items-center justify-between"
          style={{ 
            backgroundColor: '#0d2219',
            borderColor: 'rgba(29, 158, 117, 0.3)',
          }}
        >
          <div className="flex items-center gap-1 flex-1">
            {waveformBars.map((i) => (
              <motion.div
                key={i}
                className="w-1 rounded-full"
                style={{ backgroundColor: '#1d9e75' }}
                animate={isPlaying ? {
                  height: [
                    Math.random() * 20 + 8,
                    Math.random() * 20 + 8,
                    Math.random() * 20 + 8,
                  ],
                  opacity: [0.4, 0.9, 0.4],
                } : { height: 4, opacity: 0.3 }}
                transition={{
                  duration: 0.6,
                  repeat: isPlaying ? Infinity : 0,
                  delay: i * 0.02,
                }}
              />
            ))}
          </div>
          <span className="text-xs ml-3" style={{ color: '#5dcaa5' }}>1:24 / 4:10</span>
        </div>

        {/* Playback controls */}
        <div className="flex items-center gap-4 mb-6">
          <button 
            className="w-10 h-10 rounded-full flex items-center justify-center border transition-transform active:scale-95"
            style={{ 
              backgroundColor: '#0d2219',
              borderColor: '#1d9e75',
            }}
          >
            <SkipBack className="w-4 h-4" style={{ color: '#5dcaa5' }} />
          </button>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-14 h-14 rounded-full flex items-center justify-center transition-transform active:scale-95"
            style={{ backgroundColor: '#1d9e75' }}
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 text-white" fill="white" />
            ) : (
              <Play className="w-6 h-6 text-white ml-1" fill="white" />
            )}
          </button>
          
          <button 
            className="w-10 h-10 rounded-full flex items-center justify-center border transition-transform active:scale-95"
            style={{ 
              backgroundColor: '#0d2219',
              borderColor: '#1d9e75',
            }}
          >
            <SkipForward className="w-4 h-4" style={{ color: '#5dcaa5' }} />
          </button>
        </div>

        {/* Live transcript */}
        <div className="w-full max-w-md mb-4">
          <p className="text-xs mb-2" style={{ color: '#1d9e75' }}>Live transcript</p>
          
          <div 
            className={`rounded-xl p-4 border ${isTranscriptExpanded ? 'max-h-96' : 'max-h-64'} overflow-y-auto`}
            style={{ 
              backgroundColor: '#0d2219',
              borderColor: 'rgba(29, 158, 117, 0.3)',
            }}
          >
            <div className="space-y-3">
              {transcript.map((sentence, idx) => {
                const isCurrent = idx === currentSentence;
                return (
                  <div key={idx} className={`relative ${isCurrent ? 'pl-3' : ''}`}>
                    {isCurrent && (
                      <div 
                        className="absolute left-0 top-0 bottom-0 w-1 rounded-full"
                        style={{ backgroundColor: '#5dcaa5' }}
                      />
                    )}
                    <div 
                      className={`${isCurrent ? 'rounded p-2' : ''}`}
                      style={{ backgroundColor: isCurrent ? 'rgba(29, 158, 117, 0.2)' : 'transparent' }}
                    >
                      <p 
                        className="text-xs leading-relaxed"
                        style={{ 
                          color: isCurrent ? '#9fe1cb' : '#5dcaa5',
                          opacity: isCurrent ? 1 : idx < currentSentence ? 0.5 : 0.4,
                        }}
                      >
                        {sentence}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <button 
              onClick={() => setIsTranscriptExpanded(!isTranscriptExpanded)}
              className="w-full mt-4 text-xs text-center"
              style={{ color: '#1d9e75' }}
            >
              {isTranscriptExpanded ? (
                <span className="flex items-center justify-center gap-1">
                  <ChevronUp className="w-3 h-3" /> Collapse transcript
                </span>
              ) : (
                <span className="flex items-center justify-center gap-1">
                  <ChevronDown className="w-3 h-3" /> Swipe up for full transcript
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Language selector */}
        <div 
          className="w-full max-w-md rounded-xl p-4 mb-4 border"
          style={{ 
            backgroundColor: '#0d2219',
            borderColor: 'rgba(29, 158, 117, 0.3)',
          }}
        >
          <p className="text-xs mb-3" style={{ color: '#5dcaa5' }}>Language</p>
          <div className="flex items-center gap-2 flex-wrap">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setSelectedLanguage(lang.code)}
                className="px-4 py-2 rounded-full text-xs font-medium transition-all"
                style={{
                  backgroundColor: selectedLanguage === lang.code ? '#1d9e75' : '#0d2219',
                  color: selectedLanguage === lang.code ? '#9fe1cb' : '#5dcaa5',
                  border: `1px solid ${selectedLanguage === lang.code ? 'transparent' : '#1d9e75'}`,
                }}
              >
                {lang.code}
              </button>
            ))}
            <button
              className="px-3 py-2 rounded-full text-xs font-medium border"
              style={{
                backgroundColor: '#0d2219',
                borderColor: '#1d9e75',
                color: '#5dcaa5',
              }}
            >
              +
            </button>
          </div>
        </div>

        {/* Speed and auto-advance */}
        <div className="w-full max-w-md flex gap-3 mb-4">
          <div 
            className="flex-1 rounded-xl p-3 border"
            style={{ 
              backgroundColor: '#0d2219',
              borderColor: 'rgba(29, 158, 117, 0.3)',
            }}
          >
            <p className="text-[10px] mb-1" style={{ color: '#5dcaa5' }}>Speed</p>
            <button 
              onClick={() => setSpeed(speed === 1.0 ? 1.5 : speed === 1.5 ? 0.75 : 1.0)}
              className="font-semibold text-sm"
              style={{ color: '#9fe1cb' }}
            >
              {speed}x
            </button>
          </div>
          
          <div 
            className="flex-1 rounded-xl p-3 border"
            style={{ 
              backgroundColor: '#0d2219',
              borderColor: 'rgba(29, 158, 117, 0.3)',
            }}
          >
            <p className="text-[10px] mb-1" style={{ color: '#5dcaa5' }}>Auto-advance</p>
            <button 
              onClick={() => setAutoAdvance(!autoAdvance)}
              className="font-semibold text-sm"
              style={{ color: '#9fe1cb' }}
            >
              {autoAdvance ? 'On' : 'Off'}
            </button>
          </div>
        </div>

        {/* Walking prompt */}
        <div 
          className="w-full max-w-md rounded-xl p-3 text-center border"
          style={{ 
            backgroundColor: 'rgba(29, 158, 117, 0.15)',
            borderColor: 'rgba(29, 158, 117, 0.3)',
          }}
        >
          <p className="text-xs" style={{ color: '#5dcaa5' }}>Walk forward — next stop 40m</p>
        </div>
      </div>
    </div>
  );
}
