
import React from 'react';
import { StoryAnimation } from './StoryAnimation';
import { Button } from './Button';
import { LayoutGrid, Zap, Coffee, MapPin, ArrowRight, BarChart3 } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onFindNearby: () => void;
  onAnalytics: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted, onFindNearby, onAnalytics }) => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      
      {/* Navigation */}
      <nav className="w-full px-6 py-6 flex justify-between items-center max-w-7xl mx-auto z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
            <LayoutGrid className="text-white w-5 h-5" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-slate-900">FYND</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-semibold text-slate-500">
          <button onClick={onAnalytics} className="hover:text-black transition-colors">Trends</button>
          <a href="#" className="hover:text-black transition-colors">Locations</a>
          <a href="#" className="hover:text-black transition-colors">Pricing</a>
        </div>
        <Button variant="outline" size="sm" onClick={onGetStarted} className="rounded-full px-6">Log in</Button>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 pt-10 pb-20 lg:pt-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Content */}
          <div className="space-y-10 order-2 lg:order-1">
            <div className="space-y-6">
              <h2 className="text-sm font-bold tracking-widest text-indigo-600 uppercase animate-fade-in-up">
                Real-Time Library Occupancy Intelligence
              </h2>
              
              <h1 className="text-[5rem] sm:text-[7rem] lg:text-[9rem] font-black leading-[0.85] tracking-tighter text-black animate-fade-in-up delay-100">
                FYND
              </h1>
              
              <p className="text-xl lg:text-2xl text-slate-500 font-medium leading-relaxed max-w-lg animate-fade-in-up delay-200">
                Stop wandering. Start working. <br/>
                Check seat availability before you leave home.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-300">
              <Button onClick={onGetStarted} size="lg" className="rounded-full bg-black text-white hover:bg-slate-800 shadow-2xl shadow-slate-200 px-8 py-6 text-lg w-full sm:w-auto">
                Find Your Seat
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button onClick={onFindNearby} variant="secondary" size="lg" className="rounded-full px-8 py-6 text-lg bg-slate-100 hover:bg-slate-200 text-slate-900 w-full sm:w-auto flex items-center justify-center gap-2">
                <MapPin className="w-5 h-5" />
                Find Nearby Places
              </Button>
            </div>

            {/* Feature Pills (Now with Analytics button integrated nicely) */}
            <div className="pt-8 flex flex-wrap gap-4 animate-fade-in-up delay-300 items-center">
                <button 
                  onClick={onAnalytics}
                  className="flex items-center gap-2 px-5 py-2.5 bg-indigo-50 hover:bg-indigo-100 transition-colors rounded-full text-indigo-700 font-bold text-sm border border-indigo-100 group"
                >
                    <BarChart3 className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" />
                    <span>Explore Trends</span>
                </button>
                <div className="h-4 w-px bg-slate-200 mx-2 hidden sm:block"></div>
                <div className="flex items-center gap-2 text-slate-500 text-sm font-semibold">
                    <Zap className="w-4 h-4 text-amber-500 fill-current" />
                    <span>Live GPS</span>
                </div>
                <div className="flex items-center gap-2 text-slate-500 text-sm font-semibold">
                    <Coffee className="w-4 h-4 text-rose-500 fill-current" />
                    <span>Amenities</span>
                </div>
            </div>
          </div>

          {/* Right Content - The Animation */}
          <div className="relative animate-fade-in-up delay-200 order-1 lg:order-2 h-[400px] lg:h-[500px]">
            {/* Decorative Glow */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-cyan-200/40 via-purple-200/40 to-pink-200/40 rounded-[3rem] blur-2xl -z-10"></div>
            <StoryAnimation />
          </div>

        </div>
      </main>

    </div>
  );
};
