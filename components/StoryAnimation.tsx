import React, { useEffect, useState } from 'react';

/**
 * StoryAnimation Component
 * Narrative:
 * 1. Scene 0: Person walking in crowded library (Panning background with occupied desks)
 * 2. Scene 1: Person frustrated (Clock ticks, 20 mins lost)
 * 3. Scene 2: Girl at Home ("Let's check FYND app")
 * 4. Scene 3: Girl Checking Phone (Sees Library is Full)
 * 5. Scene 4: Girl at Cafe (Success)
 */
export const StoryAnimation: React.FC = () => {
  const [scene, setScene] = useState<0 | 1 | 2 | 3 | 4>(0);
  
  useEffect(() => {
    const cycle = () => {
      setScene(0); // 0s: Start walking
      setTimeout(() => setScene(1), 5000);  // 5s: Frustration sets in
      setTimeout(() => setScene(2), 9000);  // 9s: Cut to Home (Let's check)
      setTimeout(() => setScene(3), 13000); // 13s: App Result (Library Full)
      setTimeout(() => setScene(4), 17000); // 17s: Cut to Cafe
    };
    cycle();
    const interval = setInterval(cycle, 22000); // Total loop time
    return () => clearInterval(interval);
  }, []);

  // Palette based on the reference image (Flat Vector Style)
  const c = {
    bgWall: "#e0f2fe",      // Very light blue wall
    lockers: "#60a5fa",     // Blue lockers/shelves
    lockerDark: "#2563eb",
    floor: "#f8fafc",       // Off-white floor
    skin: "#ffedd5",
    skinDark: "#d4a373", 
    hairBlack: "#1e1b4b",
    hairBrown: "#451a03",
    hairBlonde: "#fcd34d",
    shirtRed: "#ef4444",    // Main character (Library)
    pantsBlue: "#1e293b",
    shirtPink: "#f9a8d4",   // Sitter 1
    shirtGreen: "#86efac",  // Sitter 2
    shirtBlue: "#93c5fd",   // Sitter 3
    deskWood: "#e2e8f0",    // White/Grey modern desk
    deskSide: "#cbd5e1",
    chair: "#475569",
    bagBlue: "#1e3a8a",     // Dark Blue for backpack
    
    // New Character Colors (Reference)
    girlSkin: "#a16207",    // Darker tan
    girlDress: "#fef3c7",   // Cream/Beige
    girlHair: "#0f172a",    // Dark Black/Blue
    sofaTeal: "#2dd4bf",
    sofaDark: "#0d9488",
  };

  return (
    <div className="relative w-full h-[500px] bg-slate-50 rounded-[3rem] shadow-2xl shadow-indigo-100 overflow-hidden border-4 border-white group">
      
      {/* ==========================================
          SCENE 0 & 1: The Library Struggle
         ========================================== */}
      <div className={`absolute inset-0 transition-opacity duration-1000 ${scene <= 1 ? 'opacity-100' : 'opacity-0'}`}>
        
        {/* BACKGROUND LAYERS */}
        <div className="absolute inset-0 overflow-hidden bg-[#e0f2fe]">
            
            {/* Floor Horizon */}
            <div className="absolute bottom-0 w-full h-[35%] bg-[#f1f5f9] border-t-4 border-white"></div>

            {/* Moving Background (The Panning Library) */}
            <div className={`absolute inset-0 flex items-center ${scene === 0 ? 'animate-pan' : ''}`} style={{ width: '250%' }}>
               <svg width="3000" height="500" viewBox="0 0 3000 500" preserveAspectRatio="none">
                  
                  {/* Background: Lockers/Shelves Row */}
                  {[0, 300, 600, 900, 1200, 1500, 1800, 2100, 2400].map((x, i) => (
                      <g key={`bg-${i}`} transform={`translate(${x}, 80)`}>
                          {/* Main Locker Body */}
                          <rect x="20" y="0" width="140" height="240" fill={c.lockers} rx="4" />
                          {/* Locker Doors */}
                          <rect x="30" y="10" width="120" height="65" fill="#93c5fd" rx="2" />
                          <rect x="30" y="85" width="120" height="65" fill="#93c5fd" rx="2" />
                          <rect x="30" y="160" width="120" height="65" fill="#93c5fd" rx="2" />
                          {/* Shadow/Base */}
                          <rect x="25" y="240" width="130" height="10" fill={c.lockerDark} opacity="0.3" />
                      </g>
                  ))}

                  {/* Foreground: Study Carrels with People */}
                  {[150, 550, 950, 1350, 1750, 2150].map((x, i) => (
                    <g key={`desk-${i}`} transform={`translate(${x}, 320)`}>
                        {/* THE DESK (Study Carrel) */}
                        <path d="M0,-60 L10,-60 L10,120 L0,120 Z" fill={c.deskSide} />
                        <rect x="10" y="40" width="160" height="10" fill={c.deskWood} />
                        <rect x="10" y="50" width="160" height="70" fill="#f1f5f9" />
                        <path d="M170,-60 L180,-60 L180,120 L170,120 Z" fill={c.deskSide} />
                        <path d="M40,20 L110,20 L110,110 L40,110 Z" fill={c.chair} rx="8" />
                        <rect x="70" y="110" width="10" height="10" fill="#334155" /> 

                        {/* THE OCCUPANT */}
                        <g transform="translate(65, -10)">
                            <path d="M10,100 L10,130" stroke="#334155" strokeWidth="16" strokeLinecap="round" />
                            <path d="M-10,100 L-10,130" stroke="#334155" strokeWidth="16" strokeLinecap="round" />
                            <path d="M-25,10 Q-5,0 25,10 L30,80 L-30,80 Z" fill={i % 3 === 0 ? c.shirtPink : (i % 3 === 1 ? c.shirtGreen : c.shirtBlue)} rx="10" />
                            <g transform="translate(0, -15)">
                                <circle cx="0" cy="0" r="24" fill={i % 2 === 0 ? c.skin : c.skinDark} />
                                {i % 3 === 0 ? ( 
                                    <path d="M-24,-5 Q0,-35 24,-5 L24,5 Q0,-15 -24,5 Z" fill={c.hairBlack} /> 
                                ) : i % 3 === 1 ? (
                                    <path d="M-26,-5 Q0,-40 26,-5 Q28,20 20,25 L-20,25 Q-28,20 -26,-5 Z" fill={c.hairBrown} /> 
                                ) : (
                                    <path d="M-24,-10 Q0,-35 24,-10 Q28,5 24,15 L-24,15 Q-28,5 -24,-10 Z" fill={c.hairBlonde} /> 
                                )}
                            </g>
                            <path d="M-20,30 Q0,50 30,45" stroke={i % 2 === 0 ? c.skin : c.skinDark} strokeWidth="12" strokeLinecap="round" fill="none" />
                            <path d="M25,45 L45,45" stroke={i % 3 === 0 ? c.shirtPink : (i % 3 === 1 ? c.shirtGreen : c.shirtBlue)} strokeWidth="12" strokeLinecap="round" /> 
                        </g>
                         <path d="M100,20 L150,20 L145,-20 L105,-20 Z" fill="#94a3b8" /> 
                         <path d="M95,20 L155,20 L150,25 L100,25 Z" fill="#cbd5e1" /> 
                    </g>
                  ))}
               </svg>
            </div>
        </div>

        {/* The Walking Character (Foreground) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
           <svg width="100%" height="100%" viewBox="0 0 600 500">
              <g transform="translate(380, 320)"> 
                 
                 {/* LEGS */}
                 <g transform="translate(-10, 100)">
                    <g className={scene === 0 ? "animate-leg-l" : ""} style={{ transformOrigin: '0px 0px' }}>
                        <path d="M0,0 L0,80" stroke={c.pantsBlue} strokeWidth="28" strokeLinecap="round" />
                        <path d="M-15,80 L15,80" stroke="#0f172a" strokeWidth="10" strokeLinecap="round" />
                    </g>
                 </g>
                 <g transform="translate(10, 100)">
                    <g className={scene === 0 ? "animate-leg-r" : ""} style={{ transformOrigin: '0px 0px' }}>
                        <path d="M0,0 L0,80" stroke={c.pantsBlue} strokeWidth="28" strokeLinecap="round" />
                        <path d="M-15,80 L15,80" stroke="#0f172a" strokeWidth="10" strokeLinecap="round" />
                    </g>
                 </g>

                 {/* BODY GROUP */}
                 <g className={scene === 0 ? "animate-head-bob" : ""}>
                    
                    {/* Backpack Body (Fixed Layering: Left side of torso) */}
                    <path d="M-30,5 Q-45,30 -45,70 L-25,70 L-25,5 Z" fill={c.bagBlue} />
                    <path d="M-45,70 Q-45,80 -35,80 L-25,80" fill={c.bagBlue} />

                    {/* Walking Right Arm */}
                    {scene === 0 && (
                        <g transform="translate(28, 25)">
                            <g className="animate-leg-l" style={{ transformOrigin: '0px 0px' }}>
                                <path d="M0,0 L20,35" stroke="#fecaca" strokeWidth="14" strokeLinecap="round" />
                                <path d="M0,0 L10,18" stroke={c.shirtRed} strokeWidth="14" strokeLinecap="round" />
                            </g>
                        </g>
                    )}

                    {/* Torso */}
                    <path d="M-30,20 L30,20 L28,110 L-28,110 Z" fill={c.shirtRed} />
                    
                    {/* Backpack Straps (Visible on shoulders) */}
                    <path d="M-28,20 Q-28,50 -20,60" stroke={c.bagBlue} strokeWidth="6" fill="none" strokeLinecap="round" />
                    <path d="M28,20 Q28,50 20,60" stroke={c.bagBlue} strokeWidth="6" fill="none" strokeLinecap="round" />

                    {/* Walking Left Arm */}
                    {scene === 0 && (
                        <g transform="translate(-28, 25)">
                            <g className="animate-leg-r" style={{ transformOrigin: '0px 0px' }}>
                                <path d="M0,0 L-20,35" stroke="#fecaca" strokeWidth="14" strokeLinecap="round" />
                                <path d="M0,0 L-10,18" stroke={c.shirtRed} strokeWidth="14" strokeLinecap="round" />
                            </g>
                        </g>
                    )}

                    {/* Frustrated Arms */}
                    {scene === 1 && (
                       <g>
                           <path d="M-25,30 Q-50,20 -35,-20" stroke="#fecaca" strokeWidth="14" strokeLinecap="round" />
                           <path d="M-25,30 Q-35,25 -30,10" stroke={c.shirtRed} strokeWidth="14" strokeLinecap="round" /> 

                           <path d="M25,30 Q50,20 35,-20" stroke="#fecaca" strokeWidth="14" strokeLinecap="round" />
                           <path d="M25,30 Q35,25 30,10" stroke={c.shirtRed} strokeWidth="14" strokeLinecap="round" /> 
                       </g>
                    )}
                    
                    {/* Neck */}
                    <rect x="-8" y="0" width="16" height="25" fill={c.skin} />
                    
                    {/* Head */}
                    <g transform="translate(0, -20)">
                       <circle cx="0" cy="0" r="30" fill={c.skin} />
                       
                       {/* Cap */}
                       <path d="M-30,-15 Q0,-50 30,-15 Z" fill="#1e3a8a" />
                       <path d="M-32,-15 Q0,-5 32,-15" stroke="#1e3a8a" strokeWidth="6" fill="none" strokeLinecap="round" />

                       {scene === 0 ? (
                         <g>
                           <circle cx="10" cy="-2" r="3" fill="#000" />
                           <circle cx="-10" cy="-2" r="3" fill="#000" /> 
                           <path d="M10,10 Q15,15 18,10" fill="none" stroke="#000" strokeWidth="2" /> 
                         </g>
                       ) : (
                         <g>
                           <path d="M-15,-8 L-5,-2" stroke="#000" strokeWidth="2" />
                           <path d="M15,-8 L5,-2" stroke="#000" strokeWidth="2" />
                           <path d="M-8,15 Q0,5 8,15" fill="none" stroke="#000" strokeWidth="2" />
                           <path d="M35,-20 Q40,-10 35,0" stroke="#0ea5e9" strokeWidth="2" fill="#bae6fd" className="animate-pulse" />
                         </g>
                       )}
                    </g>
                 </g>
              </g>

              {/* Scene 1 Overlay: 20 MINS LOST */}
              <g className={`transition-all duration-500 ${scene === 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} transform="translate(380, 100)">
                 <circle cx="0" cy="0" r="30" fill="white" stroke="#e2e8f0" strokeWidth="3" className="drop-shadow-lg" />
                 <g className={scene === 1 ? "animate-spin-slow" : ""} style={{ transformOrigin: '0px 0px' }}>
                     <g> 
                        <path d="M0,-20 L0,0 L12,12" stroke="#ef4444" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                     </g>
                 </g>
                 <text x="0" y="55" textAnchor="middle" fontSize="22" fontWeight="800" fill="#ef4444" style={{ fontFamily: 'Inter, sans-serif' }}>20 MINS LOST</text>
              </g>
           </svg>
        </div>
      </div>


      {/* ==========================================
          SCENE 2, 3, 4: The Smart Way (Home, App, Cafe)
         ========================================== */}
      <div className={`absolute inset-0 bg-white transition-opacity duration-700 ${scene >= 2 ? 'opacity-100' : 'opacity-0'}`}>
         
         {/* Background Elements (Home vs Cafe) */}
         <div className={`absolute inset-0 transition-all duration-1000 ${scene === 4 ? 'bg-[#fff7ed]' : 'bg-[#ecfdf5]'}`}>
             <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 500" preserveAspectRatio="xMidYMid slice">
                
                {/* Home Background (Scene 2 & 3) */}
                <g className={`transition-opacity duration-1000 ${scene >= 2 && scene < 4 ? 'opacity-100' : 'opacity-0'}`}>
                   {/* Window */}
                   <rect x="50" y="50" width="140" height="180" fill="#bae6fd" stroke="#fff" strokeWidth="8" rx="4" />
                   <rect x="50" y="140" width="140" height="8" fill="#fff" />
                   <rect x="120" y="50" width="8" height="180" fill="#fff" />
                   
                   {/* Sofa (New) */}
                   <g transform="translate(200, 180)">
                      <rect x="0" y="0" width="160" height="80" rx="10" fill={c.sofaTeal} /> {/* Backrest */}
                      <rect x="-10" y="40" width="180" height="40" rx="8" fill={c.sofaDark} /> {/* Seat */}
                      <path d="M10,80 L10,100" stroke="#334155" strokeWidth="6" strokeLinecap="round"/>
                      <path d="M150,80 L150,100" stroke="#334155" strokeWidth="6" strokeLinecap="round"/>
                   </g>

                   {/* Plant (Moved) */}
                   <g transform="translate(400, 240)">
                      <path d="M0,0 Q10,-60 30,0" stroke="#22c55e" strokeWidth="4" fill="none"/>
                      <ellipse cx="20" cy="-35" rx="10" ry="20" fill="#4ade80" />
                      <ellipse cx="0" cy="-25" rx="8" ry="15" fill="#4ade80" transform="rotate(-30)" />
                      <path d="M-10,40 L10,40 L5,0 L-5,0 Z" fill="#78350f" />
                   </g>
                </g>

                {/* Cafe Background (Scene 4) */}
                <g className={`transition-opacity duration-1000 ${scene === 4 ? 'opacity-100' : 'opacity-0'}`}>
                    <rect x="50" y="50" width="150" height="200" stroke="#fed7aa" strokeWidth="4" fill="#fff" rx="4" />
                    <path d="M50,150 L200,150" stroke="#fed7aa" strokeWidth="4" />
                    <path d="M125,50 L125,250" stroke="#fed7aa" strokeWidth="4" />
                </g>
             </svg>

             {/* Warm Light Glow for Cafe */}
             <div className={`absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-orange-100/50 to-transparent transition-opacity duration-1000 ${scene === 4 ? 'opacity-100' : 'opacity-0'}`}></div>
         </div>

         {/* Foreground Elements - The Girl Layer */}
         <div className="absolute inset-0">
            <svg width="100%" height="100%" viewBox="0 0 600 500">
             
             {/* THE SMART USER (Reference Girl) */}
             {/* Moved x to 320 to stay in front of sofa and within bounds */}
             <g transform={`translate(${scene === 3 ? '320, 250' : '320, 280'}) scale(${scene === 3 ? 1 : 0.9})`} className="transition-all duration-1000">
                
                {/* Chair (Only in Scene 4 - Cafe) */}
                <g className={`transition-opacity duration-500 ${scene === 4 ? 'opacity-100' : 'opacity-0'}`}>
                    <path d="M-40,50 L40,50 L40,150 L-40,150 Z" fill="#78350f" rx="8" /> 
                    <rect x="-35" y="150" width="8" height="50" fill="#a16207" />
                    <rect x="27" y="150" width="8" height="50" fill="#a16207" />
                </g>

                {/* Hair (Long Back) */}
                <path d="M-30,-20 Q-50,60 -40,100 L40,100 Q50,60 30,-20 Z" fill={c.girlHair} />

                {/* Body/Dress (Cream/Beige) */}
                <path d="M-30,20 L30,20 L40,130 L-40,130 Z" fill={c.girlDress} />
                
                {/* Seated Legs (Scene 4) */}
                <g opacity={scene === 4 ? 1 : 0}>
                    <path d="M-15,130 L-15,170" stroke={c.girlSkin} strokeWidth="20" strokeLinecap="round" />
                    <path d="M15,130 L35,170" stroke={c.girlSkin} strokeWidth="20" strokeLinecap="round" />
                </g>
                {/* Standing Legs (Scene 2/3) */}
                <g opacity={scene === 4 ? 0 : 1}>
                    <path d="M-15,130 L-15,200" stroke={c.girlSkin} strokeWidth="18" strokeLinecap="round" />
                    <path d="M15,130 L15,200" stroke={c.girlSkin} strokeWidth="18" strokeLinecap="round" />
                </g>

                {/* Head */}
                <g transform="translate(0, -20)">
                   <circle cx="0" cy="0" r="32" fill={c.girlSkin} />
                   
                   {/* Hair (Bangs/Front) */}
                   <path d="M-32,-10 Q-10,-45 32,-10 Q35,10 32,30 L-32,30 Q-35,10 -32,-10 Z" fill={c.girlHair} />
                   
                   {/* Face */}
                   <g transform="translate(0, 8)">
                      <circle cx="-10" cy="0" r="3" fill="#1e293b" />
                      <circle cx="10" cy="0" r="3" fill="#1e293b" />
                      <path d="M-6,10 Q0,15 6,10" fill="none" stroke="#1e293b" strokeWidth="2" />
                   </g>
                </g>

                {/* Arms & Phone */}
                <g>
                   {/* Left Arm holding phone */}
                   <path d="M-25,30 Q-40,60 -10,55" stroke={c.girlSkin} strokeWidth="14" strokeLinecap="round" fill="none" />
                   <path d="M25,30 Q40,60 20,55" stroke={c.girlSkin} strokeWidth="14" strokeLinecap="round" fill="none" />
                   
                   {/* Phone */}
                   <g transform="translate(0, 45)">
                      <rect x="-14" y="-20" width="28" height="45" rx="4" fill="#1e293b" />
                      <rect x="-12" y="-18" width="24" height="41" fill="#bfdbfe" />
                   </g>
                </g>
             </g>

             {/* SCENE 2: SPEECH BUBBLE (Home Idea) */}
             <g className={`transition-all duration-500 ${scene === 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} transform="translate(320, 160)">
                 <path d="M0,0 Q-20,0 -20,-20 L-20,-60 Q-20,-80 0,-80 L140,-80 Q160,-80 160,-60 L160,-20 Q160,0 140,0 L40,0 L20,20 L20,0 Z" fill="white" stroke="#e2e8f0" strokeWidth="3" />
                 <text x="70" y="-45" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#334155" style={{fontFamily: 'Inter'}}>Let's check FYND...</text>
             </g>

             {/* SCENE 3: UI POPUP (Library Full) */}
             <g className={`transition-all duration-500 ${scene === 3 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} transform="translate(380, 150)">
                 <path d="M0,80 L-60,-20" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
                 <path d="M0,80 L140,-20" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />

                 {/* Library Status */}
                 <g transform="translate(-150, -60)">
                     <rect width="140" height="70" rx="12" fill="white" stroke="#fecaca" strokeWidth="3" filter="url(#dropShadow)" />
                     <rect x="0" y="0" width="8" height="70" rx="4" fill="#ef4444" /> 
                     <text x="20" y="25" fontSize="12" fontWeight="bold" fill="#64748b" style={{fontFamily: 'Inter'}}>CAMPUS LIBRARY</text>
                     <text x="20" y="50" fontSize="18" fontWeight="900" fill="#ef4444" style={{fontFamily: 'Inter'}}>FULL (0 Seats)</text>
                 </g>
                 
                 {/* Cafe Status */}
                 <g transform="translate(10, -60)">
                     <rect width="140" height="70" rx="12" fill="white" stroke="#bbf7d0" strokeWidth="3" filter="url(#dropShadow)" />
                     <rect x="0" y="0" width="8" height="70" rx="4" fill="#22c55e" /> 
                     <text x="20" y="25" fontSize="12" fontWeight="bold" fill="#64748b" style={{fontFamily: 'Inter'}}>STARBUCKS</text>
                     <text x="20" y="50" fontSize="18" fontWeight="900" fill="#22c55e" style={{fontFamily: 'Inter'}}>12 Seats Free</text>
                 </g>
                 
                 <filter id="dropShadow" x="-20%" y="-20%" width="140%" height="140%">
                     <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
                     <feOffset dx="0" dy="4" result="offsetblur"/>
                     <feComponentTransfer>
                       <feFuncA type="linear" slope="0.1"/>
                     </feComponentTransfer>
                     <feMerge> 
                       <feMergeNode/>
                       <feMergeNode in="SourceGraphic"/> 
                     </feMerge>
                 </filter>
             </g>

             {/* SCENE 4: CAFE TABLE */}
             <g className={`transition-all duration-700 ${scene === 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`} transform="translate(380, 350)">
                 <ellipse cx="0" cy="0" rx="120" ry="35" fill="#fcd34d" />
                 <path d="M-120,0 A120,35 0 0,0 120,0 L120,15 A120,35 0 0,1 -120,15 Z" fill="#d97706" />
                 
                 <g transform="translate(-50, -25)">
                    <path d="M0,0 L70,0 L60,-45 L10,-45 Z" fill="#334155" /> 
                    <rect x="13" y="-40" width="44" height="32" fill="#38bdf8" /> 
                    <path d="M-5,0 L75,0 L70,5 L0,5 Z" fill="#cbd5e1" /> 
                 </g>

                 <g transform="translate(50, -15)">
                    <circle cx="0" cy="0" r="14" fill="#fff" stroke="#e5e5e5" />
                    <circle cx="0" cy="0" r="11" fill="#78350f" />
                    <g className="animate-float">
                        <path d="M-3,-15 Q2,-25 -3,-30" stroke="#fff" strokeWidth="2" opacity="0.6" />
                        <path d="M3,-15 Q8,-25 3,-30" stroke="#fff" strokeWidth="2" opacity="0.6" />
                    </g>
                 </g>
             </g>

           </svg>
         </div>
      </div>

      {/* Narrative Progress Bar */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
         {[0,1,2,3,4].map(i => (
             <div 
               key={i} 
               className={`h-1.5 rounded-full transition-all duration-500 ${scene === i ? 'w-12 bg-indigo-600' : 'w-2 bg-slate-300'}`}
             />
         ))}
      </div>
      
    </div>
  );
};