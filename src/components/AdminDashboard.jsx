import React, { useState } from 'react';
import UserManagement from './admin/UserManagement';
import QuizManagement from './admin/QuizManagement';

const AdminDashboard = ({ users, quizzes, onUpdateQuizzes, onUpdateUsers }) => {
  const [activeTab, setActiveTab] = useState('quizzes'); // 'quizzes', 'users', 'results'
  const [editingQuizId, setEditingQuizId] = useState(null);

  const handleAddQuiz = () => {
    const newQuiz = {
      id: Date.now(),
      title: 'New Quiz',
      subject: 'Unassigned',
      description: 'Enter quiz description...',
      questions: []
    };
    onUpdateQuizzes([...quizzes, newQuiz]);
    setEditingQuizId(newQuiz.id);
  };

  const handleUpdateCurrentQuiz = (updatedQuestions) => {
    const updatedQuizzes = quizzes.map(q => 
      q.id === editingQuizId ? { ...q, questions: updatedQuestions } : q
    );
    onUpdateQuizzes(updatedQuizzes);
  };

  const handleDeleteQuiz = (id) => {
    if (confirm('Are you sure you want to delete this quiz?')) {
      onUpdateQuizzes(quizzes.filter(q => q.id !== id));
      if (editingQuizId === id) setEditingQuizId(null);
    }
  };

  const activeQuiz = quizzes.find(q => q.id === editingQuizId);

  return (
    <div className="w-full space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700 pb-20">
      
      {/* --- High Density Header --- */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/5 pb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-sm border border-indigo-500/20">Portal Configuration</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-white uppercase italic">Teacher Dashboard</h1>
          <p className="text-white/30 text-sm font-medium mt-1">Manage quizzes and track student progress from a central command center.</p>
        </div>

        <div className="flex bg-white/5 p-1.5 rounded-2xl border border-white/10 backdrop-blur-xl shrink-0">
          {[
            { id: 'quizzes', label: 'Quizzes', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
            { id: 'users', label: 'Student List', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' }
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setEditingQuizId(null); }}
              className={`flex items-center gap-3 px-6 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all ${activeTab === tab.id && !editingQuizId ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20' : 'text-white/40 hover:text-white hover:bg-white/5'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tab.icon} />
              </svg>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-card p-6 md:p-10 min-h-[60vh] bg-[#0A0A0A] ring-1 ring-white/10 relative overflow-hidden">
        {/* Subtle Decorative Gradient */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />

        {editingQuizId ? (
          <div className="space-y-10 animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="flex items-center justify-between border-b border-white/5 pb-8">
              <button 
                onClick={() => setEditingQuizId(null)}
                className="group flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-white/30 hover:text-white transition-all"
              >
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                </div>
                Back to Quizzes
              </button>
              <div className="text-center">
                <input 
                  type="text" 
                  value={activeQuiz?.title}
                  onChange={(e) => onUpdateQuizzes(quizzes.map(q => q.id === editingQuizId ? { ...q, title: e.target.value } : q))}
                  className="bg-transparent text-2xl font-black text-center focus:outline-none focus:border-b-2 border-indigo-500 min-w-[300px] uppercase italic tracking-tight"
                />
                <div className="flex items-center justify-center gap-2 mt-2">
                   <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                   <p className="text-[10px] text-white/20 uppercase tracking-[0.2em] font-mono">Module Content Architect</p>
                </div>
              </div>
              <div className="w-32" /> 
            </div>

            <QuizManagement 
              questions={activeQuiz?.questions || []} 
              onUpdate={handleUpdateCurrentQuiz} 
            />
          </div>
        ) : (
          <div className="animate-in fade-in duration-500">
            {activeTab === 'quizzes' && (
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-black text-white uppercase tracking-tight italic">Active Curriculum</h3>
                    <p className="text-xs text-white/30 font-medium">Click to modify module structures and grading parameters.</p>
                  </div>
                  <button 
                    onClick={handleAddQuiz}
                    className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[10px] font-black uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center gap-3 group"
                  >
                    <div className="w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center group-hover:bg-indigo-500 transition-colors">
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-indigo-400 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
                       </svg>
                    </div>
                    Create New Quiz
                  </button>
                </div>

                <div className="grid gap-4">
                  {quizzes.map(quiz => (
                    <div key={quiz.id} className="flex items-center justify-between p-6 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-white/10 transition-all group relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <span className="text-[9px] font-black text-indigo-400 px-2 py-0.5 bg-indigo-500/10 rounded-sm border border-indigo-500/20 uppercase tracking-widest">{quiz.subject}</span>
                          <h4 className="font-bold text-lg text-white group-hover:text-indigo-300 transition-colors">{quiz.title}</h4>
                        </div>
                        <p className="text-xs text-white/30 font-medium leading-relaxed max-w-xl">{quiz.description}</p>
                        <div className="flex items-center gap-6 mt-4">
                           <div className="flex items-center gap-2">
                              <div className="w-1 h-1 rounded-full bg-white/20" />
                              <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">{quiz.questions.length} Items</span>
                           </div>
                           <div className="flex items-center gap-2">
                              <div className="w-1 h-1 rounded-full bg-white/20" />
                              <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Mastery Required</span>
                           </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => setEditingQuizId(quiz.id)}
                          className="px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest bg-white/5 border border-white/10 hover:bg-white/10 hover:border-indigo-500/40 transition-all text-white/60 hover:text-white"
                        >
                          Configure
                        </button>
                        <button 
                          onClick={() => handleDeleteQuiz(quiz.id)}
                          className="p-3 rounded-xl text-rose-500/20 hover:text-rose-500 hover:bg-rose-500/10 transition-all opacity-0 group-hover:opacity-100 scale-90 hover:scale-100"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="space-y-8">
                 <div>
                    <h3 className="text-xl font-black text-white uppercase tracking-tight italic">Institutional Roster</h3>
                    <p className="text-xs text-white/30 font-medium">Verify enrollments and monitor individual student credentials.</p>
                 </div>
                 <UserManagement users={users} onUpdate={onUpdateUsers} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
