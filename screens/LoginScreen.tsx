
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PawPrint, Mail, Lock, ArrowRight, Loader2, Info } from 'lucide-react';
import { User } from '../types';

interface LoginScreenProps {
  onLogin: (user: User) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loginWithCredentials(email, password);
  };

  const loginWithCredentials = (emailInput: string, passwordInput: string) => {
    setLoading(true);
    setError('');

    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem('rescue_paw_users') || '[]');
      const user = users.find((u: any) => u.email === emailInput && u.password === passwordInput);

      if (user) {
        onLogin(user);
        navigate('/');
      } else {
        setError('Invalid credentials. Check the demo list below.');
        setLoading(false);
      }
    }, 800);
  };

  const demoAccounts = [
    { role: 'Citizen', email: 'citizen@demo.com' },
    { role: 'Volunteer', email: 'volunteer@demo.com' },
    { role: 'NGO', email: 'ngo@demo.com' },
    { role: 'Vet', email: 'vet@demo.com' },
  ];

  return (
    <div className="min-h-screen bg-white p-8 flex flex-col justify-center animate-in fade-in duration-500 overflow-y-auto">
      <div className="mb-10 text-center">
        <div className="inline-flex p-4 bg-emerald-600 rounded-3xl mb-6 shadow-xl shadow-emerald-100">
          <PawPrint className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight italic">REScue <span className="text-emerald-600">Paw</span></h1>
        <p className="text-gray-500 mt-2 font-medium">Empowering local heroes to save street lives.</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-4">
        {error && (
          <div className="p-3 bg-red-50 text-red-600 text-xs font-bold rounded-xl border border-red-100 flex items-center gap-2">
            <Info className="w-4 h-4 shrink-0" /> {error}
          </div>
        )}

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-gray-400 uppercase ml-1 tracking-widest">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-4 focus:ring-emerald-500/20 outline-none transition-all font-medium"
              placeholder="e.g. hero@rescue.com"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-gray-400 uppercase ml-1 tracking-widest">Password</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-4 focus:ring-emerald-500/20 outline-none transition-all font-medium"
              placeholder="••••••••"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-600 text-white font-800 py-4 rounded-[2rem] shadow-2xl shadow-emerald-100 flex items-center justify-center gap-2 mt-4 active:scale-95 transition-transform disabled:bg-gray-200 disabled:shadow-none"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
            <>
              Sign In <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </form>

      <div className="mt-8 text-center">
        <p className="text-sm text-gray-500 font-medium">
          New to the mission?{' '}
          <Link to="/register" className="text-emerald-600 font-800 hover:underline">
            Register now
          </Link>
        </p>
      </div>

      <div className="mt-12">
        <div className="p-5 bg-gray-50 rounded-[2rem] border border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1.5 bg-white rounded-lg border border-gray-200">
              <Info className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Demo Access (Hackathon Only)</p>
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            {demoAccounts.map((acc) => (
              <button
                key={acc.role}
                onClick={() => {
                  setEmail(acc.email);
                  setPassword('123456');
                  loginWithCredentials(acc.email, '123456');
                }}
                className="bg-white border border-gray-100 p-2.5 rounded-2xl text-left hover:border-emerald-200 transition-all active:scale-95 group shadow-sm"
              >
                <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-tighter">{acc.role}</div>
                <div className="text-[11px] text-gray-400 font-medium truncate group-hover:text-gray-900">{acc.email}</div>
              </button>
            ))}
          </div>
          <p className="text-[9px] text-gray-400 mt-4 text-center italic font-medium">Tap any card to auto-login as that role</p>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
