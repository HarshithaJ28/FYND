import React, { useState } from 'react';
import { ArrowLeft, Zap, Layers, Users, Monitor, BookOpen, AlertTriangle, X, Check, Loader2, HelpCircle, Ban } from 'lucide-react';

interface LiveMapProps {
  onBack: () => void;
}

type SeatStatus = 'AVAILABLE' | 'OCCUPIED' | 'MAYBE';

interface Seat {
  id: number;
  x: number;
  y: number;
  status: SeatStatus;
}

type ReportStage = 'INITIAL' | 'CONFIRM' | 'CHECKING' | 'SUCCESS' | 'FAILURE';

export const LiveMap: React.FC<LiveMapProps> = ({ onBack }) => {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [selectedSeat, setSelectedSeat] = useState<Seat | null>(null);
  const [reportStage, setReportStage] = useState<ReportStage>('INITIAL');

  // Initialize seats state with generation logic
  const [seats, setSeats] = useState<Seat[]>(() => {
    const generatedSeats: Seat[] = [];
    let idCounter = 100;

    const addSeat = (x: number, y: number, probability = 0.5) => {
      const id = idCounter++;
      let status: SeatStatus = Math.random() > probability ? 'OCCUPIED' : Math.random() > 0.8 ? 'MAYBE' : 'AVAILABLE';
      
      // FORCE TEST CASE: The first seat (ID 100) is always OCCUPIED to test the "False Report" flow
      if (id === 100) status = 'OCCUPIED';

      generatedSeats.push({
        id,
        x,
        y,
        status
      });
    };

    // 1. COLLAB AREA (Top Left - Green Tables)
    // 3 Rows of long tables, seats on both sides
    [100, 180, 260].forEach(y => {
        for(let i=0; i<6; i++) {
            addSeat(95 + (i * 35), y - 15, 0.4); // Top side
            addSeat(95 + (i * 35), y + 15, 0.4); // Bottom side
        }
    });

    // 2. QUIET STACKS (Bottom Left - Blue Carrels)
    // 3 Rows of individual desks
    [400, 460, 520].forEach(y => {
        for(let i=0; i<5; i++) {
            addSeat(105 + (i * 45), y, 0.7);
        }
    });

    // 3. MEETING ROOM (Top Right - Purple Table)
    // Round table layout
    const cx = 650, cy = 120, r = 35;
    for(let i=0; i<6; i++) {
        const angle = (i * 60) * (Math.PI / 180);
        addSeat(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r, 0.2);
    }

    // 4. PRIVATE PODS (Middle Right - Yellow Rooms)
    // Room 1
    addSeat(560, 280, 0.5); addSeat(600, 280, 0.5);
    addSeat(560, 320, 0.5); addSeat(600, 320, 0.5);
    // Room 2
    addSeat(680, 280, 0.5); addSeat(720, 280, 0.5);
    addSeat(680, 320, 0.5); addSeat(720, 320, 0.5);

    // 5. COMPUTER LAB (Bottom Right - Grey Desks)
    [450, 510].forEach(y => {
        addSeat(560, y, 0.6); addSeat(630, y, 0.6); addSeat(680, y, 0.6); addSeat(730, y, 0.6);
    });

    return generatedSeats;
  });

  const availableCount = seats.filter(s => s.status === 'AVAILABLE').length;

  const handleSeatClick = (seat: Seat) => {
    setSelectedSeat(seat);
    setReportStage('INITIAL');
  };

  const closePopup = () => {
    setSelectedSeat(null);
    setReportStage('INITIAL');
  };

  const handleReportYes = () => {
    setReportStage('CHECKING');
    
    setTimeout(() => {
        // SPECIAL TEST CASE: If Seat ID is 154, show camera mismatch error
        if (selectedSeat && selectedSeat.id === 154) {
            setReportStage('FAILURE');
            setTimeout(() => {
                closePopup();
            }, 3000);
            return;
        }

        // NORMAL FLOW: Update the actual seat status to AVAILABLE (Green)
        if (selectedSeat) {
            setSeats(prevSeats => prevSeats.map(s => 
                s.id === selectedSeat.id ? { ...s, status: 'AVAILABLE' } : s
            ));
            // Also update the selected seat object so the success state is correct
            setSelectedSeat(prev => prev ? { ...prev, status: 'AVAILABLE' } : null);
        }

        setReportStage('SUCCESS');
        setTimeout(() => {
            closePopup();
        }, 1500);
    }, 2000);
  };

  return (
    <div className="h-screen bg-slate-50 flex flex-col relative overflow-hidden font-sans selection:bg-indigo-100">
      
      {/* --- HEADER --- */}
      <div className="absolute top-0 left-0 right-0 z-30 px-6 py-4 flex items-center justify-between pointer-events-none">
         <button onClick={onBack} className="pointer-events-auto w-10 h-10 rounded-full bg-white shadow-xl shadow-slate-200 flex items-center justify-center text-slate-700 hover:scale-110 transition-transform border border-white">
            <ArrowLeft className="w-5 h-5" />
         </button>
         
         {/* Simple Stats Pill */}
         <div className="pointer-events-auto bg-slate-900/90 backdrop-blur-md px-5 py-2.5 rounded-full shadow-2xl flex items-center gap-4 text-xs font-bold text-white border border-white/10">
            <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>{availableCount} Available</span>
            </div>
            <div className="w-px h-4 bg-white/20"></div>
            <div className="flex items-center gap-2 text-slate-300">
                <Users className="w-3 h-3" />
                <span>85% Full</span>
            </div>
         </div>
      </div>

      {/* --- MAP AREA --- */}
      <div className="flex-1 w-full h-full relative overflow-hidden bg-slate-100 flex items-center justify-center p-6 pb-24">
        
        {/* MAP CONTAINER - Responsive Sizing */}
        <div className="relative bg-white w-full max-w-6xl aspect-[4/3] max-h-[85vh] rounded-xl shadow-2xl shadow-slate-300 border-4 border-white overflow-hidden mx-auto transform transition-transform duration-500">
            
            {/* 1. ARCHITECTURAL SVG LAYER */}
            <svg className="absolute inset-0 w-full h-full bg-[#f8fafc]" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid meet">
                <defs>
                    <pattern id="tile" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="1"/>
                    </pattern>
                </defs>

                {/* --- ZONES --- */}
                
                {/* 1. COLLAB ZONE - Green boundary around 6 rows x 6 columns of dots */}
                <rect x="-60" y="70" width="310" height="220" fill="none" stroke="#86efac" strokeWidth="3" rx="8" />
                <text x="0" y="50" className="text-xs font-bold fill-emerald-600 uppercase tracking-widest">Collaboration Area</text>
                
                {/* Carpet between rows in collab area */}
                <rect x="-50" y="130" width="290" height="25" fill="#86efac" opacity="0.2" rx="4" />
                <rect x="-50" y="210" width="290" height="25" fill="#86efac" opacity="0.2" rx="4" />
                
                {/* 2. QUIET STACKS - Blue boundary around dots */}
                <rect x="-60" y="375" width="325" height="170" fill="none" stroke="#93c5fd" strokeWidth="3" rx="8" />
                <text x="40" y="350" className="text-xs font-bold fill-blue-600 uppercase tracking-widest">Quiet Stacks</text>
                {/* Carpet between rows in quiet stacks */}
                <rect x="-50" y="435" width="305" height="15" fill="#93c5fd" opacity="0.2" rx="4" />
                <rect x="-50" y="495" width="305" height="15" fill="#93c5fd" opacity="0.2" rx="4" />
                {/* 3. CENTRAL HUB (Middle Strip) */}
                {/* Stairs/Elevators */}
                <rect x="360" y="200" width="120" height="80" fill="#cbd5e1" rx="4" />
                <path d="M360,200 L480,280" stroke="#fff" strokeWidth="2" />
                <path d="M480,200 L360,280" stroke="#fff" strokeWidth="2" />
                <text x="420" y="245" textAnchor="middle" className="text-[10px] font-bold fill-slate-500">SERVICES</text>

                {/* 4. MEETING ROOM (Top Right) */}
                <rect x="640" y="65" width="230" height="120" fill="none" stroke="#d8b4fe" strokeWidth="3" rx="8" />
                <text x="660" y="50" className="text-xs font-bold fill-purple-600 uppercase tracking-widest">Conf. Room A</text>

                {/* 5. PRIVATE PODS (Middle Right) */}
                <rect x="600" y="235" width="290" height="120" fill="none" stroke="#fcd34d" strokeWidth="3" rx="8" />
                <text x="620" y="220" className="text-xs font-bold fill-amber-600 uppercase tracking-widest">Study Pods</text>
                {/* Carpet divider in private pods */}
                <rect x="608" y="285" width="274" height="15" fill="#fcd34d" opacity="0.2" rx="4" />

                {/* 6. COMPUTER LAB (Bottom Right) */}
                <rect x="600" y="415" width="290" height="130" fill="none" stroke="#d1d5db" strokeWidth="3" rx="8" />
                <text x="620" y="400" className="text-xs font-bold fill-gray-600 uppercase tracking-widest">Tech Lab</text>
                {/* Carpet between rows in computer lab */}
                <rect x="608" y="470" width="274" height="15" fill="#d1d5db" opacity="0.2" rx="4" />
            </svg>

            {/* 2. INTERACTIVE SEATS LAYER */}
            <div className="absolute inset-0 z-10">
                {seats.map((seat) => (
                    <div 
                        key={seat.id}
                        onClick={() => handleSeatClick(seat)}
                        className="absolute w-4 h-4 -ml-2 -mt-2 transition-all duration-300 cursor-pointer group hover:scale-150 hover:z-20"
                        style={{ 
                            left: `${(seat.x / 800) * 100}%`, 
                            top: `${(seat.y / 600) * 100}%` 
                        }}
                    >
                        {/* Seat Visual */}
                        <div className={`
                            w-full h-full rounded-full border shadow-sm flex items-center justify-center transition-colors
                            ${seat.status === 'AVAILABLE' ? 'bg-white border-emerald-500 shadow-emerald-200' : ''}
                            ${seat.status === 'OCCUPIED' ? 'bg-rose-500 border-rose-600 shadow-rose-200' : ''}
                            ${seat.status === 'MAYBE' ? 'bg-amber-400 border-amber-500 shadow-amber-200' : ''}
                        `}>
                            {seat.status === 'AVAILABLE' && <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>}
                        </div>
                    </div>
                ))}
            </div>

            {/* 3. REPORT POPUP OVERLAY */}
            {selectedSeat && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-900/30 backdrop-blur-sm p-4 animate-fade-in-up">
                    <div className="bg-white rounded-3xl shadow-2xl p-6 w-full max-w-sm border border-slate-100 relative overflow-hidden">
                        
                        {/* Close Button */}
                        {reportStage !== 'CHECKING' && (
                            <button onClick={closePopup} className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        )}

                        {/* --- STAGE 1: INITIAL --- */}
                        {reportStage === 'INITIAL' && (
                            <div className="text-center space-y-5 py-2">
                                <div className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center border-4 ${
                                    selectedSeat.status === 'OCCUPIED' ? 'bg-rose-50 border-rose-100 text-rose-500' : 
                                    selectedSeat.status === 'AVAILABLE' ? 'bg-emerald-50 border-emerald-100 text-emerald-500' : 'bg-amber-50 border-amber-100 text-amber-500'
                                }`}>
                                    <span className="text-xl font-black">{selectedSeat.id}</span>
                                </div>
                                
                                <div>
                                    <h3 className="text-2xl font-black text-slate-900 mb-1">Seat #{selectedSeat.id}</h3>
                                    <p className="text-slate-500 font-medium text-sm">
                                        Current Status: <span className={`font-bold ${
                                            selectedSeat.status === 'OCCUPIED' ? 'text-rose-500' : 
                                            selectedSeat.status === 'AVAILABLE' ? 'text-emerald-500' : 'text-amber-500'
                                        }`}>{selectedSeat.status}</span>
                                    </p>
                                </div>

                                <div className="pt-2">
                                    <button 
                                        onClick={() => setReportStage('CONFIRM')}
                                        className="w-full py-4 rounded-xl bg-slate-100 text-slate-700 font-bold hover:bg-rose-50 hover:text-rose-600 transition-colors flex items-center justify-center gap-2"
                                    >
                                        <AlertTriangle className="w-5 h-5" />
                                        Report Error
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* --- STAGE 2: CONFIRM --- */}
                        {reportStage === 'CONFIRM' && (
                             <div className="text-center space-y-6 py-4">
                                <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center bg-orange-50 text-orange-500 border-4 border-orange-100">
                                    <HelpCircle className="w-8 h-8" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900 leading-tight">Are you reporting a seat error?</h3>
                                    <p className="text-slate-500 text-sm mt-2">Is the status shown incorrectly?</p>
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <button 
                                        onClick={closePopup}
                                        className="py-3 rounded-xl bg-slate-100 text-slate-600 font-bold hover:bg-slate-200"
                                    >
                                        No
                                    </button>
                                    <button 
                                        onClick={handleReportYes}
                                        className="py-3 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800 shadow-lg shadow-slate-200"
                                    >
                                        Yes
                                    </button>
                                </div>
                             </div>
                        )}

                        {/* --- STAGE 3: CHECKING --- */}
                        {reportStage === 'CHECKING' && (
                            <div className="text-center space-y-6 py-8">
                                <div className="relative w-20 h-20 mx-auto">
                                    <Loader2 className="w-full h-full text-indigo-600 animate-spin" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <Zap className="w-6 h-6 text-indigo-600 fill-current" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">Checking with our system...</h3>
                                    <p className="text-slate-500 text-sm">Verifying sensor data</p>
                                </div>
                            </div>
                        )}

                        {/* --- STAGE 4: FAILURE (Wrong Update / Test Case) --- */}
                        {reportStage === 'FAILURE' && (
                            <div className="text-center space-y-6 py-8">
                                <div className="w-20 h-20 rounded-full mx-auto flex items-center justify-center bg-rose-100 text-rose-600 border-4 border-rose-50">
                                    <Ban className="w-10 h-10" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black text-slate-900">Not Matching</h3>
                                    <p className="text-slate-500 font-medium px-2 pt-2 text-sm leading-relaxed">
                                        This report does not match with the camera results. Please verify and try again.
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* --- STAGE 5: SUCCESS --- */}
                        {reportStage === 'SUCCESS' && (
                            <div className="text-center space-y-6 py-8">
                                <div className="w-20 h-20 rounded-full mx-auto flex items-center justify-center bg-emerald-100 text-emerald-600 border-4 border-emerald-50 animate-bounce">
                                    <Check className="w-10 h-10" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black text-slate-900">Updated!</h3>
                                    <p className="text-slate-500 font-medium">Thank you for your report.</p>
                                </div>
                            </div>
                        )}

                    </div>
                </div>
            )}

        </div>
      </div>

      {/* --- BOTTOM FLOATING CONTROLS --- */}
      <div className="absolute bottom-8 left-0 right-0 z-30 flex justify-center pointer-events-none">
          <div className="bg-white/90 backdrop-blur-xl border border-white shadow-2xl shadow-indigo-200 rounded-2xl p-2 pointer-events-auto flex items-center gap-2">
              
              {/* Zone Filters */}
              {[
                  { id: 'ALL', icon: Layers, label: 'All Zones' },
                  { id: 'QUIET', icon: BookOpen, label: 'Quiet' },
                  { id: 'COLLAB', icon: Users, label: 'Collab' },
                  { id: 'TECH', icon: Monitor, label: 'Tech Lab' },
              ].map(item => (
                 <button 
                    key={item.id}
                    onClick={() => setActiveFilter(item.id)}
                    className={`
                        px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center gap-2
                        ${activeFilter === item.id 
                            ? 'bg-slate-900 text-white shadow-lg scale-105' 
                            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}
                    `}
                 >
                    <item.icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{item.label}</span>
                 </button>
              ))}
          </div>
      </div>

    </div>
  );
};