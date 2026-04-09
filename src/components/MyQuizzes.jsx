import React, { useState } from 'react';

const MyQuizzes = ({ quizzes, onStartQuiz, onBack }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredQuizzes = quizzes.filter(q => 
    q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    q.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full max-w-6xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700 pb-20 mt-4">
      
      {/* --- Catalog Header --- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 border-b border-white/5 pb-10">
        <div className="flex-1 space-y-6">
          <button 
            onClick={onBack}
            className="group flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/30 hover:text-white transition-all mb-4"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Overview
          </button>
          <div>
            <div className="flex items-center gap-3 mb-3">
               <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Educational Repository</span>
            </div>
            <h1 className="text-5xl font-black tracking-tighter text-white uppercase italic leading-none">Curriculum Catalog</h1>
            <p className="text-white/40 text-sm font-medium mt-3 max-w-xl">Explore available learning modules. Start a quiz to begin your academic assessment.</p>
          </div>

          <div className="relative max-w-md group">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-hover:text-indigo-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input 
              type="text" 
              placeholder="Search by module or subject..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-sm text-white placeholder-white/20 focus:outline-none focus:border-indigo-500/50 transition-all font-bold tracking-tight shadow-2xl backdrop-blur-xl" 
            />
          </div>
        </div>

        <div className="hidden lg:flex flex-col items-end gap-2 shrink-0">
           <p className="text-[9px] font-black text-white/20 uppercase tracking-[0.3em]">Institutional Stats</p>
           <div className="flex items-center gap-6">
              <div className="text-right">
                 <p className="text-xl font-black text-white italic">{quizzes.length}</p>
                 <p className="text-[9px] font-bold text-white/30 uppercase tracking-widest">Available</p>
              </div>
              <div className="text-right">
                 <p className="text-xl font-black text-indigo-400 italic">24/7</p>
                 <p className="text-[9px] font-bold text-white/30 uppercase tracking-widest">Access</p>
              </div>
           </div>
        </div>
      </div>

      {filteredQuizzes.length === 0 ? (
         <div className="glass-card p-20 text-center border-dashed border-white/5 bg-white/[0.01]">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white/10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
               </svg>
            </div>
            <p className="text-white font-black italic uppercase tracking-widest mb-2">No matching modules found</p>
            <p className="text-xs text-white/20 font-medium">Verify your search parameters or check for scheduled updates.</p>
         </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredQuizzes.map(quiz => (
            <div 
              key={quiz.id} 
              className="glass-card p-0 bg-[#0A0A0A] border border-white/10 hover:border-indigo-500/40 transition-all group relative overflow-hidden flex flex-col"
            >
              {/* Subject Banner */}
              <div className="bg-white/5 p-5 border-b border-white/10 flex justify-between items-center group-hover:bg-indigo-600/10 transition-colors relative z-10">
                 <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest px-3 py-1 bg-indigo-500/10 rounded-sm border border-indigo-500/20">
                   {quiz.subject}
                 </span>
                 <div className="text-[9px] font-mono text-white/20 uppercase tracking-tighter">REF: {quiz.id.toString().slice(-6)}</div>
              </div>

              <div className="p-8 space-y-6 flex-1 relative z-10">
                <h2 className="text-2xl font-black text-white italic leading-none group-hover:text-indigo-300 transition-colors uppercase tracking-tight">{quiz.title}</h2>
                <p className="text-[11px] text-white/40 leading-relaxed font-medium line-clamp-3">
                  {quiz.description}
                </p>
                
                <div className="pt-6 grid grid-cols-2 gap-6 border-t border-white/5">
                   <div>
                      <p className="text-[9px] font-black text-white/20 uppercase tracking-widest mb-1">Items</p>
                      <p className="text-base font-bold text-white leading-none">{quiz.questions.length} Units</p>
                   </div>
                   <div>
                      <p className="text-[9px] font-black text-white/20 uppercase tracking-widest mb-1">Status</p>
                      <p className="text-base font-bold text-emerald-400 leading-none">Provisioned</p>
                   </div>
                </div>
              </div>

              <div className="p-6 pt-0 mt-auto relative z-10">
                 <button 
                   onClick={() => onStartQuiz(quiz.id)}
                   className="w-full py-4 rounded-2xl bg-white/5 border border-white/10 text-[11px] font-black uppercase tracking-[0.2em] text-white hover:bg-white hover:text-black transition-all hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] group-hover:scale-[1.02] active:scale-[0.98]"
                 >
                   Take Quiz
                 </button>
              </div>
              
              <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-indigo-500/5 blur-[80px] rounded-full group-hover:bg-indigo-500/10 transition-all duration-700 pointer-events-none" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyQuizzes;
