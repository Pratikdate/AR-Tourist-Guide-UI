import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, X, MapPin } from 'lucide-react';

interface MapObject {
  id: string;
  name: string;
  x: number;
  y: number;
  distance: number;
  era: string;
  description: string;
  isInView?: boolean;
}

const mapObjects: MapObject[] = [
  { id: '1', name: 'Pillar capital', x: 30, y: 25, distance: 12, era: '1640 CE', description: 'Ornate Corinthian column', isInView: true },
  { id: '2', name: 'Main hall entrance', x: 70, y: 20, distance: 28, era: '1580 CE', description: 'Renaissance archway' },
  { id: '3', name: 'Central monument', x: 65, y: 55, distance: 45, era: '1720 CE', description: 'Baroque memorial stone' },
  { id: '4', name: 'Fountain basin', x: 25, y: 65, distance: 34, era: '1650 CE', description: 'Original water feature' },
  { id: '5', name: 'Garden pathway', x: 45, y: 50, distance: 18, era: '1800 CE', description: 'Victorian restoration' },
  { id: '6', name: 'Inscription tablet', x: 50, y: 35, distance: 61, era: '1560 CE', description: 'Foundation stone' },
];

const buildingZones = [
  { name: 'Entrance', x: 15, y: 12, width: 20, height: 12 },
  { name: 'Main hall', x: 60, y: 12, width: 22, height: 14 },
  { name: 'Monument', x: 55, y: 40, width: 25, height: 18 },
  { name: 'Garden', x: 15, y: 55, width: 18, height: 22 },
];

