
import React, { useState } from 'react';
import { ArrowLeft, Clock, TrendingUp, Users, AlertCircle, BarChart2, Info } from 'lucide-react';

interface AnalyticsProps {
  onBack: () => void;
}

const timeSlots = [
  { label: '9 AM', value: 9, avg: '24%' },
  { label: '12 PM', value: 12, avg: '88%' },
  { label: '3 PM', value: 15, avg: '97%' }, // Peak
  { label: '6 PM', value: 18, avg: '75%' },
  { label: '9 PM', value: 21, avg: '45%' },
];

const dailyPattern = [
  { hour: '9 AM', pct: 24 },
  { hour: '11 AM', pct: 65 },
  { hour: '1 PM', pct: 88 },
  { hour: '3 PM', pct: 95 },
  { hour: '5 PM', pct: 75 },
  { hour: '7 PM', pct: 60 },
  { hour: '9 PM', pct: 45 },
];

export const Analytics: React.FC<AnalyticsProps> = ({ onBack }) => {
  const [selectedTime, setSelectedTime] = useState(15); // Default 3 PM

  // Dynamic data based on time
  const getHeatmapData = (time: number) => {
    // Simple mock logic to shift hotspots based on time
    if (time === 9) return { quiet: 30, group: 15, computer: 20, window: 40 };
    if (time === 12) return { quiet: 80, group: 95, computer: 85, window: 90 };
    if (time === 15) return { quiet: 95, group: 92, computer: 88, window: 90 }; // Peak
    if (time === 18) return { quiet: 85, group: 60, computer: 70, window: 50 };
    return { quiet: 50, group: 30, computer: 40, window: 20 };
  };

  const data = getHeatmapData(selectedTime);

  const getColor = (pct: number) => {
    if (pct >= 90) return 'bg-rose-500 text-white shadow-rose-200';
    if (pct >= 70) return 'bg-orange-500 text-white shadow-orange-200';
    if (pct >= 50) return 'bg-amber-400 text-slate-900 shadow-amber-200';
    return 'bg-emerald-400 text-slate-900 shadow-emerald-200';
  };

  const getLabel = (pct: number) => {
      if (pct >= 90) return 'Hot Spot';
      if (pct >= 70) return 'Very Busy';
      if (pct >= 50) return 'Moderate';
      return 'Available';
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-indigo-100">
      
      {/* Header */}
      <header className="px-6 py-6 bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
           <button onClick={onBack} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-100 transition-colors border border-transparent hover:border-slate-200 group">
               <ArrowLeft className="w-5 h-5 text-slate-500 group-hover:text-black transition-colors" />
           </button>
           <div>
               <h1 className="text-xl font-black tracking-tighter text-slate-900">Occupancy Heat Map</h1>
               <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Visualizing library usage patterns</p>
           </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8 space-y-8">
        
        {/* Time Selector */}
        <div className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200 border border-slate-100">
            <div className="flex items-center gap-3 mb-4 text-slate-500 text-sm font-bold">
                <Clock className="w-4 h-4 text-indigo-500" />
                Select Time of Day
            </div>
            <div className="flex gap-2 sm:gap-4 overflow-x-auto pb-2 sm:pb-0">
                {timeSlots.map(slot => (
                    <button
                        key={slot.value}
                        onClick={() => setSelectedTime(slot.value)}
                        className={`
                            flex-1 min-w-[100px] py-4 px-2 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all duration-300
                            ${selectedTime === slot.value 
                                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 scale-105' 
                                : 'bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-600'}
                        `}
                    >
                        <span className="text-lg font-black">{slot.label}</span>
                        <span className={`text-xs font-semibold ${selectedTime === slot.value ? 'text-indigo-200' : 'text-slate-300'}`}>{slot.avg} avg</span>
                    </button>
                ))}
            </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
            
            {/* LEFT: HEAT MAP VISUALIZATION */}
            <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-8 shadow-2xl shadow-slate-200 border border-slate-100 relative overflow-hidden">
                <div className="flex justify-between items-start mb-8">
                    <div>
                        <h2 className="text-2xl font-black text-slate-900">Floor 3 - {timeSlots.find(t => t.value === selectedTime)?.label}</h2>
                        <p className="text-slate-500 font-medium">Average Occupancy: <span className="text-indigo-600 font-bold">{timeSlots.find(t => t.value === selectedTime)?.avg}</span></p>
                    </div>
                    <div className="px-3 py-1 bg-slate-100 rounded text-[10px] font-bold text-slate-400 tracking-widest border border-slate-200">ENTRANCE</div>
                </div>

                {/* The Heat Grid */}
                <div className="grid grid-cols-2 gap-4 sm:gap-6">
                    
                    {/* Zone 1: Quiet Study */}
                    <div className={`aspect-[4/3] rounded-3xl flex flex-col items-center justify-center p-4 transition-all duration-500 shadow-lg ${getColor(data.quiet)}`}>
                        <span className="text-sm font-bold opacity-80 uppercase tracking-wide mb-1">Quiet Study</span>
                        <span className="text-5xl font-black tracking-tighter">{data.quiet}%</span>
                        <span className="mt-2 px-3 py-1 bg-black/10 rounded-full text-[10px] font-bold uppercase tracking-widest">{getLabel(data.quiet)}</span>
                    </div>

                    {/* Zone 2: Group Tables */}
                    <div className={`aspect-[4/3] rounded-3xl flex flex-col items-center justify-center p-4 transition-all duration-500 shadow-lg ${getColor(data.group)}`}>
                        <span className="text-sm font-bold opacity-80 uppercase tracking-wide mb-1">Group Tables</span>
                        <span className="text-5xl font-black tracking-tighter">{data.group}%</span>
                        <span className="mt-2 px-3 py-1 bg-black/10 rounded-full text-[10px] font-bold uppercase tracking-widest">{getLabel(data.group)}</span>
                    </div>

                    {/* Zone 3: Computer Area */}
                    <div className={`aspect-[4/3] rounded-3xl flex flex-col items-center justify-center p-4 transition-all duration-500 shadow-lg ${getColor(data.computer)}`}>
                        <span className="text-sm font-bold opacity-80 uppercase tracking-wide mb-1">Computer Area</span>
                        <span className="text-5xl font-black tracking-tighter">{data.computer}%</span>
                        <span className="mt-2 px-3 py-1 bg-black/10 rounded-full text-[10px] font-bold uppercase tracking-widest">{getLabel(data.computer)}</span>
                    </div>

                    {/* Zone 4: Window Seats */}
                    <div className={`aspect-[4/3] rounded-3xl flex flex-col items-center justify-center p-4 transition-all duration-500 shadow-lg ${getColor(data.window)}`}>
                        <span className="text-sm font-bold opacity-80 uppercase tracking-wide mb-1">Window Seats</span>
                        <span className="text-5xl font-black tracking-tighter">{data.window}%</span>
                        <span className="mt-2 px-3 py-1 bg-black/10 rounded-full text-[10px] font-bold uppercase tracking-widest">{getLabel(data.window)}</span>
                    </div>

                </div>

                {/* Legend */}
                <div className="mt-8 pt-6 border-t border-slate-100">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Occupancy Scale</h3>
                    <div className="space-y-3">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-4 rounded bg-rose-500 shadow-sm"></div>
                            <span className="text-xs font-bold text-slate-600">90-100% - Hot Spot (Always Full)</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-4 rounded bg-orange-500 shadow-sm"></div>
                            <span className="text-xs font-bold text-slate-600">70-90% - Very Busy</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-4 rounded bg-amber-400 shadow-sm"></div>
                            <span className="text-xs font-bold text-slate-600">50-70% - Moderate</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-4 rounded bg-emerald-400 shadow-sm"></div>
                            <span className="text-xs font-bold text-slate-600">0-50% - Light Usage</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* RIGHT: STATS & INSIGHTS */}
            <div className="space-y-6">
                
                {/* Peak Hours Card */}
                <div className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200 border border-slate-100">
                    <div className="flex items-center gap-2 mb-4 text-rose-500">
                        <TrendingUp className="w-5 h-5" />
                        <h3 className="font-black text-sm uppercase tracking-wide">Peak Hours</h3>
                    </div>
                    <div className="p-4 bg-rose-50 rounded-2xl border border-rose-100 mb-3">
                        <div className="text-xs font-bold text-rose-400 uppercase mb-1">Floor 3 reaches peak capacity</div>
                        <div className="text-3xl font-black text-rose-600">95%</div>
                        <div className="text-xs font-medium text-rose-500 mt-1">Tues/Thurs 2-4 PM</div>
                    </div>
                    <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                        <div className="text-xs font-bold text-emerald-400 uppercase mb-1">Floor 1 remains available</div>
                        <div className="text-3xl font-black text-emerald-600">&lt;60%</div>
                        <div className="text-xs font-medium text-emerald-500 mt-1">Same time period</div>
                    </div>
                </div>

                {/* Impact Card */}
                <div className="bg-indigo-600 rounded-3xl p-6 shadow-xl shadow-indigo-200 text-white relative overflow-hidden">
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-3">
                            <Users className="w-5 h-5" />
                            <h3 className="font-black text-sm uppercase tracking-wide">FYND Impact</h3>
                        </div>
                        <p className="text-sm font-medium leading-relaxed opacity-90">
                            FYND helps balance load across floors by showing real-time availability, directing students to underutilized areas and reducing crowding in popular zones.
                        </p>
                    </div>
                    <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                </div>

                {/* Daily Pattern Chart */}
                <div className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200 border border-slate-100">
                    <div className="flex items-center gap-2 mb-6 text-slate-400">
                        <BarChart2 className="w-5 h-5" />
                        <h3 className="font-black text-sm uppercase tracking-wide">Daily Pattern</h3>
                    </div>
                    <div className="space-y-4">
                        {dailyPattern.map((item, i) => (
                            <div key={i} className="flex items-center gap-3">
                                <span className="w-10 text-[10px] font-bold text-slate-400 text-right">{item.hour}</span>
                                <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                                    <div 
                                        className={`h-full rounded-full transition-all duration-1000 ${
                                            item.pct > 80 ? 'bg-rose-500' :
                                            item.pct > 60 ? 'bg-orange-400' :
                                            'bg-emerald-400'
                                        }`}
                                        style={{ width: `${item.pct}%` }}
                                    ></div>
                                </div>
                                <span className="w-8 text-[10px] font-bold text-slate-500">{item.pct}%</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

        </div>
      </main>
    </div>
  );
};
