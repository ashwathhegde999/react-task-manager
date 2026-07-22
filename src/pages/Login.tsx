import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    const success = login(username, password);
    if (success) {
      navigate('/');
    } else {
      setError('Invalid credentials. (Hint: password is "admin")');
      setPassword('');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 text-cyan-50 p-6 font-mono">
      <div className="w-full max-w-sm bg-slate-800 p-8 rounded-xl shadow-2xl border border-slate-700">
        <h2 className="text-2xl font-bold mb-6 text-center text-cyan-400">Facility Login</h2>
        
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm text-slate-400 mb-1">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-slate-900 border border-slate-600 rounded px-4 py-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 transition-colors"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              className="w-full bg-slate-900 border border-slate-600 rounded px-4 py-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 transition-colors"
              required
            />
          </div>
          
          {error && <div className="text-red-400 text-sm text-center font-semibold">{error}</div>}
          {!error && <div className="text-slate-500 text-xs text-center">Hint: Password is "admin"</div>}

          <button
            type="submit"
            className="w-full py-3 bg-cyan-700 hover:bg-cyan-600 text-white font-bold rounded-lg mt-2 transition-all cursor-pointer shadow-lg shadow-cyan-900/50"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