export function MapTab() {
  const navigate = useNavigate();
  const [selectedObject, setSelectedObject] = useState<MapObject | null>(null);
  const userPosition = { x: 20, y: 75 };

  // Generate suggested route path
  const routePath = `M ${userPosition.x} ${userPosition.y} L ${userPosition.x} ${mapObjects[4].y} L ${mapObjects[4].x} ${mapObjects[4].y} L ${mapObjects[4].x} ${mapObjects[0].y} L ${mapObjects[1].x} ${mapObjects[1].y}`;

  return (
    <div className="absolute inset-0" style={{ backgroundColor: '#0a1420' }}>
      {/* Top HUD */}
      <div className="absolute top-0 left-0 right-0 h-8 bg-black/60 backdrop-blur-sm flex items-center justify-between px-4 z-50">
        <span className="text-white text-xs font-medium">Site Map</span>
        <button onClick={() => navigate('/profile')} className="text-white hover:opacity-80 transition-opacity">
          <Settings className="w-4 h-4" />
        </button>
      </div>

      {/* Main content */}
      <div className="absolute inset-0 flex flex-col items-center pt-12 px-6 pb-24 overflow-y-auto">
        {/* Map container */}
        <div 
          className="w-full max-w-md aspect-[4/3] rounded-xl border mb-4 relative overflow-hidden"
          style={{ 
            backgroundColor: '#0c1c30',
            borderColor: 'rgba(24, 95, 165, 0.4)',
          }}
        >
          {/* Site boundary */}
          <svg className="absolute inset-4 w-[calc(100%-32px)] h-[calc(100%-32px)]" viewBox="0 0 100 100">
            {/* Site boundary */}
            <rect 
              x="8" 
              y="8" 
              width="84" 
              height="84" 
              rx="3" 
              fill="#0f2540" 
              stroke="#185fa5" 
              strokeWidth="0.5" 
              strokeDasharray="5 3"
            />

            {/* Building zones */}
            {buildingZones.map((zone, idx) => (
              <g key={idx}>
                <rect
                  x={zone.x}
                  y={zone.y}
                  width={zone.width}
                  height={zone.height}
                  rx="2"
                  fill="#185fa5"
                  opacity="0.3"
                />
                <text
                  x={zone.x + zone.width / 2}
                  y={zone.y + zone.height / 2 + 1.5}
                  textAnchor="middle"
                  fontSize="3"
                  fill="#85b7eb"
                >
                  {zone.name}
                </text>
              </g>
            ))}

            {/* Suggested route */}
            <motion.path
              d={routePath}
              fill="none"
              stroke="#378add"
              strokeWidth="1"
              strokeDasharray="4 2"
              opacity="0.7"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: 'easeInOut' }}
            />

            {/* AR anchor dots */}
            {mapObjects.map((obj) => (
              <g key={obj.id}>
                <motion.circle
                  cx={obj.x}
                  cy={obj.y}
                  r={obj.isInView ? 2.5 : 1.8}
                  fill="#378add"
                  stroke={obj.isInView ? '#85b7eb' : 'none'}
                  strokeWidth={obj.isInView ? 0.8 : 0}
                  className="cursor-pointer"
                  onClick={() => setSelectedObject(obj)}
                  whileHover={{ scale: 1.3 }}
                  animate={obj.isInView ? { 
                    scale: [1, 1.2, 1],
                  } : {}}
                  transition={{
                    duration: 2,
                    repeat: obj.isInView ? Infinity : 0,
                  }}
                />
              </g>
            ))}

            {/* User position */}
            <g>
              <motion.circle
                cx={userPosition.x}
                cy={userPosition.y}
                r="2.5"
                fill="#378add"
              />
              <motion.circle
                cx={userPosition.x}
                cy={userPosition.y}
                r="4"
                fill="none"
                stroke="#378add"
                strokeWidth="0.5"
                opacity="0.5"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <text
                x={userPosition.x + 3}
                y={userPosition.y + 5}
                fontSize="3"
                fill="#85b7eb"
              >
                You
              </text>
            </g>
          </svg>
        </div>

        {/* Map legend */}
        <div 
          className="w-full max-w-md rounded-xl p-4 mb-4 border"
          style={{ 
            backgroundColor: '#0c1c30',
            borderColor: 'rgba(24, 95, 165, 0.3)',
          }}
        >
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs" style={{ color: '#85b7eb' }}>
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#378add' }} />
              <span>AR object (tap to preview)</span>
            </div>
            <div className="flex items-center gap-2 text-xs" style={{ color: '#85b7eb' }}>
              <div className="w-2.5 h-2.5 rounded-full border-2" style={{ backgroundColor: '#378add', borderColor: '#85b7eb' }} />
              <span>Current object in view</span>
            </div>
            <div className="flex items-center gap-2 text-xs" style={{ color: '#85b7eb' }}>
              <svg width="20" height="2">
                <line x1="0" y1="1" x2="20" y2="1" stroke="#378add" strokeWidth="1.5" strokeDasharray="3 2" />
              </svg>
              <span>Suggested route</span>
            </div>
          </div>
        </div>

        {/* Nearby objects list */}
        <div className="w-full max-w-md">
          <p className="text-xs mb-2" style={{ color: '#185fa5' }}>Nearby objects</p>
          
          <div className="space-y-2">
            {mapObjects
              .sort((a, b) => a.distance - b.distance)
              .slice(0, 3)
              .map((obj) => (
                <button
                  key={obj.id}
                  onClick={() => setSelectedObject(obj)}
                  className="w-full rounded-xl p-3 border flex items-center justify-between transition-all hover:border-blue-400"
                  style={{ 
                    backgroundColor: '#0c1c30',
                    borderColor: selectedObject?.id === obj.id ? '#378add' : 'rgba(24, 95, 165, 0.3)',
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div 
                      className={`w-2 h-2 rounded-full ${obj.isInView ? 'ring-2 ring-blue-400' : ''}`}
                      style={{ backgroundColor: '#378add' }}
                    />
                    <span className="text-xs" style={{ color: '#85b7eb' }}>{obj.name}</span>
                  </div>
                  <span className="text-xs" style={{ color: '#378add' }}>{obj.distance}m</span>
                </button>
              ))}
            
            <div 
              className="w-full rounded-lg p-2 text-center"
              style={{ backgroundColor: 'rgba(24, 95, 165, 0.15)' }}
            >
              <span className="text-xs" style={{ color: '#378add' }}>
                {mapObjects.length - 3} more objects on this route
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Object preview card */}
      <AnimatePresence>
        {selectedObject && (
          <motion.div
            initial={{ y: 100, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 100, opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            className="absolute bottom-24 left-1/2 -translate-x-1/2 w-[85%] max-w-md z-50"
          >
            {/* Outer glow */}
            <div className="absolute inset-0 rounded-3xl blur-2xl opacity-30" style={{ backgroundColor: '#378add' }} />
            
            {/* Main card with glassmorphism */}
            <div 
              className="relative rounded-3xl overflow-hidden"
              style={{
                background: 'rgba(12, 28, 48, 0.85)',
                backdropFilter: 'blur(40px)',
                WebkitBackdropFilter: 'blur(40px)',
                border: '1.5px solid rgba(55, 138, 221, 0.4)',
                boxShadow: `
                  0 8px 32px 0 rgba(55, 138, 221, 0.3),
                  0 20px 60px 0 rgba(0, 0, 0, 0.5),
                  inset 0 1px 0 0 rgba(255, 255, 255, 0.15)
                `,
              }}
            >
              {/* Top accent */}
              <div 
                className="absolute top-0 left-0 right-0 h-1"
                style={{
                  background: 'linear-gradient(90deg, rgba(55, 138, 221, 0.8), rgba(55, 138, 221, 0.4), rgba(55, 138, 221, 0.8))',
                }}
              />
              
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 pr-3">
                    <h3 className="font-bold text-lg mb-1 drop-shadow-lg" style={{ color: '#85b7eb' }}>
                      {selectedObject.name}
                    </h3>
                    <div className="flex items-center gap-2 text-xs">
                      <div 
                        className="px-3 py-1 rounded-full font-semibold"
                        style={{
                          background: 'rgba(55, 138, 221, 0.25)',
                          color: '#378add',
                          border: '1px solid rgba(55, 138, 221, 0.4)',
                        }}
                      >
                        {selectedObject.era}
                      </div>
                      <div className="flex items-center gap-1" style={{ color: '#85b7eb' }}>
                        <MapPin className="w-3 h-3" />
                        <span>{selectedObject.distance}m away</span>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedObject(null)}
                    className="w-8 h-8 rounded-full flex items-center justify-center transition-all active:scale-90"
                    style={{
                      background: 'rgba(0, 0, 0, 0.3)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                    }}
                  >
                    <X className="w-4 h-4" style={{ color: '#85b7eb' }} />
                  </button>
                </div>
                
                <div 
                  className="rounded-xl p-3 mb-4"
                  style={{
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <p className="text-xs leading-relaxed" style={{ color: '#85b7eb', opacity: 0.9 }}>
                    {selectedObject.description}
                  </p>
                </div>
                
                <div className="flex gap-3">
                  <button 
                    onClick={() => navigate('/app/camera')}
                    className="flex-1 py-3 rounded-2xl font-semibold text-sm transition-all active:scale-95"
                    style={{ 
                      background: 'rgba(55, 138, 221, 0.3)',
                      border: '1.5px solid rgba(55, 138, 221, 0.6)',
                      color: '#85b7eb',
                      backdropFilter: 'blur(10px)',
                    }}
                  >
                    View in AR
                  </button>
                  <button 
                    className="px-5 py-3 rounded-2xl font-semibold text-sm transition-all active:scale-95"
                    style={{ 
                      background: 'rgba(255, 255, 255, 0.06)',
                      border: '1.5px solid rgba(255, 255, 255, 0.12)',
                      color: '#85b7eb',
                      backdropFilter: 'blur(10px)',
                    }}
                  >
                    Navigate
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}