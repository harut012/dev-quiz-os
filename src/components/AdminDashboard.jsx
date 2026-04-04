import React, { useState } from 'react';
import UserManagement from './admin/UserManagement';
import QuizManagement from './admin/QuizManagement';

const AdminDashboard = ({ users, questions, onUpdateQuestions, onUpdateUsers }) => {
  const [activeTab, setActiveTab] = useState('questions'); // 'questions', 'users'

  return (
    <div className="flex flex-col w-full max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="glass-card p-8 md:p-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[100px] mix-blend-screen pointer-events-none rounded-full" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-500/10 text-red-400 text-[10px] font-bold uppercase tracking-widest rounded-full border border-red-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-[pulse_2s_ease-in-out_infinite]" />
              Root Access Valid
            </div>
            <h1 className="text-4xl font-black tracking-tight text-white">
              Control Center
            </h1>
            <p className="text-white/40 text-sm font-medium">
              Manage system identity parameters and engine configuration.
            </p>
          </div>
          
          <div className="flex bg-white/5 p-1.5 rounded-2xl border border-white/5 backdrop-blur-md">
            <button 
              onClick={() => setActiveTab('questions')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'questions' ? 'bg-white/10 text-white shadow-lg' : 'text-white/40 hover:text-white hover:bg-white/5'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
              </svg>
              Quiz Data
            </button>
            <button 
              onClick={() => setActiveTab('users')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'users' ? 'bg-white/10 text-white shadow-lg' : 'text-white/40 hover:text-white hover:bg-white/5'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              User Registry
            </button>
          </div>
        </div>
      </div>

      <div className="glass-card p-6 md:p-8 min-h-[60vh]">
        {activeTab === 'questions' ? (
          <QuizManagement 
            questions={questions} 
            onUpdate={onUpdateQuestions} 
          />
        ) : (
          <UserManagement 
            users={users} 
            onUpdate={onUpdateUsers} 
          />
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
