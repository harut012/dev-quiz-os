import React, { useState, useEffect, useRef } from 'react';

const QuizCard = ({ 
  questionData, 
  onAnswer, 
  currentIndex, 
  totalQuestions 
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const timerRef = useRef(null);

  const { question, options, correctAnswer, explanation } = questionData;

  useEffect(() => {
    // Reset state for new question
    setSelectedAnswer(null);
    setIsAnswered(false);
    setTimeLeft(60);

    // Start timer
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleTimeOut();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [questionData]);

  const handleTimeOut = () => {
    if (!isAnswered) {
      setIsAnswered(true);
      onAnswer(null, false, true); // (answerIndex, isCorrect, isTimeout)
    }
  };

  const handleSelect = (index) => {
    if (isAnswered) return;
    
    clearInterval(timerRef.current);
    const isCorrect = index === correctAnswer;
    setSelectedAnswer(index);
    setIsAnswered(true);
    onAnswer(index, isCorrect, false);
  };

  return (
    <div className="max-w-4xl w-full mx-auto px-4">
      <div className="flex justify-between items-end mb-6">
        <div className="space-y-1">
          <p className="text-sm font-medium text-indigo-400 tracking-wider uppercase">
            Question {currentIndex + 1} of {totalQuestions}
          </p>
          <div className="h-1 w-24 bg-indigo-500/20 rounded-full overflow-hidden">
            <div 
              className="h-full bg-indigo-500 transition-all duration-500" 
              style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
            />
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-white/40 mb-1">Time Remaining</p>
          <p className={`text-2xl font-mono font-bold ${timeLeft < 10 ? 'text-red-500 animate-pulse' : 'text-white'}`}>
            {timeLeft}s
          </p>
        </div>
      </div>

      <div className="glass-card p-8 md:p-12 space-y-10 relative overflow-hidden">
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-white/5">
          <div 
            className={`h-full transition-all duration-1000 linear ${timeLeft < 10 ? 'bg-red-500' : 'bg-indigo-500'}`}
            style={{ width: `${(timeLeft / 60) * 100}%` }}
          />
        </div>

        <h2 className="text-2xl md:text-3xl font-bold leading-tight">
          {question}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {options.map((option, index) => {
            let statusClass = "border-white/10 hover:bg-white/5";
            if (isAnswered) {
              if (index === correctAnswer) {
                statusClass = "border-green-500 bg-green-500/10 text-green-400";
              } else if (index === selectedAnswer && index !== correctAnswer) {
                statusClass = "border-red-500 bg-red-500/10 text-red-400";
              } else {
                statusClass = "opacity-40 border-white/5";
              }
            }

            return (
              <button
                key={index}
                onClick={() => handleSelect(index)}
                disabled={isAnswered}
                className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 group relative ${statusClass}`}
              >
                <div className="flex items-center space-x-4">
                  <span className={`w-8 h-8 flex items-center justify-center rounded-lg border border-white/10 font-bold transition-colors ${isAnswered && index === correctAnswer ? 'bg-green-500 text-black border-none' : ''}`}>
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="font-medium text-lg">{option}</span>
                </div>
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="pt-6 border-t border-white/5 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <p className="font-bold text-lg text-white/90">
                  {selectedAnswer === null ? "Time's Up!" : (selectedAnswer === correctAnswer ? "Outstanding!" : "Not quite.")}
                </p>
                <p className="text-white/60 leading-relaxed">
                  {explanation}
                </p>
              </div>
              <button 
                onClick={() => onAnswer(selectedAnswer, selectedAnswer === correctAnswer, selectedAnswer === null)}
                className="btn-primary"
              >
                Next Question
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizCard;
