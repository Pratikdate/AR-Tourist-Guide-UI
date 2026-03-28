import { Globe, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';

interface CameraViewProps {
  siteName: string;
  language: string;
  onLanguageClick: () => void;
}

export function CameraView({ siteName, language, onLanguageClick }: CameraViewProps) {
  return (
    <div className="absolute inset-0 z-0">
      {/* Mock camera feed background */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1767766790478-9fc54b95b788?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwdGVtcGxlJTIwYXJjaGl0ZWN0dXJlJTIwbW9udW1lbnR8ZW58MXx8fHwxNzczMzM1MDk5fDA&ixlib=rb-4.1.0&q=80&w=1080')`,
        }}
      />
      
      {/* Top HUD Strip */}
      <div className="absolute top-0 left-0 right-0 h-8 bg-black/60 backdrop-blur-sm flex items-center justify-between px-4 z-50">
        <span className="text-white text-xs font-medium">{siteName}</span>
        <button 
          onClick={onLanguageClick}
          className="flex items-center gap-1 text-white text-xs hover:opacity-80 transition-opacity"
        >
          <Globe className="w-3 h-3" />
          <span>{language}</span>
          <ChevronDown className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
