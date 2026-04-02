import React from 'react';

const ResultsScreen = ({ 
  quizData, 
  results, 
  onRestart 
}) => {
  const score = results.reduce((acc, curr) => acc + (curr.isCorrect ? 1 : curr.isTimeout ? -1 : 0), 0);
  const totalQuestions = quizData.questions.length;
  
  const percentage = (score / totalQuestions) * 100;

  return (
    <div className="max-w-4xl w-full mx-auto px-4 pb-20">
      <div className="glass-card p-10 md:p-16 text-center space-y-8 animate-float mb-12 relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 blur-[100px] -z-10" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-600/10 blur-[100px] -z-10" />

        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter">Quiz Complete!</h1>
          <p className="text-white/60 text-lg">Detailed performance breakdown</p>
        </div>

        <div className="flex items-center justify-center space-x-12 py-8">
          <div className="text-center group">
            <div className={`text-8xl md:text-9xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-br transition-all duration-300 ${percentage >= 80 ? 'from-green-400 to-green-600' : percentage >= 50 ? 'from-yellow-400 to-yellow-600' : 'from-red-400 to-red-600'}`}>
              {score}
            </div>
            <div className="text-xl font-bold text-white/40 uppercase tracking-[0.2em]">Final Score</div>
          </div>
        </div>

        <button 
          onClick={onRestart}
          className="btn-primary mx-auto group shadow-indigo-500/30"
        >
          <span>Retake Quiz</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:rotate-180 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </div>

      <div className="space-y-6">
        <h3 className="text-2xl font-bold px-4 tracking-tight">Question Breakdown</h3>
        <div className="space-y-4">
          {quizData.questions.map((q, idx) => {
            const result = results[idx];
            const isCorrect = result?.isCorrect;
            const isTimeout = result?.isTimeout;

            return (
              <div key={q.id} className="glass-card p-6 md:p-8 flex items-start space-x-6 border-white/5 transition-all duration-300 hover:border-white/10 group">
                <div className={`p-3 rounded-2xl border flex-shrink-0 transition-all duration-300 ${isCorrect ? 'border-green-500/20 bg-green-500/5 text-green-400 group-hover:bg-green-500/10' : isTimeout ? 'border-amber-500/20 bg-amber-500/5 text-amber-400 group-hover:bg-amber-500/10' : 'border-red-500/20 bg-red-500/5 text-red-400 group-hover:bg-red-500/10'}`}>
                   {isCorrect ? (
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                     </svg>
                   ) : isTimeout ? (
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                     </svg>
                   ) : (
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                     </svg>
                   )}
                </div>
                <div className="space-y-2 flex-grow">
                  <p className="text-xl font-bold leading-snug">{q.question}</p>
                  <p className="text-white/40 text-sm font-medium leading-relaxed">
                    {isCorrect ? 'Perfectly answered!' : isTimeout ? 'Out of time (-1 point)' : `Correct answer: ${q.options[q.correctAnswer]}`}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ResultsScreen;
