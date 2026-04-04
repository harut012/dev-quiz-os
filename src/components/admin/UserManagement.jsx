import React from 'react';

const UserManagement = ({ users, onUpdate }) => {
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold">Authenticated Personnel</h3>
        <span className="text-xs font-mono text-white/20 bg-white/5 px-3 py-1 rounded-full border border-white/10">
          COUNT: {users.length}
        </span>
      </div>

      <div className="grid gap-4">
        {users.map((user) => (
          <div key={user.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group">
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${user.role === 'admin' ? 'bg-indigo-600 text-white' : 'bg-white/5 text-white/40'}`}>
                {user.name.charAt(0)}
              </div>
              <div>
                <p className="font-bold text-sm">{user.name}</p>
                <p className="text-xs text-white/30 font-mono">{user.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={() => handleToggleRole(user.id)}
                className="px-3 py-1.5 rounded-lg text-xs font-bold border border-white/10 hover:bg-white/10 transition-colors"
              >
                Role: {user.role}
              </button>
              <button 
                onClick={() => handleDelete(user.id)}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-colors"
              >
                Purge
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserManagement;
