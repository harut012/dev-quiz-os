import React, { useState } from 'react';

const AuthForm = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState(() => {
    return localStorage.getItem('dev_quiz_last_email') || '';
  });
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user'); // 'user' or 'admin'
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate authentication
    if (email && password) {
      localStorage.setItem('dev_quiz_last_email', email);
      onLogin({ 
        email, 
        role: isLogin ? (email === 'admin@devquiz.com' ? 'admin' : 'user') : role,
        name: isLogin ? (email === 'admin@devquiz.com' ? 'Administrator' : 'User') : name
      });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 animate-float w-full">
      <div className="glass-card p-8 md:p-12 max-w-md w-full space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-black tracking-tight bg-gradient-to-br from-white to-white/40 bg-clip-text text-transparent">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-sm text-white/40">
            {isLogin 
              ? 'Enter your credentials to access the quiz engine.' 
              : 'Join the next generation of developer assessment.'}
          </p>
          {isLogin && <p className="text-[10px] text-white/20 font-mono italic">Tip: use teacher@school.com for portal access</p>}
        </div>

          {!isLogin ? (
            <div className="bg-indigo-500/10 border border-indigo-500/20 p-6 rounded-3xl text-center space-y-4">
              <div className="w-12 h-12 bg-indigo-500/20 rounded-full flex items-center justify-center mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white">Registration Locked</h3>
              <p className="text-sm text-white/40 leading-relaxed">
                Student accounts must be registered by a teacher. Please contact your instructor to receive your login credentials.
              </p>
              <button 
                type="button"
                onClick={() => setIsLogin(true)}
                className="text-indigo-400 text-sm font-bold hover:underline"
              >
                Return to Login
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-white/30 mb-2 ml-1">
                    Email Address
                  </label>
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@school.com"
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-white/30 mb-2 ml-1">
                    Password
                  </label>
                  <input 
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="form-input"
                  />
                </div>
              </div>

              <button type="submit" className="btn-primary w-full group">
                <span>Enter Portal</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </form>
          )}

          <div className="text-center pt-4 border-t border-white/5">
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="auth-toggle"
            >
              {isLogin 
                ? "Don't have an account? Sign Up" 
                : "Back to Login"}
            </button>
          </div>
      </div>
    </div>
  );
};

export default AuthForm;
