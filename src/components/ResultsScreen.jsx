import React from 'react';

const ResultsScreen = ({ quizData, results, onRestart }) => {
  const score = results.filter(r => r.isCorrect).length;
  const percentage = Math.round((score / quizData.questions.length) * 100);
  
  const getPerformanceLevel = (p) => {
    if (p >= 90) return { label: 'Distinction', color: 'text-indigo-400', border: 'border-indigo-500/30', bg: 'bg-indigo-500/10' };
    if (p >= 70) return { label: 'Proficient', color: 'text-emerald-400', border: 'border-emerald-500/30', bg: 'bg-emerald-500/10' };
    return { label: 'Developing', color: 'text-amber-400', border: 'border-amber-500/30', bg: 'bg-amber-500/10' };
  };

  const level = getPerformanceLevel(percentage);

  return (
    <div className="w-full max-w-5xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700 pb-20 mt-4">
      
      {/* --- Evaluation Header --- */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/5 pb-10">
        <div>
           <div className="flex items-center gap-3 mb-2">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 italic">Assessment Summary // Final Results</span>
           </div>
           <h1 className="text-4xl font-black tracking-tight text-white uppercase italic leading-none">{quizData.title}</h1>
           <p className="text-white/30 text-[10px] font-black mt-2 uppercase tracking-widest font-mono">Module Ref: {quizData.id.toString().slice(-8)}</p>
        </div>
        <div className={`px-8 py-4 rounded-3xl border ${level.border} ${level.bg} backdrop-blur-xl shrink-0 text-center`}>
           <p className="text-[9px] font-black uppercase tracking-widest mb-1 opacity-50 text-white">Performance</p>
           <p className={`text-xl font-black ${level.color} uppercase italic tracking-tighter`}>{level.label}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* --- Evaluation Metrics --- */}
        <div className="lg:col-span-4 space-y-6">
           <div className="glass-card p-10 bg-[#0A0A0A] ring-1 ring-white/10 flex flex-col items-center text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-[60px] rounded-full pointer-events-none" />
              <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] mb-10">Score Overview</p>
              
              <div className="relative mb-10">
                 <svg className="w-48 h-48 -rotate-90">
                    <circle cx="96" cy="96" r="88" className="stroke-white/5 fill-none" strokeWidth="4" />
                    <circle cx="96" cy="96" r="88" className={`stroke-indigo-500 fill-none transition-all duration-1000 ease-out`} strokeWidth="4" strokeDasharray="552.92" strokeDashoffset={552.92 - (552.92 * percentage) / 100} strokeLinecap="round" />
                 </svg>
                 <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-5xl font-black text-white italic leading-none">{percentage}<span className="text-base font-medium opacity-20 not-italic ml-1">%</span></span>
                    <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest mt-2">{score} / {quizData.questions.length} Correct</span>
                 </div>
              </div>

              <div className="w-full grid grid-cols-2 gap-4">
                 <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                    <p className="text-[9px] font-black text-white/20 uppercase tracking-widest mb-1">Status</p>
                    <p className={`text-lg font-black ${percentage >= 70 ? 'text-emerald-400' : 'text-amber-400'}`}>
                      {percentage >= 70 ? 'PASSED' : 'RETAKE'}
                    </p>
                 </div>
                 <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                    <p className="text-[9px] font-black text-white/20 uppercase tracking-widest mb-1">Accuracy</p>
                    <p className="text-lg font-black text-indigo-400">{percentage}%</p>
                 </div>
              </div>
           </div>

           <div className="glass-card p-6 bg-indigo-600/5 border border-indigo-500/20">
              <h4 className="text-[10px] font-black text-indigo-300 uppercase tracking-widest mb-3 italic flex items-center gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                 Faculty Feedback
              </h4>
              <p className="text-[11px] text-indigo-300/40 leading-relaxed font-medium italic">
                {percentage >= 70 
                  ? "Outstanding achievement. Your mastery of this module has been verified."
                  : "Review of core concepts is recommended. Please retake the assessment for a higher standing."}
              </p>
           </div>
        </div>

        {/* --- Academic Log --- */}
        <div className="lg:col-span-8 space-y-8">
           <div className="glass-card p-10 bg-[#0A0A0A] ring-1 ring-white/10">
              <h3 className="text-lg font-black text-white uppercase italic tracking-tight mb-8 border-b border-white/5 pb-4">Correct Answers Log</h3>
              <div className="space-y-4">
                 {quizData.questions.map((q, i) => (
                    <div key={i} className="flex items-start justify-between p-6 rounded-3xl bg-white/[0.02] border border-white/5 transition-all group hover:bg-white/[0.04]">
                       <div className="flex gap-4">
                          <div className={`w-6 h-6 rounded-full shrink-0 flex items-center justify-center border mt-1 ${results[i]?.isCorrect ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-rose-500/10 border-rose-500/20 text-rose-400'}`}>
                             {results[i]?.isCorrect ? (
                               <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                             ) : (
                               <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                             )}
                          </div>
                          <div>
                             <p className="text-base font-bold text-white group-hover:text-indigo-400 transition-colors uppercase italic tracking-tight">{q.question}</p>
                             <div className="flex items-center gap-4 mt-3">
                                <span className={`text-[9px] font-black uppercase tracking-[0.2em] ${results[i]?.isCorrect ? 'text-emerald-500/40' : 'text-rose-500/40'}`}>
                                   {results[i]?.isCorrect ? 'Correct Path' : 'Incorrect Logic'}
                                </span>
                             </div>
                          </div>
                       </div>
                    </div>
                 ))}
              </div>
           </div>

           <button 
             onClick={onRestart}
             className="w-full py-6 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-white/20 text-[10px] font-black uppercase tracking-[0.4em] text-white/30 hover:text-white transition-all group"
           >
              Back to Dashboard
           </button>
        </div>
      </div>
    </div>
  );
};

export default ResultsScreen;
