import React from 'react';

const MyResults = ({ user, users, onBack }) => {
  const isAdmin = user.role === 'admin';
  const history = user.history || [];
  
  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/5 pb-8">
        <div>
          <button 
            onClick={onBack} 
            className="group flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/30 hover:text-white transition-all mb-4"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Overview
          </button>
          <h1 className="text-4xl font-black tracking-tight text-white uppercase italic">
            {isAdmin ? 'School Results' : 'My Performance'}
          </h1>
          <p className="text-sm font-medium text-white/40 mt-1">
            {isAdmin ? 'Complete registry of all student assessments.' : 'Detailed record of your academic progress.'}
          </p>
        </div>
      </div>

      {isAdmin ? (
        /* --- ADMIN VIEW: GLOBAL GRADEBOOK --- */
        <div className="space-y-6">
          <div className="grid gap-6">
            {users.filter(u => u.role === 'user').map(student => (
              <div key={student.id} className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden bg-[#0A0A0A]">
                <div className="p-5 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-sm">
                      {student.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-base font-bold text-white">{student.name}</p>
                      <p className="text-[10px] text-white/30 uppercase tracking-widest">{student.details || 'ID: ' + student.id}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-mono text-white/20 uppercase tracking-tighter">
                      Total Tests: {student.history?.length || 0}
                    </p>
                  </div>
                </div>
                <div className="p-5">
                  {student.history && student.history.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {student.history.map((h, i) => (
                        <div key={i} className="flex items-center justify-between p-3 rounded-2xl bg-white/5 border border-white/5 group hover:bg-white/10 transition-all">
                          <div>
                            <p className="text-xs font-bold text-white mb-0.5">{h.quizTitle}</p>
                            <p className="text-[10px] text-white/30">{new Date(h.date).toLocaleDateString()}</p>
                          </div>
                          <span className={`px-2.5 py-1 rounded-lg text-xs font-black border ${
                            h.score / h.total >= 0.8 ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                            h.score / h.total >= 0.5 ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                            'bg-rose-500/10 text-rose-400 border-rose-500/20'
                          }`}>
                            {h.score} / {h.total}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center py-6 text-white/10 italic text-sm">No curriculum progress recorded for this student.</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* --- STUDENT VIEW: PERSONAL PROGRESS --- */
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 relative overflow-hidden flex flex-col items-center justify-center text-center group bg-[#0A0A0A]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
              <div className={`w-20 h-20 rounded-full flex items-center justify-center text-2xl font-black mb-4 border-2 bg-emerald-500/10 border-emerald-500/50 text-emerald-400`}>
                {user.name.charAt(0)}
              </div>
              <h2 className="text-xl font-bold text-white">{user.name}</h2>
              <p className="text-xs text-white/40 mb-4">{user.email}</p>
              <div className="w-full h-px bg-white/5 my-4" />
              <div className="w-full grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
                  <p className="text-[10px] font-bold text-white/30 uppercase mb-1">Status</p>
                  <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Active</p>
                </div>
                <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
                  <p className="text-[10px] font-bold text-white/30 uppercase mb-1">Rank</p>
                  <p className="text-xs font-bold text-amber-400 uppercase tracking-widest">Lvl 12</p>
                </div>
              </div>
            </div>
            <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-3xl p-6">
              <h3 className="text-[11px] font-bold text-indigo-300 uppercase tracking-widest mb-4">Teacher's Note</h3>
              <p className="text-xs text-indigo-300/60 italic leading-relaxed">
                "Keep focusing on the core concepts. Your progress in Science has been remarkable this semester."
              </p>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-6">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 h-full bg-[#0A0A0A]">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-bold text-white">Assessment Log</h3>
                <span className="text-[10px] font-bold text-white/20 bg-white/5 px-3 py-1.5 rounded-full border border-white/5 uppercase">TOTAL: {history.length}</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-[10px] uppercase tracking-widest text-white/30 font-bold">
                      <th className="pb-4 font-bold">Quiz Title</th>
                      <th className="pb-4 font-bold">Date Taken</th>
                      <th className="pb-4 font-bold text-center">Score</th>
                      <th className="pb-4 font-bold text-right">Performance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {history.length > 0 ? history.map((h, i) => (
                      <tr key={i} className="hover:bg-white/5 transition-colors group">
                        <td className="py-5 pr-4">
                          <p className="text-sm font-bold text-white leading-tight">{h.quizTitle}</p>
                        </td>
                        <td className="py-5 text-xs font-medium text-white/50">{new Date(h.date).toLocaleDateString()}</td>
                        <td className="py-5 text-center">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-black border ${
                            h.score / h.total >= 0.8 ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                            h.score / h.total >= 0.5 ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                            'bg-rose-500/10 text-rose-400 border-rose-500/20'
                          }`}>
                            {h.score} / {h.total}
                          </span>
                        </td>
                        <td className="py-5 text-right">
                          <span className={`text-[10px] font-black uppercase tracking-widest ${h.score / h.total >= 0.9 ? 'text-indigo-400' : h.score / h.total >= 0.7 ? 'text-emerald-400' : 'text-white/20'}`}>
                            {h.score / h.total >= 0.9 ? 'Outstanding' : h.score / h.total >= 0.7 ? 'Proficient' : 'Developing'}
                          </span>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan="4" className="py-12 text-center text-sm text-white/20 italic font-medium">
                          Your academic history is currently empty.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyResults;
