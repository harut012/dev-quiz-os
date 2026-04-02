import React from 'react';

const StartScreen = ({ title, description, totalQuestions, onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 animate-float">
      <div className="glass-card p-8 md:p-12 max-w-2xl w-full text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter bg-gradient-to-br from-white to-white/40 bg-clip-text text-transparent">
            {title}
          </h1>
          <p className="text-lg md:text-xl text-white/60 leading-relaxed max-w-lg mx-auto">
            {description}
          </p>
        </div>

        <div className="pt-4">
          <button 
            onClick={onStart}
            className="btn-primary w-full md:w-auto mx-auto group"
          >
            <span>Initialize Quiz</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/5 text-sm font-medium text-white/40">
          <div>
            <div className="text-white text-lg mb-1">{totalQuestions}</div>
            Questions
          </div>
          <div>
            <div className="text-white text-lg mb-1">60s</div>
            Per Question
          </div>
          <div>
            <div className="text-white text-lg mb-1">+1 / -1</div>
            Scoring
          </div>
        </div>
      </div>
    </div>
  );
};

export default StartScreen;
