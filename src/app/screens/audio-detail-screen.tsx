import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, Play, Download, Share2 } from 'lucide-react';

export function AudioDetailScreen() {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="w-full min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="p-6 flex items-center gap-3">
          <button 
            onClick={() => navigate(-1)}
            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Audio Guide</h1>
        </div>
      </div>

      <div className="p-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-2xl font-bold mb-2">Eastern Corridor Tour</h2>
          <p className="text-gray-600 text-sm mb-6">Narrated by Dr. Sarah Mitchell</p>
          
          <div className="flex gap-3">
            <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-teal-500 text-white font-medium">
              <Play className="w-5 h-5" />
              Play
            </button>
            <button className="w-12 h-12 rounded-xl border border-gray-200 flex items-center justify-center">
              <Download className="w-5 h-5 text-gray-600" />
            </button>
            <button className="w-12 h-12 rounded-xl border border-gray-200 flex items-center justify-center">
              <Share2 className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
