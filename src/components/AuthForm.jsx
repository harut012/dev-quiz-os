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
          {isLogin && <p className="text-[10px] text-white/20 font-mono italic">Tip: use admin@devquiz.com for admin access</p>}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-xs font-mono uppercase tracking-widest text-white/30 mb-2 ml-1">
                  Full Name
                </label>
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="form-input"
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-mono uppercase tracking-widest text-white/30 mb-2 ml-1">
                Email Address
              </label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="commander@deepspace.com"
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

            {!isLogin && (
              <div>
                <label className="block text-xs font-mono uppercase tracking-widest text-white/30 mb-2 ml-1">
                  Account Role
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    type="button"
                    onClick={() => setRole('user')}
                    className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all ${role === 'user' ? 'bg-indigo-600/20 border-indigo-500 text-indigo-400' : 'bg-white/5 border-white/10 text-white/40'}`}
                  >
                    User
                  </button>
                  <button 
                    type="button"
                    onClick={() => setRole('admin')}
                    className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all ${role === 'admin' ? 'bg-indigo-600/20 border-indigo-500 text-indigo-400' : 'bg-white/5 border-white/10 text-white/40'}`}
                  >
                    Admin
                  </button>
                </div>
              </div>
            )}
          </div>

          <button type="submit" className="btn-primary w-full group">
            <span>{isLogin ? 'Access System' : 'Initialize Profile'}</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </form>

        <div className="text-center pt-4 border-t border-white/5">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="auth-toggle"
          >
            {isLogin 
              ? "Don't have an account? Sign Up" 
              : "Already have an account? Log In"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;
