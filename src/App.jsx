import React, { useState } from 'react';
import StartScreen from './components/StartScreen';
import QuizCard from './components/QuizCard';
import ResultsScreen from './components/ResultsScreen';
import { quizData } from './data/quizData';

function App() {
  const [gameState, setGameState] = useState('start'); // 'start', 'quiz', 'results'
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [results, setResults] = useState([]);

  const handleStart = () => {
    setGameState('quiz');
    setCurrentQuestionIndex(0);
    setResults([]);
  };

  const handleAnswer = (selectedAnswer, isCorrect, isTimeout) => {
    const newResults = [...results, { selectedAnswer, isCorrect, isTimeout }];
    setResults(newResults);

    if (currentQuestionIndex + 1 < quizData.questions.length) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setGameState('results');
    }
  };

  const handleRestart = () => {
    setGameState('start');
  };

  return (
    <div className="min-h-screen text-white flex flex-col py-12">
      <div className="flex-1 w-full max-w-7xl mx-auto px-4 flex items-center justify-center">
        {gameState === 'start' && (
          <StartScreen 
            title={quizData.title}
            description={quizData.description}
            totalQuestions={quizData.questions.length}
            onStart={handleStart}
          />
        )}

        {gameState === 'quiz' && (
          <QuizCard 
            key={currentQuestionIndex}
            questionData={quizData.questions[currentQuestionIndex]}
            onAnswer={handleAnswer}
            currentIndex={currentQuestionIndex}
            totalQuestions={quizData.questions.length}
          />
        )}

        {gameState === 'results' && (
          <ResultsScreen 
            quizData={quizData}
            results={results}
            onRestart={handleRestart}
          />
        )}
      </div>

      <footer className="py-8 text-center text-white/20 text-xs font-mono tracking-widest uppercase">
        Anti-Gravity Engine v4.0 // Deep Space Quiz System
      </footer>
    </div>
  );
}

export default App;
