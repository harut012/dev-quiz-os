import React, { useState } from 'react';

const UserManagement = ({ users, onUpdate }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newStudent, setNewStudent] = useState({ name: '', email: '', details: '' });

  const handleDelete = (id) => {
    onUpdate(users.filter(u => u.id !== id));
  };

  const handleToggleRole = (id) => {
    onUpdate(users.map(u => {
      if (u.id === id) {
        return { ...u, role: u.role === 'admin' ? 'user' : 'admin' };
      }
      return u;
    }));
  };

  const handleAddStudent = (e) => {
    e.preventDefault();
    const studentWithId = {
      ...newStudent,
      id: Date.now(),
      role: 'user',
      history: []
    };
    onUpdate([...users, studentWithId]);
    setNewStudent({ name: '', email: '', details: '' });
    setShowAddForm(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <div>
          <h3 className="text-lg font-bold text-white uppercase tracking-tight italic">Enrollment Registry</h3>
          <p className="text-[10px] text-white/30 font-medium uppercase tracking-widest">Global student database</p>
        </div>
        <button 
          onClick={() => setShowAddForm(!showAddForm)}
          className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${showAddForm ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20'}`}
        >
          {showAddForm ? 'Reset Action' : 'Enroll New Identity'}
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleAddStudent} className="bg-white/[0.02] border border-white/5 p-8 rounded-[32px] space-y-6 animate-in fade-in slide-in-from-top-4 duration-500 relative overflow-hidden">
          <div className="absolute top-0 right-10 w-24 h-24 bg-indigo-500/5 blur-3xl rounded-full" />
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-white/20 pl-1 font-mono">Full Name</label>
              <input 
                type="text"
                required
                value={newStudent.name}
                onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
                className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-indigo-500 transition-all font-medium"
                placeholder="Ex: John Citizen"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-white/20 pl-1 font-mono">Email Endpoint</label>
              <input 
                type="email"
                required
                value={newStudent.email}
                onChange={(e) => setNewStudent({...newStudent, email: e.target.value})}
                className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-indigo-500 transition-all font-medium"
                placeholder="Ex: student@school.com"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-white/20 pl-1 font-mono">Academic Class / Section</label>
            <input 
              type="text"
              required
              value={newStudent.details}
              onChange={(e) => setNewStudent({...newStudent, details: e.target.value})}
              className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-indigo-500 transition-all font-medium"
              placeholder="Ex: CS-2024-B"
            />
          </div>
          <button type="submit" className="w-full py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-[11px] font-black uppercase tracking-[0.2em] shadow-2xl shadow-indigo-600/30 transition-all active:scale-[0.98]">
            Authorize Enrollment
          </button>
        </form>
      )}

      <div className="grid gap-4">
        {users.map((eachUser) => (
          <div key={eachUser.id} className="flex items-center justify-between p-5 rounded-[24px] bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all group">
            <div className="flex items-center gap-5">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm relative overflow-hidden ${eachUser.role === 'admin' ? 'bg-indigo-600/20 text-indigo-100 border border-indigo-500/20' : 'bg-emerald-600/20 text-emerald-100 border border-emerald-500/20'}`}>
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-white/5" />
                {eachUser.name.charAt(0)}
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-3">
                   <p className="font-bold text-base text-white">{eachUser.name}</p>
                   {eachUser.role === 'admin' && <span className="text-[8px] font-black bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded-sm border border-indigo-500/20 uppercase tracking-widest">FACULTY</span>}
                </div>
                <div className="flex items-center gap-4">
                   <p className="text-[10px] text-white/20 font-mono tracking-tighter">{eachUser.email}</p>
                   {eachUser.details && <p className="text-[10px] text-white/40 uppercase font-black tracking-widest">• {eachUser.details}</p>}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button 
                onClick={() => handleToggleRole(eachUser.id)}
                className="px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest bg-white/5 border border-white/5 text-white/30 hover:text-white hover:bg-white/10 transition-all"
              >
                Access Lvl
              </button>
              <button 
                onClick={() => handleDelete(eachUser.id)}
                className="p-2.5 rounded-xl text-rose-500/20 hover:text-rose-500 hover:bg-rose-500/10 transition-all"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserManagement;
