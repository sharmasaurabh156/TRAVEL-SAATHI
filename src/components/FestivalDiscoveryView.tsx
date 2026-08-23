import React, { useState, useEffect } from 'react';
import { Festival, Destination } from '../types';
import { api } from '../lib/api';
import { useSaved } from '../context/SavedContext';
import { 
  Flame, 
  Calendar, 
  MapPin, 
  Heart, 
  Users, 
  Sparkles, 
  ArrowRight, 
  Info,
  Camera,
  CheckCircle2
} from 'lucide-react';

interface FestivalDiscoveryViewProps {
  destinations: Destination[];
  onPlanTripToFestival: (festival: Festival) => void;
}

export const FestivalDiscoveryView: React.FC<FestivalDiscoveryViewProps> = ({
  destinations,
  onPlanTripToFestival
}) => {
  const [festivals, setFestivals] = useState<Festival[]>([]);
  const [selectedFestival, setSelectedFestival] = useState<Festival | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { isSaved, toggleSave } = useSaved();

  useEffect(() => {
    async function loadFestivals() {
      setIsLoading(true);
      try {
        const res = await api.getFestivals();
        setFestivals(res.festivals || []);
        if (res.festivals && res.festivals.length > 0) {
          setSelectedFestival(res.festivals[0]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }
    loadFestivals();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header */}
      <div className="mb-8 bg-gradient-to-r from-amber-950 via-orange-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="max-w-2xl relative z-10">
          <div className="inline-flex items-center space-x-1.5 bg-orange-500/20 text-orange-300 border border-orange-500/30 px-3.5 py-1 rounded-full text-xs font-bold mb-3">
            <Flame className="w-3.5 h-3.5 text-orange-400" />
            <span>Incredible India Cultural Calendar</span>
          </div>
          <h1 className="font-['Plus_Jakarta_Sans'] font-extrabold text-2xl sm:text-4xl tracking-tight leading-tight">
            Vibrant Indian Festivals & Celebrations
          </h1>
          <p className="text-sm sm:text-base text-orange-200/80 mt-2">
            Experience the colors, spirituality, folk music, and sacred rituals across Rajasthan, Varanasi, Bengal, Kerala, and Ladakh.
          </p>
        </div>
      </div>

      {/* Grid of Festivals */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {festivals.map((fest) => {
          const saved = isSaved('festival', fest.id);
          return (
            <div
              key={fest.id}
              onClick={() => setSelectedFestival(fest)}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between cursor-pointer group"
            >
              <div>
                {/* Image */}
                <div className="relative h-52 w-full bg-slate-100 overflow-hidden">
                  <img 
                    src={fest.heroImage} 
                    alt={fest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />

                  {/* Month Pill */}
                  <div className="absolute top-3.5 left-3.5 bg-white/90 backdrop-blur-md text-slate-800 text-xs font-bold px-3 py-1 rounded-full shadow-sm flex items-center">
                    <Calendar className="w-3.5 h-3.5 mr-1 text-orange-600" />
                    <span>{fest.typicalMonth}</span>
                  </div>

                  {/* Save Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSave('festival', fest.id, fest);
                    }}
                    className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-700 hover:text-red-500 shadow-sm"
                  >
                    <Heart className={`w-4 h-4 ${saved ? 'fill-red-500 text-red-500' : ''}`} />
                  </button>

                  {/* Crowd Level */}
                  <div className="absolute bottom-3 left-3.5 bg-black/60 backdrop-blur-md text-white font-medium text-[11px] px-2.5 py-0.5 rounded-full flex items-center">
                    <Users className="w-3 h-3 mr-1 text-orange-300" />
                    <span>Crowd: {fest.crowdLevel}</span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5">
                  <div className="flex justify-between items-start mb-1">
                    <div>
                      <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-xl text-slate-900 group-hover:text-orange-600 transition-colors">
                        {fest.name}
                      </h3>
                      <p className="text-xs text-slate-500 flex items-center mt-0.5">
                        <MapPin className="w-3.5 h-3.5 mr-1 text-orange-600 flex-shrink-0" />
                        {fest.city}, {fest.state}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                    {fest.significance}
                  </p>

                  {/* Key Rituals */}
                  <div className="mt-3">
                    <p className="text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Key Highlights:
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {fest.keyRituals.slice(0, 3).map((rit, idx) => (
                        <span key={idx} className="text-[10px] font-semibold bg-orange-50 text-orange-800 px-2 py-0.5 rounded-md">
                          {rit}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-5 pt-0">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onPlanTripToFestival(fest);
                  }}
                  className="w-full py-2.5 bg-slate-900 hover:bg-orange-600 text-white rounded-2xl text-xs font-bold transition-colors flex items-center justify-center space-x-1.5 shadow-sm"
                >
                  <span>Plan Trip to {fest.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
