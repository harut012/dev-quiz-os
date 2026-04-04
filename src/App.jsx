import React, { useState, useEffect } from 'react';
import StartScreen from './components/StartScreen';
import QuizCard from './components/QuizCard';
import ResultsScreen from './components/ResultsScreen';
import AuthForm from './components/AuthForm';
import AdminDashboard from './components/AdminDashboard';
import UserDashboard from './components/UserDashboard';
import UserProfile from './components/UserProfile';
import MyQuizzes from './components/MyQuizzes';
import MyResults from './components/MyResults';
import { quizData as initialQuizData } from './data/quizData';

function App() {
  const [gameState, setGameState] = useState(() => {
    return localStorage.getItem('dev_quiz_game_state') || 'auth';
  }); 
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [results, setResults] = useState([]);
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('dev_quiz_current_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  
  // Persistence State
  const [quiz, setQuiz] = useState(() => {
    const saved = localStorage.getItem('dev_quiz_data');
    return saved ? JSON.parse(saved) : initialQuizData;
  });

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('dev_quiz_users');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'System Admin', email: 'admin@devquiz.com', role: 'admin' },
      { id: 2, name: 'Beta Tester', email: 'tester@devquiz.com', role: 'user' }
    ];
  });

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('dev_quiz_data', JSON.stringify(quiz));
  }, [quiz]);

  useEffect(() => {
    localStorage.setItem('dev_quiz_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('dev_quiz_game_state', gameState);
  }, [gameState]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('dev_quiz_current_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('dev_quiz_current_user');
    }
  }, [user]);

  const handleLogin = (userData) => {
    // Add user to registry if not exists
    if (!users.find(u => u.email === userData.email)) {
      const newUser = { ...userData, id: Date.now() };
      setUsers([...users, newUser]);
      setUser(newUser);
    } else {
      setUser(users.find(u => u.email === userData.email));
    }
    setGameState('dashboard');
  };

  const handleUpdateUser = (updatedUser) => {
    setUser(updatedUser);
    const updatedUsers = users.map(u => u.email === updatedUser.email ? updatedUser : u);
    setUsers(updatedUsers);
  };

  const handleLogout = () => {
    setUser(null);
    setGameState('auth');
    setIsUserMenuOpen(false);
  };

  const handleStart = () => {
    setGameState('quiz');
    setCurrentQuestionIndex(0);
    setResults([]);
  };

  const handleAnswer = (selectedAnswer, isCorrect, isTimeout) => {
    const newResults = [...results, { selectedAnswer, isCorrect, isTimeout }];
    setResults(newResults);

    if (currentQuestionIndex + 1 < quiz.questions.length) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setGameState('results');
    }
  };

  const handleRestart = () => {
    setGameState('start');
  };

  return (
    <div className="min-h-screen text-white flex bg-[#050505]">
      {/* Sidebar Nav */}
      {user && (
        <div className="w-[280px] border-r border-white/5 bg-[#080808] flex flex-col h-screen sticky top-0 hidden md:flex shrink-0">
          {/* Header */}
          <div className="p-6 pt-8 pb-4">
            <div className="flex items-center gap-4 mb-2">
              <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30 shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="overflow-hidden">
                <h2 className="text-lg font-black tracking-tight text-white leading-tight truncate">Dev Quiz OS</h2>
                <div className="text-[12px] text-white/50 font-medium truncate">Anti-Gravity Engine</div>
              </div>
            </div>
          </div>
          
          {/* Navigation */}
          <div className="flex-1 flex flex-col px-4 py-4 space-y-2">
            <span className="text-[11px] font-bold text-white/30 px-3 pb-1 uppercase tracking-widest">Main Navigation</span>
            
            <button 
              onClick={() => setGameState('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-[14px] font-bold transition-all ${
                gameState === 'dashboard'
                  ? 'bg-white/10 text-white shadow-sm' 
                  : 'text-white/50 hover:text-white hover:bg-white/5'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Home
            </button>

            <button 
              onClick={() => setGameState('my-quizzes')}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-[14px] font-bold transition-all ${
                gameState === 'my-quizzes'
                  ? 'bg-white/10 text-white shadow-sm' 
                  : 'text-white/50 hover:text-white hover:bg-white/5'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
              </svg>
              My Quizzes
            </button>

            <button 
              onClick={() => setGameState('my-results')}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-[14px] font-bold transition-all ${
                gameState === 'my-results'
                  ? 'bg-white/10 text-white shadow-sm' 
                  : 'text-white/50 hover:text-white hover:bg-white/5'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Results
            </button>
            
            <button 
              onClick={() => setGameState('account')}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-[14px] font-bold transition-all text-white/50 hover:text-white hover:bg-white/5`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Settings
            </button>
            
            {user.role === 'admin' && (
              <button 
                onClick={() => setGameState('admin')}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-[14px] font-bold transition-all ${
                  gameState === 'admin' 
                    ? 'bg-white/10 text-white shadow-sm' 
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Control Center
              </button>
            )}
          </div>

          {/* Bottom Menu & Profile */}
          <div className="relative mt-auto">
            {/* Pop-up Menu */}
            {isUserMenuOpen && (
              <div className="absolute bottom-full left-4 right-4 mb-2 bg-[#121212] border border-white/10 rounded-2xl p-2 shadow-2xl shadow-black animate-in slide-in-from-bottom-2 fade-in duration-200 z-50">
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-3 px-3 py-2.5 text-[14px] font-bold text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-xl transition-all w-full text-left"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Sign Out
                </button>
              </div>
            )}

            {/* User Profile Footer */}
            <div className="px-4 py-4 border-t border-white/5">
              <button 
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-3 w-full px-2 py-2 transition-all hover:bg-white/5 rounded-xl group"
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${user.role === 'admin' ? 'bg-indigo-900/50 text-indigo-300 border border-indigo-700' : 'bg-white/10 text-white/50 border border-white/10'}`}>
                  {user.name.charAt(0)}
                </div>
                <div className="flex-1 text-left overflow-hidden">
                  <p className="text-[14px] font-bold text-white truncate leading-tight group-hover:text-indigo-300 transition-colors">{user.name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <div className={`w-1.5 h-1.5 rounded-full ${user.role === 'admin' ? 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]' : 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]'}`} />
                    <p className="text-[11px] text-white/40 truncate capitalize font-medium">{user.role}</p>
                  </div>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 text-white/30 group-hover:text-white transition-transform duration-300 ${isUserMenuOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-y-auto relative w-full hide-scrollbar">


        {/* Mobile Nav Toggle / Identifier (Visible only on small screens) */}
        {user && (
           <div className="md:hidden sticky top-0 z-50 bg-[#050505]/90 backdrop-blur-xl border-b border-white/10 p-4 flex items-center justify-between">
             <span className="text-sm font-bold truncate">{user.name}</span>
             <button onClick={handleLogout} className="text-red-400 p-1 bg-white/5 rounded-lg border border-white/10">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
               </svg>
             </button>
           </div>
        )}

        <div className="flex-1 w-full max-w-6xl mx-auto px-4 flex items-start justify-center pt-8 pb-12">
          {gameState === 'auth' && (
            <AuthForm onLogin={handleLogin} />
          )}

          {gameState === 'admin' && user?.role === 'admin' && (
            <AdminDashboard 
              users={users}
              questions={quiz.questions}
              onUpdateUsers={setUsers}
              onUpdateQuestions={(newQuestions) => setQuiz({...quiz, questions: newQuestions})}
              onBack={() => setGameState('dashboard')}
            />
          )}

          {gameState === 'dashboard' && (
            <UserDashboard user={user} />
          )}

          {gameState === 'my-quizzes' && (
            <MyQuizzes />
          )}

          {gameState === 'my-results' && (
            <MyResults />
          )}

          {gameState === 'account' && (
            <UserProfile user={user} onUpdateUser={handleUpdateUser} />
          )}

          {gameState === 'start' && (
            <StartScreen 
              title={quiz.title}
              description={quiz.description}
              totalQuestions={quiz.questions.length}
              onStart={handleStart}
            />
          )}

          {gameState === 'quiz' && (
            <QuizCard 
              key={currentQuestionIndex}
              questionData={quiz.questions[currentQuestionIndex]}
              onAnswer={handleAnswer}
              currentIndex={currentQuestionIndex}
              totalQuestions={quiz.questions.length}
            />
          )}

          {gameState === 'results' && (
            <ResultsScreen 
              quizData={quiz}
              results={results}
              onRestart={handleRestart}
            />
          )}
        </div>

        <footer className="py-8 text-center text-white/20 text-xs font-mono tracking-widest uppercase mt-auto">
          Anti-Gravity Engine v4.0 // Deep Space Quiz System
        </footer>
      </div>
    </div>
  );
}

export default App;
