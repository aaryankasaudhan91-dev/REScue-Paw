
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Mail, Lock, User as UserIcon, ShieldCheck, ArrowRight, Loader2, Building, HeartHandshake, Shield } from 'lucide-react';
import { User, UserRole } from '../types';

interface RegisterScreenProps {
  onRegister: (user: User) => void;
}

const RegisterScreen: React.FC<RegisterScreenProps> = ({ onRegister }) => {
  const navigate = useNavigate();
  const [role, setRole] = useState<UserRole>('CITIZEN');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [org, setOrg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        name,
        email,
        role,
        organization: (role === 'NGO' || role === 'VET') ? org : undefined
      };

      const existingUsers = JSON.parse(localStorage.getItem('rescue_paw_users') || '[]');
      const updatedUsers = [...existingUsers, { ...newUser, password }];
      localStorage.setItem('rescue_paw_users', JSON.stringify(updatedUsers));

      onRegister(newUser);
      navigate('/');
    }, 1200);
  };

  const roles = [
    { id: 'CITIZEN', icon: UserIcon, label: 'Reporter' },
    { id: 'VOLUNTEER', icon: HeartHandshake, label: 'Volunteer' },
    { id: 'NGO', icon: Building, label: 'NGO' },
    { id: 'VET', icon: ShieldCheck, label: 'Vet/Clinic' }
  ];

  return (
    <div className="min-h-screen bg-white p-8 flex flex-col animate-in slide-in-from-right-4 duration-500 overflow-y-auto">
      <div className="mb-8 mt-4">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Join the Mission</h1>
        <p className="text-gray-500 mt-2 font-medium">Be a hero for street animals in your city.</p>
      </div>

      <div className="mb-8">
        <label className="text-[10px] font-bold text-gray-400 uppercase mb-4 block tracking-widest">Select your role</label>
        <div className="grid grid-cols-2 gap-3">
          {roles.map((r) => {
            const Icon = r.icon;
            const isSelected = role === r.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setRole(r.id as UserRole)}
                className={`py-4 px-2 rounded-3xl border-2 transition-all flex flex-col items-center gap-2 active:scale-95 ${
                  isSelected 
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-xl shadow-emerald-100' 
                    : 'bg-white text-gray-400 border-gray-50 hover:border-emerald-100'
                }`}
              >
                <Icon className={`w-6 h-6 ${isSelected ? 'text-white' : 'text-gray-300'}`} />
                <span className="text-[11px] font-800 uppercase tracking-tighter">{r.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleRegister} className="space-y-5">
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-gray-400 uppercase ml-1 tracking-widest">Full Name</label>
          <div className="relative">
            <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-4 focus:ring-emerald-50 outline-none transition-all font-medium"
              placeholder="e.g. Alex Johnson"
            />
          </div>
        </div>

        {(role === 'NGO' || role === 'VET') && (
          <div className="space-y-1 animate-in slide-in-from-top-2 duration-300">
            <label className="text-[10px] font-bold text-gray-400 uppercase ml-1 tracking-widest">Organization / Clinic Name</label>
            <div className="relative">
              <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                required={true}
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-4 focus:ring-emerald-50 outline-none transition-all font-medium"
                placeholder="e.g. Hope For Paws"
              />
            </div>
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
              className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-4 focus:ring-emerald-50 outline-none transition-all font-medium"
              placeholder="e.g. alex@hero.com"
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
              className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-4 focus:ring-emerald-50 outline-none transition-all font-medium"
              placeholder="••••••••"
            />
          </div>
        </div>

        {role === 'VOLUNTEER' && (
          <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 animate-in fade-in duration-500">
            <div className="flex gap-3">
              <Shield className="w-5 h-5 text-emerald-600 shrink-0" />
              <p className="text-[11px] text-emerald-800 font-medium leading-relaxed">
                As a <span className="font-800">Volunteer</span>, you'll receive real-time notifications for nearby animals needing rescue. No organization required—just your heart and time.
              </p>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-600 text-white font-800 py-4 rounded-[2rem] shadow-2xl shadow-emerald-100 flex items-center justify-center gap-2 mt-4 active:scale-95 transition-transform disabled:bg-gray-200 disabled:shadow-none"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
            <>
              Complete Registration <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </form>

      <div className="mt-8 text-center pb-8">
        <p className="text-sm text-gray-500 font-medium">
          Already a hero?{' '}
          <Link to="/login" className="text-emerald-600 font-800 hover:underline">
            Log in here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterScreen;
