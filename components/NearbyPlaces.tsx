import React, { useState } from 'react';
import { ArrowLeft, MapPin, Coffee, Library, Trees, Search, LocateFixed, Sparkles, Heart, Navigation } from 'lucide-react';

interface NearbyPlacesProps {
  onBack: () => void;
}

type PlaceCategory = 'CAFE' | 'LIBRARY' | 'PUBLIC';

interface Place {
  id: number;
  name: string;
  category: PlaceCategory;
  distance: string;
  walkTime: string;
  address: string;
  image: string;
}

export const NearbyPlaces: React.FC<NearbyPlacesProps> = ({ onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState<PlaceCategory | 'ALL'>('ALL');
  const [location, setLocation] = useState("Campus Central");

  const places: Place[] = [
    {
      id: 1,
      name: "Blue Bottle Coffee",
      category: "CAFE",
      distance: "0.2 mi",
      walkTime: "4 min",
      address: "Blue Bottle Coffee",
      image: "bg-orange-100"
    },
    {
      id: 2,
      name: "City Public Library",
      category: "LIBRARY",
      distance: "0.5 mi",
      walkTime: "10 min",
      address: "City Public Library",
      image: "bg-indigo-100"
    },
    {
      id: 3,
      name: "Tech Park Atrium",
      category: "PUBLIC",
      distance: "0.8 mi",
      walkTime: "15 min",
      address: "Tech Park Atrium",
      image: "bg-emerald-100"
    },
    {
      id: 4,
      name: "Bean & Leaf",
      category: "CAFE",
      distance: "0.3 mi",
      walkTime: "6 min",
      address: "Bean and Leaf Cafe",
      image: "bg-amber-100"
    },
    {
      id: 5,
      name: "Graduate Study Hall",
      category: "LIBRARY",
      distance: "1.2 mi",
      walkTime: "22 min",
      address: "University Graduate Study Hall",
      image: "bg-blue-100"
    }
  ];

  const filteredPlaces = selectedCategory === 'ALL' 
    ? places 
    : places.filter(p => p.category === selectedCategory);

  const openMap = (address: string) => {
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans flex flex-col overflow-hidden">
      
      {/* Header */}
      <header className="px-6 py-5 flex items-center justify-between bg-white/80 backdrop-blur-md border-b border-slate-200 z-20">
         <div className="flex items-center gap-4">
             <button onClick={onBack} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-100 transition-colors border border-transparent hover:border-slate-200 group">
                 <ArrowLeft className="w-5 h-5 text-slate-500 group-hover:text-black transition-colors" />
             </button>
             <h1 className="text-xl font-black tracking-tighter hidden sm:block">FYND <span className="text-indigo-600 font-bold text-sm tracking-wide">NEARBY</span></h1>
         </div>
         
         {/* Location Picker */}
         <div className="flex items-center gap-3 bg-slate-100 rounded-full px-4 py-2 border border-slate-200 hover:border-slate-300 transition-colors cursor-pointer group">
             <MapPin className="w-4 h-4 text-indigo-600" />
             <span className="text-sm font-bold text-slate-700 group-hover:text-black">{location}</span>
             <span className="text-xs text-slate-400">Change</span>
         </div>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
          
          {/* LEFT: VISUALIZATION & FILTERS */}
          <div className="lg:w-1/3 bg-white border-r border-slate-200 p-8 flex flex-col relative overflow-hidden z-10 shadow-lg">
              
              <div className="space-y-6 relative z-10">
                  <h2 className="text-4xl font-black tracking-tight leading-tight">Where to <br/>next?</h2>
                  <p className="text-slate-500 font-medium">Discover quiet corners, caffeine fixes, and productive spaces around you.</p>
                  
                  {/* Category Pills */}
                  <div className="flex flex-wrap gap-2 pt-4">
                      <button 
                        onClick={() => setSelectedCategory('ALL')}
                        className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${selectedCategory === 'ALL' ? 'bg-black text-white shadow-lg scale-105' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                      >
                        All
                      </button>
                      <button 
                        onClick={() => setSelectedCategory('CAFE')}
                        className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all flex items-center gap-2 ${selectedCategory === 'CAFE' ? 'bg-orange-500 text-white shadow-lg shadow-orange-200 scale-105' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                      >
                        <Coffee className="w-4 h-4" /> Cafes
                      </button>
                      <button 
                        onClick={() => setSelectedCategory('LIBRARY')}
                        className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all flex items-center gap-2 ${selectedCategory === 'LIBRARY' ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-200 scale-105' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                      >
                        <Library className="w-4 h-4" /> Libraries
                      </button>
                      <button 
                        onClick={() => setSelectedCategory('PUBLIC')}
                        className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all flex items-center gap-2 ${selectedCategory === 'PUBLIC' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200 scale-105' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                      >
                        <Trees className="w-4 h-4" /> Public
                      </button>
                  </div>

                  {/* Search Bar */}
                  <div className="relative group pt-2">
                    <div className="absolute top-2 bottom-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Search className="w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                    </div>
                    <input 
                        type="text" 
                        placeholder="Current location or enter address..." 
                        className="block w-full pl-12 pr-12 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none transition-all font-bold shadow-sm"
                    />
                    <button className="absolute top-2 bottom-0 right-2 flex items-center">
                        <div className="p-2 rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors" title="Use Current Location">
                            <LocateFixed className="w-5 h-5" />
                        </div>
                    </button>
                  </div>

                  {/* AI Smart Scout Button */}
                  <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-black text-lg shadow-xl shadow-indigo-200 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group relative overflow-hidden">
                      <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                      <Sparkles className="w-5 h-5 fill-current animate-pulse" />
                      <span className="relative">AI Smart Scout</span>
                  </button>
              </div>

              {/* CUTE AI SCOUT VISUALIZATION */}
              <div className="mt-auto pt-4 relative flex items-center justify-center h-[300px]">
                  
                  {/* Soft Background Aura */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 bg-gradient-to-tr from-indigo-100 via-purple-100 to-orange-100 rounded-full blur-2xl opacity-60"></div>
                  
                  <svg width="280" height="280" viewBox="0 0 280 280" className="relative z-10">
                      
                      {/* Floating Particles */}
                      <g className="animate-pulse opacity-60">
                          <circle cx="30" cy="60" r="3" fill="#94a3b8" />
                          <circle cx="250" cy="40" r="4" fill="#60a5fa" />
                          <circle cx="240" cy="220" r="3" fill="#f472b6" />
                          <circle cx="40" cy="200" r="2" fill="#cbd5e1" />
                      </g>

                      {/* The Scout Bot */}
                      <g className="animate-float" style={{ transformOrigin: 'center' }}>
                         
                         {/* Antenna */}
                         <g transform="translate(140, 80)">
                            <line x1="0" y1="0" x2="0" y2="-25" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
                            <circle cx="0" cy="-25" r="6" fill="#ef4444" className="animate-pulse" />
                            {/* Signal Waves */}
                            <path d="M-10,-35 Q0,-45 10,-35" fill="none" stroke="#ef4444" strokeWidth="2" opacity="0.6" className="animate-ping-slow" />
                         </g>

                         {/* Bot Body */}
                         <rect x="90" y="80" width="100" height="90" rx="30" fill="white" stroke="#e2e8f0" strokeWidth="4" />
                         
                         {/* Face Screen */}
                         <rect x="105" y="95" width="70" height="50" rx="16" fill="#1e293b" />
                         
                         {/* Eyes */}
                         <g className="animate-pulse">
                            <circle cx="125" cy="120" r="6" fill="#38bdf8" />
                            <circle cx="155" cy="120" r="6" fill="#38bdf8" />
                         </g>
                         
                         {/* Smile */}
                         <path d="M135,130 Q140,135 145,130" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" fill="none" />

                         {/* Blush */}
                         <circle cx="115" cy="130" r="3" fill="#f472b6" opacity="0.5" />
                         <circle cx="165" cy="130" r="3" fill="#f472b6" opacity="0.5" />

                         {/* Arms with Magnifying Glass */}
                         <path d="M90,120 Q70,140 85,150" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" fill="none" />
                         <path d="M190,120 Q210,140 195,150" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" fill="none" />
                         
                         {/* Magnifying Glass Object */}
                         <g transform="translate(70, 140) rotate(-20)">
                            <circle cx="0" cy="0" r="15" stroke="#64748b" strokeWidth="3" fill="rgba(255,255,255,0.5)" />
                            <line x1="10" y1="10" x2="20" y2="20" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
                         </g>
                      </g>
                      
                      {/* Pop-up Recommendations */}
                      <g transform="translate(210, 80)" className="animate-bounce">
                           <path d="M0,0 Q15,-15 30,0 Q30,20 15,30 L0,35 L-5,20 Q-15,10 0,0" fill="#fff" stroke="#e2e8f0" strokeWidth="2" />
                           <Heart className="w-4 h-4 text-rose-500 absolute top-2 left-2" x="8" y="8" fill="#fda4af" />
                      </g>

                      <g transform="translate(50, 190)" className="animate-bounce delay-700">
                           <circle cx="15" cy="15" r="15" fill="#fff" stroke="#e2e8f0" strokeWidth="2" />
                           <MapPin className="w-5 h-5 text-indigo-500" x="5" y="5" fill="#a5b4fc" />
                      </g>

                  </svg>
              </div>
          </div>

          {/* RIGHT: PLACE LIST */}
          <div className="lg:w-2/3 bg-slate-50 p-6 lg:p-10 overflow-y-auto">
              <h3 className="text-xl font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <Navigation className="w-5 h-5" /> Recommended For You
              </h3>

              <div className="grid sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredPlaces.map(place => (
                      <div key={place.id} className="bg-white rounded-[2rem] p-6 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 border border-slate-100 flex flex-col">
                          
                          <div className="flex items-start justify-between mb-4">
                              <div className={`w-12 h-12 rounded-2xl ${place.image} flex items-center justify-center`}>
                                  {place.category === 'CAFE' && <Coffee className="w-6 h-6 text-orange-600" />}
                                  {place.category === 'LIBRARY' && <Library className="w-6 h-6 text-indigo-600" />}
                                  {place.category === 'PUBLIC' && <Trees className="w-6 h-6 text-emerald-600" />}
                              </div>
                              <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                                  place.category === 'CAFE' ? 'bg-orange-50 text-orange-600' :
                                  place.category === 'LIBRARY' ? 'bg-indigo-50 text-indigo-600' :
                                  'bg-emerald-50 text-emerald-600'
                              }`}>
                                  {place.category}
                              </span>
                          </div>

                          <h3 className="text-xl font-black text-slate-900 leading-tight mb-1 group-hover:text-indigo-600 transition-colors">
                              {place.name}
                          </h3>
                          <div className="flex items-center gap-2 text-slate-500 font-medium text-sm mb-6">
                              <span>{place.distance}</span>
                              <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                              <span>{place.walkTime} walk</span>
                          </div>

                          <button 
                            onClick={() => openMap(place.address)}
                            className="mt-auto w-full py-3 rounded-xl bg-slate-100 text-slate-900 font-bold hover:bg-slate-900 hover:text-white transition-all flex items-center justify-center gap-2 group/btn"
                          >
                              Navigate
                              <Navigation className="w-4 h-4 group-hover/btn:rotate-45 transition-transform" />
                          </button>
                      </div>
                  ))}
              </div>
          </div>
      </main>
    </div>
  );
};