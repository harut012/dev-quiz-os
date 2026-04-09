import React, { useState } from 'react';

const UserProfile = ({ user, onUpdateUser, onBack }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const isAdmin = user.role === 'admin';
  const [formData, setFormData] = useState({
    name: user.name,
    details: user.details || '',
    department: user.department || ''
  });

  // Keep form in sync with prop updates
  React.useEffect(() => {
    setFormData({
      name: user.name,
      details: user.details || '',
      department: user.department || ''
    });
  }, [user]);

  const handleSave = () => {
    if (formData.name.trim() !== '') {
      onUpdateUser({ ...user, ...formData });
      setIsEditing(false);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className={`text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-sm ${isAdmin ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'}`}>
              Official {isAdmin ? 'Faculty' : 'Student'} Profile
            </span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-white uppercase italic">System Identity</h1>
          <p className="text-white/30 text-sm font-medium mt-1">Manage your administrative credentials and institutional verification.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* --- Identity Card --- */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-card p-8 flex flex-col items-center text-center relative overflow-hidden bg-[#0A0A0A] ring-1 ring-white/10 group">
            {/* Background Accent */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-600/10 blur-[80px] rounded-full pointer-events-none group-hover:bg-indigo-500/20 transition-all duration-700" />
            
            <div className={`w-32 h-32 rounded-3xl flex items-center justify-center font-black text-4xl mb-6 relative z-10 border-2 rotate-3 group-hover:rotate-0 transition-transform duration-500 ${isAdmin ? 'bg-indigo-600/20 border-indigo-500/40 text-indigo-100 shadow-2xl shadow-indigo-600/20' : 'bg-emerald-600/20 border-emerald-500/40 text-emerald-100 shadow-2xl shadow-emerald-600/20'}`}>
              {user.name.charAt(0).toUpperCase()}
            </div>
            
            <h2 className="text-2xl font-black text-white mb-1 relative z-10 tracking-tight leading-none uppercase italic">{user.name}</h2>
            <p className="text-[11px] font-bold text-white/30 uppercase tracking-[0.25em] mb-6 relative z-10">{isAdmin ? 'Staff ID: ' : 'Student ID: '}{user.id || 'ACAD-2024-X'}</p>
            
            <div className="w-full space-y-3 relative z-10">
               <div className="py-2.5 px-4 rounded-xl bg-white/5 border border-white/5 text-[11px] font-bold text-white/50 uppercase tracking-widest flex justify-between items-center">
                  <span>Verification</span>
                  <span className={isSaved ? "text-indigo-400 animate-pulse" : "text-emerald-400"}>
                    {isSaved ? "Propagating Changes..." : "Cleared"}
                  </span>
               </div>
               {isSaved && (
                 <div className="py-2 px-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-black text-indigo-400 uppercase tracking-widest text-center animate-in zoom-in-95 duration-300">
                    Database Record Updated
                 </div>
               )}
               <div className="py-2.5 px-4 rounded-xl bg-white/5 border border-white/5 text-[11px] font-bold text-white/50 uppercase tracking-widest flex justify-between items-center">
                  <span>Login Node</span>
                  <span className="text-indigo-400 font-mono">NODE-01</span>
               </div>
            </div>
          </div>

          <div className="glass-card p-6 bg-[#0A0A0A] border-l-4 border-l-indigo-500">
            <h3 className="text-xs font-black text-white/40 uppercase tracking-widest mb-3">Institutional Access</h3>
            <div className="flex flex-wrap gap-2">
               {['Curriculum Editor', 'Analytics Room', 'Roster Access', 'Gradebook'].filter((_, i) => isAdmin || i === 3).map(p => (
                 <span key={p} className="text-[9px] font-bold px-2 py-1 bg-white/5 rounded border border-white/10 text-white/40 whitespace-nowrap">{p}</span>
               ))}
            </div>
          </div>
        </div>

        {/* --- Form Section --- */}
        <div className="lg:col-span-8 space-y-6">
          <div className="glass-card p-8 md:p-10 relative bg-[#0A0A0A] ring-1 ring-white/10">
            <div className="flex items-center justify-between mb-10 border-b border-white/5 pb-6">
              <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                 </div>
                 <h3 className="text-lg font-bold text-white uppercase tracking-widest">Metadata Configuration</h3>
              </div>
              {!isEditing ? (
                <button 
                  onClick={() => setIsEditing(true)}
                  className="px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all text-white/70 hover:text-white"
                >
                  Modify Credentials
                </button>
              ) : (
                <div className="flex gap-2">
                  <button 
                    onClick={() => {
                      setFormData({ name: user.name, details: user.details || '', department: user.department || '' });
                      setIsEditing(false);
                    }}
                    className="px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all text-white/30 hover:text-white"
                  >
                    Discard
                  </button>
                  <button 
                    onClick={handleSave}
                    className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all text-white shadow-xl shadow-indigo-500/20"
                  >
                    Apply Changes
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] pl-1 font-mono">Full Legal Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-indigo-500 transition-all font-medium text-sm"
                  />
                ) : (
                  <div className="w-full bg-white/5 border border-white/5 rounded-2xl px-5 py-4 text-white font-bold text-sm">
                    {user.name}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] pl-1 font-mono">Academic Department</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-indigo-500 transition-all font-medium text-sm"
                  />
                ) : (
                  <div className="w-full bg-white/5 border border-white/5 rounded-2xl px-5 py-4 text-white/60 font-medium text-sm">
                    {formData.department}
                  </div>
                )}
              </div>

              <div className="space-y-2 md:col-span-2">
                <label className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] pl-1 font-mono">Primary Role / Position</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-white/20 focus:outline-none focus:border-indigo-500 transition-all font-medium text-sm"
                    placeholder="e.g. Lead Developer Instructor"
                  />
                ) : (
                  <div className="w-full bg-white/5 border border-white/5 rounded-2xl px-5 py-4 text-white/50 font-medium text-sm">
                    {formData.details}
                  </div>
                )}
              </div>

              <div className="space-y-2 md:col-span-2 opacity-50 bg-white/5 p-6 rounded-2xl border border-dashed border-white/10">
                <div className="flex items-center justify-between mb-1">
                   <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] font-mono italic underline">Authentication Endpoint (Secure)</label>
                   <span className="text-[9px] text-emerald-400 font-bold uppercase tracking-widest border border-emerald-400/20 px-2 rounded-sm bg-emerald-400/5">Verified SSL</span>
                </div>
                <div className="text-white/60 font-mono text-xs tracking-tighter">
                  {user.email}
                </div>
              </div>
            </div>
          </div>
          
          <div className="glass-card p-6 md:p-8 border-rose-500/10 bg-rose-500/5 flex items-center justify-between gap-6">
             <div>
                <h3 className="text-sm font-black text-rose-400 uppercase tracking-widest mb-1">System Termination</h3>
                <p className="text-[11px] text-white/30 leading-relaxed font-medium">Deactivation requires director-level approval. Your request will be logged.</p>
             </div>
             <button className="px-5 py-3 border border-rose-500/20 text-rose-400 hover:bg-rose-500/10 font-black text-[10px] uppercase tracking-[0.15em] rounded-xl transition-all whitespace-nowrap">
                Flag Deletion
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
