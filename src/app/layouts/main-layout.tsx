import { Outlet, useLocation, useNavigate } from 'react-router';
import { Camera, Map, Headphones, Clock } from 'lucide-react';
import { motion } from 'motion/react';

const tabs = [
  { id: 'camera', label: 'Camera', icon: Camera, path: '/app/camera' },
  { id: 'map', label: 'Map', icon: Map, path: '/app/map' },
  { id: 'audio', label: 'Audio', icon: Headphones, path: '/app/audio' },
  { id: 'timeline', label: 'Timeline', icon: Clock, path: '/app/timeline' },
];

export function MainLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const activeTab = tabs.find(tab => location.pathname.includes(tab.id))?.id || 'camera';

  const handleTabChange = (path: string) => {
    navigate(path);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* Content */}
      <Outlet />

      {/* Bottom Tab Bar */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50"
      >
        <div className="bg-black/60 backdrop-blur-md rounded-full px-2 py-2 flex items-center gap-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.path)}
                className="relative px-4 py-2 rounded-full transition-colors"
                style={{
                  backgroundColor: isActive ? 'rgba(34, 201, 122, 0.2)' : 'transparent',
                }}
              >
                <Icon
                  className="w-5 h-5"
                  style={{ color: isActive ? '#22c97a' : '#fff' }}
                />
                
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 rounded-full border-2"
                    style={{ borderColor: '#22c97a' }}
                    transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
