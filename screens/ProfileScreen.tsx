
import React, { useState } from 'react';
import { User, EmergencyReport, UserRole, ReportStatus } from '../types';
import { 
  User as UserIcon, 
  Settings, 
  ChevronRight, 
  LogOut, 
  ShieldCheck, 
  Heart, 
  Award, 
  Bell, 
  Lock, 
  History, 
  Building,
  PawPrint,
  ArrowLeft,
  MapPin,
  Clock
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface ProfileScreenProps {
  user: User;
  reports: EmergencyReport[];
  onLogout: () => void;
}

type ProfileView = 'main' | 'history' | 'notifications' | 'privacy' | 'settings';

const ProfileScreen: React.FC<ProfileScreenProps> = ({ user, reports, onLogout }) => {
  const [currentView, setCurrentView] = useState<ProfileView>('main');
  
  // Statistics calculation
  const userReports = reports.filter(r => r.reporterId === user.id);
  const handledReports = reports.filter(r => r.status !== ReportStatus.REPORTED && user.role !== 'CITIZEN');
  const displayReports = user.role === 'CITIZEN' ? userReports : handledReports;

  const totalImpact = reports.length * 12 + userReports.length * 50;

  const roleLabels: Record<UserRole, string> = {
    CITIZEN: 'Rescue Reporter',
    VOLUNTEER: 'Field Volunteer',
    NGO: 'Rescue Organization',
    VET: 'Medical Expert'
  };

  const menuItems = [
    { id: 'history' as ProfileView, icon: History, label: 'Case History', sub: 'View all your past reports' },
    { id: 'notifications' as ProfileView, icon: Bell, label: 'Notifications', sub: 'Critical alert preferences' },
    { id: 'privacy' as ProfileView, icon: Lock, label: 'Privacy & Security', sub: 'Password and data' },
    { id: 'settings' as ProfileView, icon: Settings, label: 'Account Settings', sub: 'App and profile management' },
  ];

  if (currentView === 'history') {
    return (
      <div className="p-6 space-y-6 animate-in slide-in-from-right-4 duration-500 pb-10">
        <div className="flex items-center gap-4">
          <button onClick={() => setCurrentView('main')} className="p-3 bg-white border border-gray-100 rounded-full shadow-sm hover:text-emerald-600 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-800 text-gray-900 tracking-tight">Case History</h1>
            <p className="text-[10px] text-emerald-600 font-800 uppercase tracking-widest">Your track record</p>
          </div>
        </div>

        <div className="space-y-4">
          {displayReports.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 rounded-[2.5rem] border border-dashed border-gray-200">
              <History className="w-12 h-12 text-gray-200 mx-auto mb-4" />
              <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">No history yet</p>
              <p className="text-xs text-gray-300 mt-1 font-medium italic">Start reporting to see them here.</p>
            </div>
          ) : (
            displayReports.map(report => (
              <Link 
                key={report.id}
                to={`/status/${report.id}`}
                className="block bg-white border border-gray-100 rounded-3xl p-4 shadow-sm hover:shadow-md transition-all active:scale-[0.98]"
              >
                <div className="flex gap-4">
                  <img src={report.photo} alt="Case" className="w-16 h-16 rounded-2xl object-cover ring-2 ring-gray-50" />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h4 className="text-sm font-800 text-gray-900 truncate">{report.animalType}</h4>
                      <span className="text-[9px] font-bold text-gray-400 flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5" /> 
                        {new Date(report.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-[10px] text-gray-500 mt-1 line-clamp-1 italic">"{report.notes || 'Emergency assistance'}"</p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className={`px-2 py-0.5 rounded-lg text-[9px] font-800 uppercase tracking-wider ${
                        report.status === ReportStatus.TREATED ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'
                      }`}>
                        {report.status}
                      </div>
                      <span className="text-[9px] text-gray-400 font-bold flex items-center gap-1">
                        <MapPin className="w-2.5 h-2.5" /> GPS Active
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    );
  }

  if (currentView !== 'main') {
    return (
      <div className="p-6 space-y-6 animate-in slide-in-from-right-4 duration-500 pb-10">
        <div className="flex items-center gap-4">
          <button onClick={() => setCurrentView('main')} className="p-3 bg-white border border-gray-100 rounded-full shadow-sm hover:text-emerald-600 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-800 text-gray-900 tracking-tight capitalize">{currentView}</h1>
            <p className="text-[10px] text-emerald-600 font-800 uppercase tracking-widest">Configuration</p>
          </div>
        </div>
        <div className="bg-white border border-gray-100 rounded-[2.5rem] p-10 text-center">
          <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Settings className="w-10 h-10 text-emerald-600 animate-spin-slow" />
          </div>
          <h3 className="text-lg font-800 text-gray-900 mb-2">Feature Locked</h3>
          <p className="text-sm text-gray-500 leading-relaxed font-medium">
            This module is currently undergoing security audits for the MVP. Full access will be granted in v1.1.
          </p>
          <button 
            onClick={() => setCurrentView('main')}
            className="mt-8 px-8 py-3 bg-emerald-600 text-white font-800 rounded-2xl text-xs uppercase tracking-widest shadow-lg shadow-emerald-100"
          >
            Back to Profile
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-8 animate-in fade-in duration-500">
      {/* Profile Header */}
      <div className="flex flex-col items-center text-center space-y-4 pt-4">
        <div className="relative">
          <div className="w-28 h-28 bg-emerald-100 rounded-[2.5rem] flex items-center justify-center border-4 border-white shadow-xl shadow-emerald-50">
            <UserIcon className="w-12 h-12 text-emerald-600" />
          </div>
          <div className="absolute -bottom-2 -right-2 p-2.5 bg-emerald-600 text-white rounded-2xl shadow-lg border-4 border-white">
            <ShieldCheck className="w-5 h-5" />
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-800 text-gray-900 tracking-tight">{user.name}</h2>
          <div className="flex items-center justify-center gap-2 mt-1">
            <span className="text-[10px] font-800 bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full uppercase tracking-widest border border-emerald-100">
              {roleLabels[user.role]}
            </span>
          </div>
          <p className="text-xs text-gray-400 font-medium mt-2">{user.email}</p>
        </div>
      </div>

      {/* Impact Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-[2rem] border border-gray-100 shadow-sm text-center">
          <div className="w-10 h-10 bg-rose-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <Heart className="w-5 h-5 text-rose-500" />
          </div>
          <p className="text-xl font-800 text-gray-900">{user.role === 'CITIZEN' ? userReports.length : handledReports.length}</p>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
            {user.role === 'CITIZEN' ? 'Total Reports' : 'Cases Managed'}
          </p>
        </div>
        <div className="bg-white p-5 rounded-[2rem] border border-gray-100 shadow-sm text-center">
          <div className="w-10 h-10 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <Award className="w-5 h-5 text-emerald-500" />
          </div>
          <p className="text-xl font-800 text-gray-900">{totalImpact}</p>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Impact Score</p>
        </div>
      </div>

      {/* Organization Card (Conditional) */}
      {user.organization && (
        <div className="bg-emerald-900 p-6 rounded-[2.5rem] text-white flex items-center gap-4 relative overflow-hidden shadow-xl shadow-emerald-100">
          <div className="absolute -right-4 -bottom-4 opacity-10">
            <Building className="w-24 h-24" />
          </div>
          <div className="p-3 bg-white/10 rounded-2xl">
            <Building className="w-6 h-6 text-emerald-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-800 text-emerald-400 uppercase tracking-widest">Affiliation</p>
            <h4 className="text-sm font-bold truncate">{user.organization}</h4>
          </div>
          <div className="p-2 bg-white/10 rounded-full">
            <PawPrint className="w-4 h-4 text-white" />
          </div>
        </div>
      )}

      {/* Menu List */}
      <div className="space-y-3">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-4 mb-2">Account Hub</p>
        <div className="bg-white border border-gray-100 rounded-[2.5rem] overflow-hidden shadow-sm">
          {menuItems.map((item, idx) => (
            <button
              key={item.label}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors active:bg-gray-100 ${
                idx !== menuItems.length - 1 ? 'border-b border-gray-50' : ''
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="p-2.5 bg-gray-50 rounded-xl">
                  <item.icon className="w-5 h-5 text-gray-500" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-gray-900">{item.label}</p>
                  <p className="text-[10px] text-gray-400 font-medium">{item.sub}</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" />
            </button>
          ))}
        </div>
      </div>

      {/* Logout Button */}
      <button 
        onClick={onLogout}
        className="w-full flex items-center justify-center gap-3 p-5 text-rose-500 font-800 text-sm hover:bg-rose-50 rounded-[2rem] transition-all border border-transparent hover:border-rose-100"
      >
        <LogOut className="w-5 h-5" /> Sign Out Account
      </button>

      <div className="text-center py-4">
        <p className="text-[9px] text-gray-300 font-bold uppercase tracking-[0.3em]">REScue Paw v1.0.4</p>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}} />
    </div>
  );
};

export default ProfileScreen;
