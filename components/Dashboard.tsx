import React, { useState } from 'react';
import { ArrowLeft, LayoutGrid, Users, Zap, Wifi, Volume2, VolumeX, Coffee, Monitor, Map } from 'lucide-react';

interface DashboardProps {
  onBack: () => void;
  onViewLiveMap: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onBack, onViewLiveMap }) => {
  const [selectedFloorId, setSelectedFloorId] = useState<number>(1);

  const floors = [
    {
      id: 3,
      name: "Floor 3",
      tagline: "Media & Tech Lab",
      description: "High-performance computers and editing suites. Best for digital work.",
      total: 20,
      occupied: 20,
      status: "FULL",
      color: "rose", // Red
      icon: <Monitor className="w-5 h-5" />,
      noiseLevel: "Moderate",
      wifiSpeed: "300 Mbps",
      features: ["Mac Studio", "3D Printers", "VR Booth"]
    },
    {
      id: 2,
      name: "Floor 2",
      tagline: "Collaboration Hub",
      description: "Open spaces for group projects. Whiteboards and large tables available.",
      total: 50,
      occupied: 42,
      status: "BUSY",
      color: "amber", // Orange
      icon: <Users className="w-5 h-5" />,
      noiseLevel: "High",
      wifiSpeed: "250 Mbps",
      features: ["Whiteboards", "Group Tables", "Vending"]
    },
    {
      id: 1,
      name: "Floor 1",
      tagline: "Deep Focus Zone",
      description: "Strictly quiet area for serious study. Individual carrels only.",
      total: 30,
      occupied: 10,
      status: "AVAILABLE",
      color: "emerald", // Green
      icon: <VolumeX className="w-5 h-5" />,
      noiseLevel: "Silent",
      wifiSpeed: "150 Mbps",
      features: ["Silence Enforced", "Power at Seat", "Ergo Chairs"]
    }
  ];

  const currentFloor = floors.find(f => f.id === selectedFloorId) || floors[2];
  const percent = Math.round((currentFloor.occupied / currentFloor.total) * 100);
  const remaining = currentFloor.total - currentFloor.occupied;

  // Colors map
  const getTheme = (color: string) => {
    switch (color) {
      case 'emerald': return { 
        main: 'text-emerald-500', 
        bg: 'bg-emerald-500', 
        light: 'bg-emerald-50', 
        gradient: 'from-emerald-500 to-teal-400',
        shadow: 'shadow-emerald-200'
      };
      case 'amber': return { 
        main: 'text-amber-500', 
        bg: 'bg-amber-500', 
        light: 'bg-amber-50', 
        gradient: 'from-amber-400 to-orange-500',
        shadow: 'shadow-amber-200'
      };
      case 'rose': return { 
        main: 'text-rose-500', 
        bg: 'bg-rose-500', 
        light: 'bg-rose-50', 
        gradient: 'from-rose-500 to-pink-600',
        shadow: 'shadow-rose-200'
      };
      default: return { main: '', bg: '', light: '', gradient: '', shadow: '' };
    }
  };

  const theme = getTheme(currentFloor.color);

  return (
    <div className="h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-indigo-100 overflow-hidden flex flex-col">
      
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between z-20 bg-white/80 backdrop-blur-md border-b border-slate-200 flex-shrink-0">
        <div className="flex items-center gap-4">
           <button onClick={onBack} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-100 transition-colors border border-transparent hover:border-slate-200 group">
               <ArrowLeft className="w-5 h-5 text-slate-500 group-hover:text-black transition-colors" />
           </button>
           <h1 className="text-lg font-black tracking-tighter">FYND <span className="text-slate-300 font-light">|</span> <span className="text-indigo-600 font-bold text-xs tracking-wide">LIVE MONITOR</span></h1>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 text-white rounded-full text-xs font-bold tracking-widest uppercase">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            Live
        </div>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row relative overflow-hidden">
        
        {/* LEFT PANEL: 3D BUILDING INTERACTION */}
        <div className="lg:w-5/12 relative flex items-center justify-center bg-slate-50 p-4 overflow-hidden flex-shrink-0">
            {/* Background Decor */}
            <div className="absolute inset-0 opacity-30">
                <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-200 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-cyan-200 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
            </div>

            <div className="relative z-10 w-full h-full max-w-sm aspect-[3/4] flex flex-col items-center justify-center">
                {/* 3D Stacked Floors SVG */}
                <svg viewBox="0 0 400 600" className="w-full h-full drop-shadow-2xl">
                    <defs>
                        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                           <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                           <feMerge>
                               <feMergeNode in="coloredBlur" />
                               <feMergeNode in="SourceGraphic" />
                           </feMerge>
                        </filter>
                    </defs>

                    {/* Floor 1 (Bottom) */}
                    <g 
                      className="cursor-pointer transition-all duration-500 ease-out"
                      style={{ transform: selectedFloorId === 1 ? 'translateY(-20px) scale(1.05)' : 'translateY(0)' }}
                      onClick={() => setSelectedFloorId(1)}
                    >
                        {/* Base Shadow */}
                        <path d="M200,520 L350,445 L200,370 L50,445 Z" fill="black" opacity="0.1" filter="url(#glow)" />
                        
                        {/* Block Side Left */}
                        <path d="M50,425 L50,445 L200,520 L200,500 Z" fill={selectedFloorId === 1 ? '#10b981' : '#cbd5e1'} className="transition-colors duration-300"/>
                        {/* Block Side Right */}
                        <path d="M350,425 L350,445 L200,520 L200,500 Z" fill={selectedFloorId === 1 ? '#059669' : '#94a3b8'} className="transition-colors duration-300"/>
                        {/* Top Face */}
                        <path d="M200,350 L350,425 L200,500 L50,425 Z" fill={selectedFloorId === 1 ? '#34d399' : '#e2e8f0'} className="transition-colors duration-300" stroke="white" strokeWidth="2"/>
                        
                        {/* Label */}
                        <text x="200" y="440" textAnchor="middle" fill={selectedFloorId === 1 ? 'white' : '#64748b'} fontSize="24" fontWeight="800" style={{ pointerEvents: 'none' }}>1</text>
                    </g>

                    {/* Floor 2 (Middle) */}
                    <g 
                      className="cursor-pointer transition-all duration-500 ease-out"
                      style={{ transform: selectedFloorId === 2 ? 'translateY(-40px) scale(1.05)' : 'translateY(0)' }}
                      onClick={() => setSelectedFloorId(2)}
                    >
                        {/* Block Side Left */}
                        <path d="M50,305 L50,325 L200,400 L200,380 Z" fill={selectedFloorId === 2 ? '#f59e0b' : '#cbd5e1'} className="transition-colors duration-300"/>
                        {/* Block Side Right */}
                        <path d="M350,305 L350,325 L200,400 L200,380 Z" fill={selectedFloorId === 2 ? '#d97706' : '#94a3b8'} className="transition-colors duration-300"/>
                        {/* Top Face */}
                        <path d="M200,230 L350,305 L200,380 L50,305 Z" fill={selectedFloorId === 2 ? '#fbbf24' : '#e2e8f0'} className="transition-colors duration-300" stroke="white" strokeWidth="2"/>
                        
                         {/* Label */}
                         <text x="200" y="320" textAnchor="middle" fill={selectedFloorId === 2 ? 'white' : '#64748b'} fontSize="24" fontWeight="800" style={{ pointerEvents: 'none' }}>2</text>
                    </g>

                    {/* Floor 3 (Top) */}
                    <g 
                      className="cursor-pointer transition-all duration-500 ease-out"
                      style={{ transform: selectedFloorId === 3 ? 'translateY(-60px) scale(1.05)' : 'translateY(0)' }}
                      onClick={() => setSelectedFloorId(3)}
                    >
                        {/* Block Side Left */}
                        <path d="M50,185 L50,205 L200,280 L200,260 Z" fill={selectedFloorId === 3 ? '#f43f5e' : '#cbd5e1'} className="transition-colors duration-300"/>
                        {/* Block Side Right */}
                        <path d="M350,185 L350,205 L200,280 L200,260 Z" fill={selectedFloorId === 3 ? '#e11d48' : '#94a3b8'} className="transition-colors duration-300"/>
                        {/* Top Face */}
                        <path d="M200,110 L350,185 L200,260 L50,185 Z" fill={selectedFloorId === 3 ? '#fb7185' : '#e2e8f0'} className="transition-colors duration-300" stroke="white" strokeWidth="2"/>
                        
                         {/* Label */}
                         <text x="200" y="200" textAnchor="middle" fill={selectedFloorId === 3 ? 'white' : '#64748b'} fontSize="24" fontWeight="800" style={{ pointerEvents: 'none' }}>3</text>
                    </g>
                </svg>
                
                <p className="absolute bottom-4 text-slate-400 font-medium text-xs animate-pulse">
                    Select a floor
                </p>
            </div>
        </div>

        {/* RIGHT PANEL: DETAIL VIEW */}
        <div className="lg:w-7/12 bg-white relative z-10 flex flex-col p-4 lg:p-5 shadow-2xl overflow-hidden">
             
             {/* Dynamic Content Container - No Scrolling */}
             <div className="max-w-2xl mx-auto w-full space-y-2 overflow-hidden flex-1 animate-fade-in-up" key={selectedFloorId}>
                
                {/* Header Info */}
                <div className="space-y-1">
                    <div className="flex items-center gap-3">
                        <span className={`p-2 rounded-lg ${theme.light} ${theme.main}`}>
                            {currentFloor.icon}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider border ${theme.main} border-current opacity-80`}>
                            {currentFloor.status}
                        </span>
                    </div>
                    <div>
                        <div className="flex flex-wrap items-center gap-2 mb-0.5">
                            <h2 className="text-2xl lg:text-3xl font-black text-slate-900 tracking-tight">
                                {currentFloor.name}
                            </h2>
                            <button 
                                className="px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-bold uppercase tracking-wider hover:bg-slate-800 transition-all flex items-center gap-2 shadow-lg" 
                                onClick={onViewLiveMap}
                            >
                                <Map className="w-3 h-3" />
                                Map
                            </button>
                        </div>
                        <h3 className={`text-sm font-bold ${theme.main}`}>{currentFloor.tagline}</h3>
                    </div>
                    <p className="text-slate-500 text-xs leading-relaxed font-medium">
                        {currentFloor.description}
                    </p>
                </div>

                {/* VISUAL SEAT MAP */}
                <div className="bg-slate-50 rounded-2xl p-3 border border-slate-100 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-2 opacity-30">
                        <LayoutGrid className="w-12 h-12 text-slate-200" />
                    </div>

                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                        <Zap className="w-3 h-3 text-indigo-500 fill-current" /> Occupancy
                    </h4>

                    {/* The Grid */}
                    <div className="grid grid-cols-10 gap-1.5 w-full">
                        {Array.from({ length: currentFloor.total }).map((_, i) => {
                            const isOccupied = i < currentFloor.occupied;
                            return (
                                <div 
                                    key={i}
                                    className={`
                                        aspect-square rounded-full transition-all duration-500 
                                        ${isOccupied 
                                            ? `${theme.bg} shadow-md ${theme.shadow} scale-100` 
                                            : 'bg-slate-200 scale-75'
                                        }
                                    `}
                                    style={{ transitionDelay: `${i * 10}ms` }}
                                    title={isOccupied ? "Occupied" : "Free"}
                                />
                            );
                        })}
                    </div>

                    {/* Legend */}
                    <div className="flex items-center gap-4 mt-2 text-xs font-bold text-slate-500">
                        <div className="flex items-center gap-2">
                            <span className={`w-2.5 h-2.5 rounded-full ${theme.bg}`}></span> Occupied
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-slate-200"></span> Available
                        </div>
                    </div>
                </div>

                {/* Big Stats Row */}
                <div className="grid grid-cols-2 gap-2">
                    <div className={`p-3 rounded-2xl bg-gradient-to-br ${theme.gradient} text-white shadow-lg ${theme.shadow} relative overflow-hidden`}>
                        <div className="relative z-10">
                            <div className="text-xs font-medium opacity-80 mb-0.5">Seats Left</div>
                            <div className="text-3xl font-black tracking-tighter">{remaining}</div>
                        </div>
                        <Users className="absolute -bottom-2 -right-2 w-12 h-12 opacity-20 rotate-12" />
                    </div>

                    <div className="p-3 rounded-2xl bg-white border border-slate-100 shadow-lg text-slate-900 flex flex-col justify-center gap-2">
                         <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                                <Wifi className="w-3 h-3" /> WiFi
                            </div>
                            <div className="font-bold text-xs text-indigo-600">{currentFloor.wifiSpeed}</div>
                         </div>
                         <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                                <Volume2 className="w-3 h-3" /> Noise
                            </div>
                            <div className={`font-bold text-xs ${currentFloor.noiseLevel === 'Silent' ? 'text-emerald-500' : currentFloor.noiseLevel === 'High' ? 'text-amber-500' : 'text-indigo-500'}`}>
                                {currentFloor.noiseLevel}
                            </div>
                         </div>
                    </div>
                </div>

             </div>
        </div>

      </main>
    </div>
  );
};