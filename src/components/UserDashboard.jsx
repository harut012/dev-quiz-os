import React from 'react';

const UserDashboard = ({ user }) => {
  return (
    <div className="w-full space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* --- Main - Top: Stats Cards --- */}
      <section>
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl font-black text-white">Dashboard Overview</h2>
            <p className="text-sm font-medium text-white/40">Your cognitive assessment metrics</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Stat Card 1 */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
            </div>
            <p className="text-[11px] font-bold text-white/50 uppercase tracking-widest mb-1 relative z-10">Total Quizzes</p>
            <p className="text-4xl font-black text-indigo-400 drop-shadow-md relative z-10">14</p>
          </div>

          {/* Stat Card 2 */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
            </div>
            <p className="text-[11px] font-bold text-white/50 uppercase tracking-widest mb-1 relative z-10">Avg Score</p>
            <p className="text-4xl font-black text-amber-400 drop-shadow-md relative z-10">87<span className="text-xl">%</span></p>
          </div>

          {/* Stat Card 3 */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <p className="text-[11px] font-bold text-white/50 uppercase tracking-widest mb-1 relative z-10">Accuracy</p>
            <p className="text-4xl font-black text-emerald-400 drop-shadow-md relative z-10">92<span className="text-xl">%</span></p>
          </div>
        </div>
      </section>

      {/* Removed Center Section (To-Do List/Quizzes). Moving to MyQuizzes.jsx */}

      {/* --- Main - Bottom: History Table --- */}
      <section>
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-white">Quiz History</h2>
            <p className="text-sm font-medium text-white/40">Review past assessments and feedback</p>
          </div>
        </div>

        <div className="glass-card rounded-3xl overflow-hidden border border-white/10">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 border-b border-white/10 text-[11px] uppercase tracking-widest text-white/40 font-bold">
                  <th className="px-6 py-4">Quiz Name</th>
                  <th className="px-6 py-4">Date Taken</th>
                  <th className="px-6 py-4 text-center">Score</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  { id: 101, name: 'TypeScript Basics', date: 'Oct 28, 2023', score: '95%' },
                  { id: 102, name: 'Web Accessibility (A11y)', date: 'Oct 25, 2023', score: '82%' },
                  { id: 103, name: 'Node.js Security', date: 'Oct 12, 2023', score: '68%' },
                  { id: 104, name: 'Redux State Management', date: 'Sep 30, 2023', score: '100%' },
                ].map(history => (
                  <tr key={history.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 text-sm font-bold text-white">{history.name}</td>
                    <td className="px-6 py-4 text-sm text-white/50">{history.date}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold border ${
                        parseInt(history.score) >= 90 ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                        parseInt(history.score) >= 80 ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                        'bg-rose-500/10 text-rose-400 border-rose-500/20'
                      }`}>
                        {history.score}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-xs font-bold text-indigo-400 hover:text-indigo-300 underline underline-offset-4 decoration-indigo-400/30 hover:decoration-indigo-300 transition-colors">
                        View Feedback
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </div>
  );
};

export default UserDashboard;
