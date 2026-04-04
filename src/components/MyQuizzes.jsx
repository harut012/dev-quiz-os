import React, { useState } from 'react';

const MyQuizzes = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const quizzes = [
    { id: 1, title: 'React Core Fundamentals', desc: 'Test your knowledge on React hooks, components, and state management.', diff: 'Medium', questions: 15 },
    { id: 2, title: 'Advanced CSS Layouts', desc: 'Master CSS Grid, Flexbox, and modern responsive design patterns.', diff: 'Hard', questions: 20 },
    { id: 3, title: 'JavaScript ES6+', desc: 'Assess your understanding of closures, promises, and array methods.', diff: 'Easy', questions: 10 },
    { id: 4, title: 'TypeScript Integrations', desc: 'Strongly typed interfaces and generic implementation paradigms.', diff: 'Hard', questions: 12 },
  ];

  const filteredQuizzes = quizzes.filter(q => q.title.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      
      {/* Search Bar Header Component */}
      <section className="relative">
        <h1 className="text-3xl font-black tracking-tight text-white mb-6">Quiz Directory.</h1>
        <div className="relative max-w-2xl">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-5 top-1/2 -translate-y-1/2 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input 
            type="text" 
            placeholder="Search for open modules..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-base text-white placeholder-white/30 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all font-medium shadow-lg backdrop-blur-md" 
          />
        </div>
      </section>

      {/* Available Quizzes Grid */}
      <section>
        <div className="flex items-end justify-between mb-6 mt-4">
          <div>
            <h2 className="text-xl font-bold text-white">Available Assessments</h2>
            <p className="text-sm font-medium text-white/40">Select a module to initiate calibration</p>
          </div>
        </div>

        {filteredQuizzes.length === 0 ? (
           <div className="glass-card p-12 text-center border border-white/5 rounded-3xl">
              <p className="text-white/40 font-bold mb-2">No modules found</p>
              <p className="text-sm text-white/20">Try adjusting your search parameters.</p>
           </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredQuizzes.map(quiz => (
              <div key={quiz.id} className="glass-card border border-white/10 rounded-3xl p-6 flex flex-col hover:border-indigo-500/50 transition-all group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-indigo-500/20 transition-all duration-500 pointer-events-none" />
                
                <div className="flex justify-between items-start mb-4 relative z-10">
                  <span className={`text-[10px] uppercase font-bold tracking-widest px-2 py-1 rounded border ${
                      quiz.diff === 'Hard' ? 'text-rose-400 border-rose-500/20 bg-rose-500/5' :
                      quiz.diff === 'Medium' ? 'text-amber-400 border-amber-500/20 bg-amber-500/5' :
                      'text-emerald-400 border-emerald-500/20 bg-emerald-500/5'
                  }`}>{quiz.diff}</span>
                  <span className="text-xs text-white/40 font-bold bg-black/20 px-2 py-0.5 rounded-md">{quiz.questions} Qs</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 leading-tight relative z-10">{quiz.title}</h3>
                <p className="text-sm text-white/50 mb-8 flex-1 relative z-10">{quiz.desc}</p>
                
                <button className="relative z-10 w-full bg-white/5 hover:bg-white text-white hover:text-indigo-950 font-black text-sm px-4 py-3.5 rounded-xl transition-all shadow-lg group-hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                  Start Quiz
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
};

export default MyQuizzes;
