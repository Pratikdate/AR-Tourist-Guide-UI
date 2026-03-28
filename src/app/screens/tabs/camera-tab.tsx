import { useState } from 'react';
import { useNavigate } from 'react-router';
import { AnimatePresence } from 'motion/react';
import { Settings, Globe, ChevronDown } from 'lucide-react';
import { AnchorDot } from '../../components/anchor-dot';
import { ObjectRecognition } from '../../components/object-recognition';
import { ARInfoCard } from '../../components/ar-info-card';
import { TimeTravelMode } from '../../components/time-travel-mode';
import { AudioGuideMode } from '../../components/audio-guide-mode';

// Mock data for detected objects
const mockObjects = [
  {
    id: '1',
    name: 'Pillar Capital',
    era: '1640 CE',
    position: { x: 45, y: 35 },
    bounds: { x: 35, y: 25, width: 20, height: 25 },
    description: 'An ornate Corinthian capital featuring acanthus leaf motifs and floral patterns. This architectural element was part of the main entrance colonnade and represents the peak of baroque stone carving in the region.',
    facts: [
      { icon: 'calendar', label: 'Period', value: 'Baroque Era' },
      { icon: 'location', label: 'Origin', value: 'Great Hall' },
      { icon: 'creator', label: 'Artisan', value: 'Unknown Master' },
      { icon: 'dimensions', label: 'Height', value: '1.2m' },
    ],
  },
  {
    id: '2',
    name: 'Stone Relief',
    era: '1580 CE',
    position: { x: 70, y: 50 },
    bounds: { x: 62, y: 42, width: 16, height: 18 },
    description: 'A decorative stone relief panel depicting mythological scenes. The intricate carving shows exceptional detail and preservation, offering insights into the symbolic language of the period.',
    facts: [
      { icon: 'calendar', label: 'Period', value: 'Renaissance' },
      { icon: 'location', label: 'Origin', value: 'West Wing' },
      { icon: 'creator', label: 'Style', value: 'Italian School' },
      { icon: 'dimensions', label: 'Size', value: '80×60cm' },
    ],
  },
  {
    id: '3',
    name: 'Ornamental Arch',
    era: '1720 CE',
    position: { x: 25, y: 60 },
    bounds: { x: 15, y: 48, width: 20, height: 28 },
    description: 'A magnificent archway featuring geometric patterns and religious symbolism. The craftsmanship demonstrates the transition between baroque and rococo architectural styles.',
    facts: [
      { icon: 'calendar', label: 'Period', value: 'Late Baroque' },
      { icon: 'location', label: 'Origin', value: 'Chapel Entrance' },
      { icon: 'creator', label: 'Commissioned', value: 'Bishop Leone' },
      { icon: 'dimensions', label: 'Span', value: '3.5m' },
    ],
  },
];

type CameraMode = 'scan' | 'recognized' | 'info-card' | 'time-travel' | 'audio-guide';

export function CameraTab() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<CameraMode>('scan');
  const [selectedObject, setSelectedObject] = useState<typeof mockObjects[0] | null>(null);
  const [language, setLanguage] = useState('EN');

  const handleAnchorClick = (object: typeof mockObjects[0]) => {
    setSelectedObject(object);
    setMode('recognized');
    
    setTimeout(() => {
      setMode('info-card');
    }, 1500);
  };

  const handleCloseCard = () => {
    setMode('scan');
    setSelectedObject(null);
  };

  const handleTimeTravel = () => {
    setMode('time-travel');
  };

  const handleAudioGuide = () => {
    setMode('audio-guide');
  };

  return (
    <div className="absolute inset-0">
      {/* Camera feed background */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1767766790478-9fc54b95b788?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwdGVtcGxlJTIwYXJjaGl0ZWN0dXJlJTIwbW9udW1lbnR8ZW58MXx8fHwxNzczMzM1MDk5fDA&ixlib=rb-4.1.0&q=80&w=1080')`,
        }}
      />
      
      {/* Top HUD */}
      <div className="absolute top-0 left-0 right-0 h-8 bg-black/60 backdrop-blur-sm flex items-center justify-between px-4 z-50">
        <span className="text-white text-xs font-medium">Historic Cathedral Site</span>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setLanguage(language === 'EN' ? 'ES' : language === 'ES' ? 'FR' : 'EN')}
            className="flex items-center gap-1 text-white text-xs hover:opacity-80 transition-opacity"
          >
            <Globe className="w-3 h-3" />
            <span>{language}</span>
            <ChevronDown className="w-3 h-3" />
          </button>
          <button onClick={() => navigate('/profile')} className="text-white hover:opacity-80 transition-opacity">
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Anchor dots */}
      <AnimatePresence>
        {(mode === 'scan' || mode === 'recognized') && (
          <>
            {mockObjects.map((object) => (
              <AnchorDot
                key={object.id}
                x={object.position.x}
                y={object.position.y}
                onClick={() => handleAnchorClick(object)}
                isActive={selectedObject?.id === object.id}
              />
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Object recognition frame */}
      <AnimatePresence>
        {mode === 'recognized' && selectedObject && (
          <ObjectRecognition
            name={selectedObject.name}
            era={selectedObject.era}
            bounds={selectedObject.bounds}
          />
        )}
      </AnimatePresence>

      {/* AR Info Card */}
      <AnimatePresence>
        {mode === 'info-card' && selectedObject && (
          <ARInfoCard
            object={selectedObject}
            anchorPosition={selectedObject.position}
            onClose={handleCloseCard}
            onAudioGuide={handleAudioGuide}
            onTimeTravel={handleTimeTravel}
          />
        )}
      </AnimatePresence>

      {/* Time Travel Mode */}
      <AnimatePresence>
        {mode === 'time-travel' && selectedObject && (
          <TimeTravelMode
            objectName={selectedObject.name}
            onClose={() => setMode('info-card')}
          />
        )}
      </AnimatePresence>

      {/* Audio Guide Mode */}
      <AnimatePresence>
        {mode === 'audio-guide' && (
          <AudioGuideMode onClose={() => setMode('info-card')} />
        )}
      </AnimatePresence>

      {/* Helper text */}
      {mode === 'scan' && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none z-10">
          <div className="bg-black/40 backdrop-blur-sm rounded-2xl px-6 py-4">
            <p className="text-white/80 text-sm font-medium">
              Tap any glowing dot to explore
            </p>
            <p className="text-white/60 text-xs mt-1">
              Point your camera at historical objects
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
