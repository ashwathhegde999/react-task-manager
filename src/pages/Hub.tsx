
import { Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export default function Hub() {
  const { logout } = useAuth();

  const projects = [
    { id: 'antigrav', title: 'Antigravity Research', status: 'Active', color: 'cyan' },
    { id: 'teleport', title: 'Quantum Teleportation', status: 'Restricted', color: 'purple' },
    { id: 'fusion', title: 'Cold Fusion Reactor', status: 'Offline', color: 'red' },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-cyan-50 p-6 md:p-12 font-mono relative overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-slate-900 to-black z-[-1]" />
      <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent shadow-[0_0_15px_#06b6d4] opacity-70"></div>
      
      <header className="mb-12 flex flex-col md:flex-row items-center justify-between border-b border-cyan-500/30 pb-6">
        <div>
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-500 drop-shadow-[0_0_10px_rgba(6,182,212,0.8)] mb-2 tracking-widest uppercase">
            Facility Hub
          </h1>
          <p className="text-cyan-500 text-sm tracking-widest uppercase font-bold">
            Select Project Override
          </p>
        </div>
        <button
          onClick={logout}
          className="mt-6 md:mt-0 px-4 py-2 bg-red-950/50 hover:bg-red-900/80 text-red-400 border border-red-800 hover:border-red-500 hover:shadow-[0_0_15px_rgba(239,68,68,0.5)] rounded font-bold uppercase text-xs tracking-widest transition-all cursor-pointer"
        >
          Terminate Session
        </button>
      </header>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((proj) => (
          <Link
            key={proj.id}
            to={`/project/${proj.id}`}
            className={`group bg-slate-900/60 backdrop-blur-md border border-${proj.color}-700/50 p-6 rounded-lg hover:border-${proj.color}-400 hover:shadow-[0_0_20px_rgba(var(--tw-color-${proj.color}-500),0.4)] transition-all block relative overflow-hidden`}
            style={proj.status === 'Offline' ? { pointerEvents: 'none', opacity: 0.5 } : {}}
          >
            <div className={`absolute top-0 right-0 w-8 h-8 border-t border-r border-${proj.color}-500 opacity-0 group-hover:opacity-100 transition-opacity`}></div>
            <h2 className="text-xl font-bold mb-4 text-slate-100 uppercase tracking-widest">{proj.title}</h2>
            
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 uppercase font-bold">Status:</span>
              <span className={`px-2 py-0.5 text-xs font-black uppercase tracking-widest border rounded-sm ${
                proj.status === 'Active' ? 'bg-cyan-950/80 border-cyan-500 text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.5)]' :
                proj.status === 'Restricted' ? 'bg-purple-950/80 border-purple-500 text-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.5)]' :
                'bg-red-950/80 border-red-500 text-red-400 shadow-[0_0_10px_rgba(239,68,68,0.5)]'
              }`}>
                {proj.status}
              </span>
            </div>
            
            <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-slate-500 font-bold tracking-widest uppercase">
              // SYS.ID: {proj.id.toUpperCase()}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
