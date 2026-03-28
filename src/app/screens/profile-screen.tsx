import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  User, 
  Bell, 
  Globe, 
  HelpCircle, 
  Shield,
  ChevronRight,
  Award,
  MapPin,
  Clock
} from 'lucide-react';

export function ProfileScreen() {
  const navigate = useNavigate();
  const userName = 'Explorer';

  const stats = [
    { icon: MapPin, label: 'Sites Visited', value: '12' },
    { icon: Clock, label: 'Time Traveled', value: '847 yrs' },
    { icon: Award, label: 'Artifacts Found', value: '143' },
  ];

  const menuItems = [
    { icon: User, label: 'Edit Profile', action: () => {} },
    { icon: Bell, label: 'Notifications', action: () => {} },
    { icon: Globe, label: 'Language & Region', action: () => {} },
    { icon: HelpCircle, label: 'Help & Support', action: () => {} },
    { icon: Shield, label: 'Privacy & Security', action: () => {} },
  ];

  return (
    <div className="w-full min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="p-6 flex items-center gap-3">
          <button 
            onClick={() => navigate(-1)}
            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Profile</h1>
        </div>
      </div>

      {/* Profile info */}
      <div className="p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-teal-500 to-cyan-600 rounded-3xl p-8 text-white mb-6"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
              <User className="w-10 h-10" />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-1">{userName}</h2>
              <p className="text-white/80 text-sm">Time Explorer</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="text-center">
                  <Icon className="w-5 h-5 mx-auto mb-1 opacity-80" />
                  <p className="text-2xl font-bold mb-0.5">{stat.value}</p>
                  <p className="text-xs opacity-80">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Menu items */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm mb-6">
          {menuItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <button
                key={idx}
                onClick={item.action}
                className="w-full flex items-center justify-between p-4 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-gray-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-900">{item.label}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            );
          })}
        </div>

        {/* Version */}
        <p className="text-center text-xs text-gray-400 mt-6">
          TimeLens v1.0.0
        </p>
      </div>
    </div>
  );
}