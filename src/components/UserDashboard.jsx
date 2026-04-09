import React from 'react';

const UserDashboard = ({ user, quizzes, users, onStartQuiz }) => {
  const isAdmin = user.role === 'admin';
  const history = user.history || [];
  
  // Stats Calculation
  const totalStudents = users ? users.filter(u => u.role === 'user').length : 0;
  const totalQuizzes = quizzes.length;
  const avgScore = !isAdmin && history.length > 0 
    ? Math.round((history.reduce((acc, current) => acc + (current.score / current.total), 0) / history.length) * 100) 
    : 0;

  return (
    <div className="w-full space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700 pb-20">
      
      {/* --- Page Header --- */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/5 pb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className={`text-[10px] font-black uppercase tracking-[0.3em] px-3 py-1 rounded-sm border ${isAdmin ? 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20' : 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'}`}>
              Institutional Access // {isAdmin ? 'Level: Faculty' : 'Level: Student'}
            </span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-white uppercase italic">
            {isAdmin ? 'Faculty Controller' : 'Academic Overview'}
          </h1>
          <p className="text-white/30 text-sm font-medium mt-1">
            {isAdmin ? 'System-wide analytics and enrollment monitoring.' : `Authenticated as ${user.name}. Track your institutional progress.`}
          </p>
        </div>

        {!isAdmin && (
           <div className="flex items-center gap-4 bg-white/5 p-4 rounded-3xl border border-white/10 backdrop-blur-xl">
              <div className="text-right">
                 <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Mastery Level</p>
                 <p className="text-xl font-black text-white italic">{avgScore || 0}%</p>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                 </svg>
              </div>
           </div>
        )}
      </div>

      {isAdmin ? (
        /* --- FACULTY VIEW --- */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-8 bg-indigo-600/5 border-l-4 border-l-indigo-500 ring-1 ring-white/5">
            <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Institutional Roster</p>
            <h3 className="text-3xl font-black text-white">{totalStudents} <span className="text-sm font-medium text-white/30 tracking-normal not-italic">Enrollments</span></h3>
          </div>
          <div className="glass-card p-8 bg-white/5 ring-1 ring-white/10">
            <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-1">Curriculum Load</p>
            <h3 className="text-3xl font-black text-white">{totalQuizzes} <span className="text-sm font-medium text-white/30 tracking-normal not-italic">Modules</span></h3>
          </div>
          <div className="glass-card p-8 bg-white/5 ring-1 ring-white/10">
            <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-1">Total Submissions</p>
            <h3 className="text-3xl font-black text-white">{users.reduce((acc, curr) => acc + (curr.history?.length || 0), 0)} <span className="text-sm font-medium text-white/30 tracking-normal not-italic">Evaluations</span></h3>
          </div>

          <div className="md:col-span-3 glass-card p-8 bg-[#0A0A0A] ring-1 ring-white/10 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-[100px] pointer-events-none rounded-full" />
             <h3 className="text-lg font-black text-white uppercase italic tracking-tight mb-8 border-b border-white/5 pb-4">Real-time Submission Monitor</h3>
             <div className="space-y-4">
               {users.filter(u => u.history?.length > 0).slice(0, 5).map((u, i) => (
                 <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] transition-all group">
                    <div className="flex items-center gap-4">
                       <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center text-[10px] font-black text-indigo-400 group-hover:bg-indigo-500 transition-colors">{u.name.charAt(0)}</div>
                       <div>
                          <p className="text-sm font-bold text-white leading-none mb-1">{u.name}</p>
                          <p className="text-[10px] text-white/30 uppercase tracking-widest font-mono">Module: {u.history[u.history.length-1].quizTitle}</p>
                       </div>
                    </div>
                    <div className="text-right">
                       <p className="text-sm font-black text-indigo-400">{u.history[u.history.length-1].score}/{u.history[u.history.length-1].total}</p>
                       <p className="text-[9px] text-white/20 uppercase font-bold tracking-tighter">Status: Authenticated</p>
                    </div>
                 </div>
               ))}
             </div>
          </div>
        </div>
      ) : (
        /* --- STUDENT VIEW --- */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <div className="glass-card p-8 bg-[#111111] ring-1 ring-white/10 relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 blur-[80px] rounded-full group-hover:bg-emerald-500/10 transition-all duration-700" />
               <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                  <div>
                     <h3 className="text-xl font-black text-white uppercase italic tracking-tight mb-1">Assigned Curriculum</h3>
                     <p className="text-xs text-white/30 font-medium font-mono">Prioritize these modules for credit completion.</p>
                  </div>
                  <div className="px-5 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-black text-emerald-400 uppercase tracking-widest">
                     Incomplete: {quizzes.length - history.length}
                  </div>
               </div>
               
               <div className="grid gap-4">
                 {quizzes.slice(0, 3).map(quiz => (
                   <div key={quiz.id} className="p-5 rounded-3xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.06] hover:border-emerald-500/30 transition-all group/item flex items-center justify-between">
                     <div className="flex items-center gap-5">
                        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/20 group-hover/item:text-emerald-400 transition-colors border border-white/5">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                           </svg>
                        </div>
                        <div>
                           <p className="text-[10px] font-black text-emerald-500/60 uppercase tracking-widest mb-0.5">{quiz.subject}</p>
                           <h4 className="font-bold text-white text-lg leading-tight group-hover/item:text-emerald-300 transition-colors uppercase italic">{quiz.title}</h4>
                        </div>
                     </div>
                     <button 
                       onClick={() => onStartQuiz(quiz.id)}
                       className="px-6 py-2.5 rounded-xl bg-white/5 hover:bg-emerald-600 text-[10px] font-black uppercase tracking-widest transition-all text-white border border-white/10 group-hover/item:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-600/20"
                     >
                       Take Quiz
                     </button>
                   </div>
                 ))}
               </div>
            </div>
          </div>

          {/* Stats Sidebar */}
          <div className="lg:col-span-4 space-y-6">
             <div className="glass-card p-8 bg-[#0A0A0A] ring-1 ring-white/10 border-t-2 border-indigo-500">
                <h3 className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-8 border-b border-white/5 pb-4">Performance KPI</h3>
                <div className="space-y-8">
                   <div className="relative">
                      <div className="flex justify-between items-end mb-2">
                         <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Mastery</span>
                         <span className="text-xl font-black text-white italic">{avgScore || 0}<span className="text-xs font-medium text-white/20 not-italic ml-0.5">%</span></span>
                      </div>
                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                         <div className="h-full bg-emerald-500 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all duration-1000" style={{ width: `${avgScore}%` }} />
                      </div>
                   </div>
                   <div className="grid grid-cols-2 gap-4 text-center">
                      <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5">
                         <p className="text-[9px] font-black text-white/20 uppercase tracking-widest mb-1">Modules</p>
                         <p className="text-xl font-black text-white">{history.length}</p>
                      </div>
                      <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5">
                         <p className="text-[9px] font-black text-white/20 uppercase tracking-widest mb-1">Rank</p>
                         <p className="text-xl font-black text-indigo-400 italic">C+</p>
                      </div>
                   </div>
                </div>
             </div>

             <div className="glass-card p-6 bg-indigo-600/5 border border-indigo-500/10 relative overflow-hidden group">
                <div className="relative z-10">
                   <h4 className="text-[11px] font-black text-indigo-300 uppercase tracking-widest mb-2 flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-indigo-400 animate-pulse" />
                      Academic Notice
                   </h4>
                   <p className="text-[11px] text-indigo-300/50 leading-relaxed font-medium">Final exams start May 15. Ensure all curriculum modules are 100% complete before the lockout.</p>
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
