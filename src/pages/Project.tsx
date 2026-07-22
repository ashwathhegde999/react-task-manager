import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';

interface AntiGravTask {
  id: string;
  title: string;
  equipment: 'Hover-Boots' | 'Levitation-Pod' | 'Grav-Belt';
  status: 'Pending Calibration' | 'In-Flight' | 'Secured';
  priority: 'Low' | 'Critical';
}

const EQUIPMENT_OPTIONS = ['Hover-Boots', 'Levitation-Pod', 'Grav-Belt'] as const;
const PRIORITY_OPTIONS = ['Low', 'Critical'] as const;

export default function Project() {
  const { id } = useParams();
  const [tasks, setTasks] = useState<AntiGravTask[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskEq, setNewTaskEq] = useState<AntiGravTask['equipment']>('Hover-Boots');
  const [newTaskPri, setNewTaskPri] = useState<AntiGravTask['priority']>('Low');

  // If this is a different project, we just show a placeholder for now
  if (id !== 'antigrav') {
    return (
      <div className="min-h-screen bg-slate-900 text-cyan-50 p-6 md:p-12 font-mono flex flex-col items-center justify-center">
        <h1 className="text-4xl font-black text-red-500 animate-pulse uppercase tracking-widest mb-4">ACCESS RESTRICTED</h1>
        <p className="text-slate-400 mb-8">This project module is currently offline or classified.</p>
        <Link to="/" className="px-6 py-2 border border-cyan-500 text-cyan-400 hover:bg-cyan-950 uppercase tracking-widest rounded transition-all">Return to Hub</Link>
      </div>
    );
  }

  const addTask = (e: FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask: AntiGravTask = {
      id: crypto.randomUUID(),
      title: newTaskTitle,
      equipment: newTaskEq,
      status: 'Pending Calibration',
      priority: newTaskPri,
    };
    setTasks([...tasks, newTask]);
    setNewTaskTitle('');
  };

  const advanceStatus = (id: string) => {
    setTasks(tasks.map(task => {
      if (task.id !== id) return task;
      if (task.status === 'Pending Calibration') return { ...task, status: 'In-Flight' };
      if (task.status === 'In-Flight') return { ...task, status: 'Secured' };
      return task;
    }));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-900 text-cyan-50 p-6 md:p-12 font-mono selection:bg-cyan-500/30 overflow-x-hidden relative">
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-slate-900 to-black z-[-1]" />
      <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent shadow-[0_0_15px_#06b6d4] opacity-70"></div>
      
      <header className="mb-12 border-b border-cyan-500/30 pb-6 relative flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-500 drop-shadow-[0_0_10px_rgba(6,182,212,0.8)] mb-3 tracking-widest uppercase text-center md:text-left">
            Antigravity Task Manager
          </h1>
          <p className="text-cyan-400/80 text-sm md:text-base tracking-widest uppercase font-semibold text-center md:text-left">
            Facility Operations & Calibration Tracker // v2.0
          </p>
        </div>
        <Link to="/" className="px-4 py-2 border border-cyan-700 text-cyan-500 hover:bg-cyan-900/50 hover:text-cyan-300 rounded font-bold uppercase text-xs tracking-widest transition-all">
          ← Return to Hub
        </Link>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {/* Form Panel */}
        <div className="xl:col-span-1">
          <div className="bg-slate-900/80 backdrop-blur-md border border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.3)] p-6 rounded-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-cyan-300 opacity-50 transform translate-x-4 -translate-y-4 pointer-events-none"></div>
            
            <h2 className="text-xl font-bold mb-6 text-cyan-300 uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
              Log New Task
            </h2>
            
            <form onSubmit={addTask} className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-cyan-500 mb-2 uppercase tracking-wider">Task Title</label>
                <input
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="e.g. ALTITUDE TEST"
                  className="w-full bg-slate-950 border border-cyan-800 rounded px-4 py-3 text-cyan-100 placeholder-cyan-800/50 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(6,182,212,0.5)] transition-all uppercase text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-cyan-500 mb-2 uppercase tracking-wider">Equipment</label>
                <select
                  value={newTaskEq}
                  onChange={(e) => setNewTaskEq(e.target.value as any)}
                  className="w-full bg-slate-950 border border-cyan-800 rounded px-4 py-3 text-cyan-100 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(6,182,212,0.5)] transition-all appearance-none uppercase text-sm cursor-pointer"
                >
                  {EQUIPMENT_OPTIONS.map(eq => <option key={eq} value={eq}>{eq}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-cyan-500 mb-2 uppercase tracking-wider">Priority</label>
                <select
                  value={newTaskPri}
                  onChange={(e) => setNewTaskPri(e.target.value as any)}
                  className="w-full bg-slate-950 border border-cyan-800 rounded px-4 py-3 text-cyan-100 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(6,182,212,0.5)] transition-all appearance-none uppercase text-sm cursor-pointer"
                >
                  {PRIORITY_OPTIONS.map(pri => <option key={pri} value={pri}>{pri}</option>)}
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-3 px-4 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded shadow-[0_0_15px_rgba(147,51,234,0.6)] hover:shadow-[0_0_25px_rgba(168,85,247,0.8)] border border-purple-400 transition-all active:scale-95 uppercase tracking-widest text-sm cursor-pointer mt-4 flex justify-center items-center gap-2"
              >
                Deploy Task
              </button>
            </form>
          </div>
        </div>

        {/* Tasks Grid */}
        <div className="xl:col-span-3">
          {tasks.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-cyan-800 bg-slate-900/50 border border-cyan-900 border-dashed rounded-lg p-12 shadow-[inset_0_0_20px_rgba(6,182,212,0.05)]">
              <svg className="w-16 h-16 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
              </svg>
              <p className="text-xl font-bold uppercase tracking-widest">No Active Data Cards</p>
              <p className="text-sm mt-2 uppercase tracking-wider text-cyan-900/70">Awaiting facility input...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {tasks.map(task => (
                <div
                  key={task.id}
                  className="group bg-slate-900/60 backdrop-blur-sm border border-cyan-700/50 rounded-lg p-5 hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all flex flex-col justify-between relative overflow-hidden"
                >
                  {/* Decorative Sci-Fi corner */}
                  <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                  <div className="mb-4">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg font-bold text-cyan-100 uppercase tracking-wider break-words pr-2">
                        {task.title}
                      </h3>
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="text-cyan-800 hover:text-red-500 hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.8)] transition-all cursor-pointer flex-shrink-0"
                        title="Purge Data"
                      >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>

                    <div className="space-y-3">
                      {/* Priority Badge */}
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-cyan-600 uppercase font-bold w-20">Priority:</span>
                        {task.priority === 'Critical' ? (
                          <span className="px-2.5 py-0.5 bg-red-950/80 border border-red-500 text-red-400 text-xs font-black uppercase tracking-widest shadow-[0_0_10px_rgba(239,68,68,0.6)] animate-pulse rounded-sm">
                            Critical
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 bg-slate-900 border border-cyan-800 text-cyan-500 text-xs font-bold uppercase tracking-widest rounded-sm">
                            Low
                          </span>
                        )}
                      </div>

                      {/* Equipment Badge */}
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-cyan-600 uppercase font-bold w-20">Hardware:</span>
                        <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider">
                          [{task.equipment}]
                        </span>
                      </div>

                      {/* Status Badge */}
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-cyan-600 uppercase font-bold w-20">Status:</span>
                        <span className={`px-2.5 py-0.5 text-xs font-black uppercase tracking-widest border rounded-sm ${
                          task.status === 'Secured' 
                            ? 'bg-green-950/80 border-green-400 text-green-400 shadow-[0_0_10px_rgba(74,222,128,0.6)]' 
                            : task.status === 'In-Flight'
                            ? 'bg-blue-950/80 border-blue-400 text-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.5)]'
                            : 'bg-yellow-950/80 border-yellow-500 text-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.4)]'
                        }`}>
                          {task.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-cyan-900/50 flex justify-end">
                    {task.status !== 'Secured' ? (
                      <button
                        onClick={() => advanceStatus(task.id)}
                        className="w-full px-4 py-2 bg-slate-900 hover:bg-cyan-950 text-cyan-400 border border-cyan-600 hover:border-cyan-400 hover:shadow-[0_0_12px_rgba(6,182,212,0.5)] rounded font-bold uppercase text-xs tracking-widest transition-all cursor-pointer"
                      >
                        Initiate Sequence 
                        {task.status === 'Pending Calibration' ? ' (In-Flight)' : ' (Secured)'}
                      </button>
                    ) : (
                      <div className="w-full px-4 py-2 bg-green-950/30 border border-green-900/50 text-green-500 rounded font-bold uppercase text-xs tracking-widest text-center">
                        Operation Complete
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
