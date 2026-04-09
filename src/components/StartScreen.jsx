import React from 'react';

const StartScreen = ({ title, description, totalQuestions, onStart, onBack }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 animate-in fade-in zoom-in-95 duration-700">
      <div className="glass-card p-10 md:p-16 max-w-2xl w-full text-center space-y-10 bg-[#0A0A0A] border border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[100px] pointer-events-none rounded-full" />
        
        <div className="space-y-4">
          <div className="flex items-center justify-center gap-2 mb-4">
             <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
             <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Module Configuration Ready</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-white uppercase italic leading-tight">
            {title}
          </h1>
          <p className="text-sm md:text-base text-white/40 leading-relaxed max-w-md mx-auto font-medium">
            {description}
          </p>
        </div>

        <div className="flex flex-col items-center gap-4 pt-4">
          <button 
            onClick={onStart}
            className="w-full md:w-auto px-12 py-5 bg-white text-black rounded-2xl font-black text-sm uppercase tracking-[0.2em] transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-white/10 hover:shadow-white/20"
          >
            Start Quiz
          </button>
          
          <button 
            onClick={onBack}
            className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 hover:text-white transition-colors"
          >
            Cancel Assessment
          </button>
        </div>

        <div className="grid grid-cols-3 gap-8 pt-10 border-t border-white/5">
          <div className="space-y-1">
            <p className="text-white text-xl font-black italic">{totalQuestions}</p>
            <p className="text-[9px] font-bold text-white/20 uppercase tracking-widest leading-none">Questions</p>
          </div>
          <div className="space-y-1">
            <p className="text-white text-xl font-black italic">OPEN</p>
            <p className="text-[9px] font-bold text-white/20 uppercase tracking-widest leading-none">Time Limit</p>
          </div>
          <div className="space-y-1">
            <p className="text-white text-xl font-black italic">STD</p>
            <p className="text-[9px] font-bold text-white/20 uppercase tracking-widest leading-none">Scoring</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StartScreen;
