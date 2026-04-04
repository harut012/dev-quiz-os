import React, { useState } from 'react';

const UserProfile = ({ user, onUpdateUser }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user.name);

  const handleSave = () => {
    if (editName.trim() !== '') {
      onUpdateUser({ ...user, name: editName });
      setIsEditing(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="space-y-1 mb-8">
        <h1 className="text-3xl font-black tracking-tight text-white">Account Settings</h1>
        <p className="text-white/40 text-sm font-medium">Manage your system identity and preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Profile Card */}
        <div className="md:col-span-1 space-y-6">
          <div className="glass-card p-6 flex flex-col items-center text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-[50px] mix-blend-screen pointer-events-none rounded-full" />
            
            <div className={`w-24 h-24 rounded-full flex items-center justify-center font-black text-3xl mb-4 relative z-10 ${user.role === 'admin' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' : 'bg-white/10 text-white border border-white/20 shadow-lg shadow-black/20'}`}>
              {user.name.charAt(0).toUpperCase()}
            </div>
            
            <h2 className="text-xl font-bold text-white mb-1 relative z-10">{user.name}</h2>
            <p className="text-sm text-white/50 mb-4 relative z-10">{user.email}</p>
            
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 text-[11px] font-bold uppercase tracking-widest rounded-full border border-white/10 relative z-10">
              <span className={`w-2 h-2 rounded-full ${user.role === 'admin' ? 'bg-amber-400' : 'bg-emerald-400'}`} />
              {user.role} Status
            </div>
          </div>

          <div className="glass-card p-6 space-y-4">
            <h3 className="text-sm font-bold text-white/70 uppercase tracking-widest border-b border-white/5 pb-2">Security Status</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/50">Two-Factor Auth</span>
                <span className="text-emerald-400 font-bold">Enabled</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/50">Active Sessions</span>
                <span className="text-white font-bold">1</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/50">API Access</span>
                <span className="text-white/30 font-bold">Restricted</span>
              </div>
            </div>
          </div>
        </div>

        {/* Identity Form */}
        <div className="md:col-span-2 space-y-6">
          <div className="glass-card p-6 md:p-8 relative">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-white">System Identity</h3>
              {!isEditing ? (
                <button 
                  onClick={() => setIsEditing(true)}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold transition-all text-white/70 hover:text-white"
                >
                  Edit Profile
                </button>
              ) : (
                <div className="flex gap-2">
                  <button 
                    onClick={() => {
                      setEditName(user.name);
                      setIsEditing(false);
                    }}
                    className="px-4 py-2 bg-transparent hover:bg-white/5 rounded-xl text-xs font-bold transition-all text-white/50 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleSave}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-bold transition-all text-white shadow-lg shadow-indigo-500/20"
                  >
                    Save Changes
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-white/40 uppercase tracking-widest pl-1">Display Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium"
                    placeholder="Enter your display name"
                  />
                ) : (
                  <div className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-white font-medium">
                    {user.name}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-bold text-white/40 uppercase tracking-widest pl-1">Primary Email</label>
                <div className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-white/50 font-medium cursor-not-allowed">
                  {user.email}
                  <span className="float-right text-[10px] uppercase tracking-widest text-emerald-400/70 border border-emerald-400/20 rounded px-2 py-0.5 mt-0.5">Verified</span>
                </div>
              </div>
              
              <div className="space-y-2">
                 <label className="text-[11px] font-bold text-white/40 uppercase tracking-widest pl-1">System Node ID</label>
                 <div className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-white/30 font-mono text-sm cursor-not-allowed">
                   {user.id || 'N/A'}
                 </div>
              </div>
            </div>
          </div>
          
          <div className="glass-card p-6 md:p-8 border-rose-500/20 bg-rose-500/5">
             <h3 className="text-lg font-bold text-rose-400 mb-2">Danger Zone</h3>
             <p className="text-xs text-white/40 mb-6">Irreversible actions regarding your system identity.</p>
             <button className="px-6 py-3 border border-rose-500/30 text-rose-400 hover:bg-rose-500/10 font-bold text-sm rounded-xl transition-all">
                Terminate Account
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
