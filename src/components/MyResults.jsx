import React from 'react';

const MyResults = () => {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      
      {/* Header Snippet */}
      <div className="flex items-end justify-between mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white mb-1">Performance Overview.</h1>
          <p className="text-sm font-medium text-white/40">In-depth analysis of your cognitive assessments.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column - Global Stats & Badges */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Radar/Distribution Mockup */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 relative overflow-hidden flex flex-col items-center justify-between group min-h-[300px]">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            
            <div className="w-full flex justify-start z-10">
               <h3 className="text-[11px] font-bold text-white/50 uppercase tracking-widest">Skill Distribution</h3>
            </div>
            
            <div className="relative w-40 h-40 flex items-center justify-center my-6 z-10">
              {/* Fake web chart using CSS */}
              <div className="absolute w-full h-full border border-white/10 rounded-full" />
              <div className="absolute w-2/3 h-2/3 border border-white/10 rounded-full" />
              <div className="absolute w-1/3 h-1/3 border border-white/10 rounded-full bg-indigo-500/10" />
              <div className="absolute w-full h-px bg-white/10 rotate-0" />
              <div className="absolute w-full h-px bg-white/10 rotate-[60deg]" />
              <div className="absolute w-full h-px bg-white/10 rotate-[120deg]" />
              
              {/* Fake Data Point Polygon */}
              <div className="absolute w-full h-full flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                 <svg viewBox="0 0 100 100" className="w-full h-full opacity-60 overflow-visible text-emerald-400 fill-current drop-shadow-[0_0_15px_rgba(52,211,153,0.8)]">
                    <polygon points="50,10 85,30 75,80 25,70 15,40" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                 </svg>
              </div>
            </div>
            
            <div className="w-full flex justify-center gap-6 text-[10px] font-bold text-white/40 uppercase tracking-widest z-10 flex-wrap">
               <span><span className="text-emerald-400 inline-block mr-1">■</span> Frontend</span>
               <span><span className="text-indigo-400 inline-block mr-1">■</span> Backend</span>
            </div>
          </div>

          {/* Certifications / Badges */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
            <h3 className="text-[11px] font-bold text-white/50 uppercase tracking-widest mb-4">Earned Credentials</h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-4 bg-black/20 p-3 rounded-2xl border border-white/5 cursor-default hover:border-amber-500/30 transition-colors">
                <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-lg shadow-[0_0_15px_rgba(245,158,11,0.2)]">🥇</div>
                <div>
                  <p className="text-sm font-bold text-white leading-tight">React Architect</p>
                  <p className="text-[10px] text-amber-500/70 font-bold uppercase tracking-widest mt-0.5">Top 5%</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-black/20 p-3 rounded-2xl border border-white/5 cursor-default hover:border-indigo-500/30 transition-colors">
                <div className="w-10 h-10 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-lg shadow-[0_0_15px_rgba(99,102,241,0.2)]">🛡️</div>
                <div>
                  <p className="text-sm font-bold text-white leading-tight">Security Basics</p>
                  <p className="text-[10px] text-indigo-400/70 font-bold uppercase tracking-widest mt-0.5">Certified</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column - Comprehensive History Table */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 h-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-white">Assessment Log</h3>
              <button className="text-[11px] font-bold text-white/40 uppercase tracking-widest hover:text-white transition-colors bg-white/5 px-3 py-1.5 rounded-lg">Export CSV</button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-[10px] uppercase tracking-widest text-white/30 font-bold">
                    <th className="pb-4 font-bold">Module Signature</th>
                    <th className="pb-4 font-bold">Date Taken</th>
                    <th className="pb-4 font-bold">Duration</th>
                    <th className="pb-4 font-bold text-center">Final Score</th>
                    <th className="pb-4 font-bold text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {[
                    { id: 'AZ-101', name: 'TypeScript Basics', date: 'Oct 28, 2023', duration: '14m 32s', score: '95', status: 'Excellent' },
                    { id: 'AZ-102', name: 'Web Accessibility (A11y)', date: 'Oct 25, 2023', duration: '22m 05s', score: '82', status: 'Good' },
                    { id: 'AZ-103', name: 'Node.js Security', date: 'Oct 12, 2023', duration: '18m 45s', score: '68', status: 'Needs Review' },
                    { id: 'AZ-104', name: 'Redux State Management', date: 'Sep 30, 2023', duration: '12m 10s', score: '100', status: 'Perfect' },
                    { id: 'AZ-105', name: 'CSS Grid Mastery', date: 'Sep 15, 2023', duration: '25m 00s', score: '90', status: 'Excellent' },
                    { id: 'AZ-106', name: 'React Hooks Deep Dive', date: 'Sep 02, 2023', duration: '19m 50s', score: '75', status: 'Fair' },
                  ].map(history => (
                    <tr key={history.id} className="hover:bg-white/5 transition-colors group">
                      <td className="py-4 pr-4">
                        <p className="text-sm font-bold text-white">{history.name}</p>
                        <p className="text-[10px] font-mono text-white/30 tracking-wider mt-0.5">{history.id}</p>
                      </td>
                      <td className="py-4 text-xs font-medium text-white/50">{history.date}</td>
                      <td className="py-4 text-xs font-mono text-white/40">{history.duration}</td>
                      <td className="py-4 text-center">
                        <div className="flex flex-col items-center justify-center">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-black border ${
                            parseInt(history.score) >= 90 ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                            parseInt(history.score) >= 80 ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                            'bg-rose-500/10 text-rose-400 border-rose-500/20'
                          }`}>
                            {history.score}%
                          </span>
                        </div>
                      </td>
                      <td className="py-4 text-right">
                        <button className="text-xs font-bold text-white/40 group-hover:text-indigo-400 transition-colors uppercase tracking-widest flex items-center justify-end gap-1 w-full">
                          Review
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default MyResults;
