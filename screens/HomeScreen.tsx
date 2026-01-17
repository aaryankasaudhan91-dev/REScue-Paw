
import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, MapPin, Activity, ChevronRight, Info, PawPrint, Heart, Users, Shield } from 'lucide-react';
import { UserRole, EmergencyReport } from '../types';

interface HomeScreenProps {
  role: UserRole;
  reports: EmergencyReport[];
}

const HomeScreen: React.FC<HomeScreenProps> = ({ role, reports }) => {
  const recentReports = reports.slice(0, 3);

  return (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-600 rounded-2xl shadow-lg shadow-emerald-100">
             <PawPrint className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight leading-none">REScue Paw</h1>
            <p className="text-emerald-600 text-xs font-bold uppercase tracking-widest mt-1">Healing Street Souls</p>
          </div>
        </div>
      </section>

      {/* Main Action Card */}
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-teal-400 rounded-[2rem] blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
        <Link 
          to="/report" 
          className="relative block bg-emerald-600 rounded-[2rem] p-8 text-center shadow-2xl shadow-emerald-200 active:scale-95 transition-transform overflow-hidden"
        >
          <div className="absolute -right-6 -top-6 opacity-10 rotate-12">
            <PawPrint className="w-32 h-32 text-white" />
          </div>
          <div className="flex justify-center mb-5">
            <div className="p-5 bg-white/20 rounded-3xl backdrop-blur-md ring-1 ring-white/30 animate-soft-pulse">
              <Camera className="w-10 h-10 text-white" />
            </div>
          </div>
          <h2 className="text-2xl font-800 text-white mb-2">Report Emergency</h2>
          <p className="text-white/80 text-sm font-medium">Capture photo & location in 5 seconds</p>
        </Link>
      </div>

      {/* Quick Stats / Social Proof */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: Heart, count: '1.2k', label: 'Rescued', color: 'text-rose-500', bg: 'bg-rose-50' },
          { icon: Users, count: '450', label: 'Heroes', color: 'text-blue-500', bg: 'bg-blue-50' },
          { icon: Shield, count: '24/7', label: 'Active', color: 'text-emerald-500', bg: 'bg-emerald-50' },
        ].map((stat, i) => (
          <div key={i} className={`${stat.bg} p-3 rounded-2xl text-center border border-white/50 shadow-sm`}>
            <stat.icon className={`w-4 h-4 ${stat.color} mx-auto mb-1`} />
            <div className="text-sm font-800 text-gray-800">{stat.count}</div>
            <div className="text-[9px] font-bold text-gray-400 uppercase">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <section className="space-y-4">
        <div className="flex justify-between items-end">
          <div>
            <h3 className="font-800 text-gray-900">Nearby Incidents</h3>
            <p className="text-xs text-gray-400 font-medium">Live updates from your radius</p>
          </div>
          <Link to="/dashboard" className="text-emerald-600 text-xs font-bold uppercase tracking-wider flex items-center gap-1 hover:underline">
            View Map <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
        
        {recentReports.length === 0 ? (
          <div className="bg-white border border-dashed border-gray-200 rounded-3xl p-10 text-center">
            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-3">
              <Info className="w-6 h-6 text-gray-300" />
            </div>
            <p className="text-sm text-gray-400 font-medium">Your neighborhood is safe.<br/>No active reports found.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {recentReports.map(report => (
              <Link 
                key={report.id}
                to={`/status/${report.id}`}
                className="group flex items-center gap-4 p-4 bg-white border border-gray-100 rounded-3xl hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-50 transition-all"
              >
                <div className="relative">
                  <img src={report.photo} alt="Case" className="w-16 h-16 rounded-2xl object-cover bg-gray-100 ring-2 ring-gray-50 group-hover:ring-emerald-100 transition-all" />
                  <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                    report.status === 'REPORTED' ? 'bg-orange-500' : 'bg-emerald-500'
                  }`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-bold text-gray-900">{report.animalType}</span>
                    <span className="text-[10px] font-medium text-gray-400">2m ago</span>
                  </div>
                  <p className="text-xs text-gray-500 truncate font-medium">{report.notes || 'Emergency assistance needed'}</p>
                  <div className="flex items-center gap-3 mt-2">
                     <span className={`text-[9px] font-bold px-2 py-0.5 rounded-lg uppercase tracking-tight ${
                        report.status === 'REPORTED' ? 'bg-orange-50 text-orange-600' : 'bg-emerald-50 text-emerald-600'
                      }`}>
                        {report.status}
                      </span>
                      <span className="text-[10px] text-gray-400 flex items-center gap-1 font-medium">
                        <MapPin className="w-2.5 h-2.5" /> Near 5th Ave
                      </span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-emerald-400 transition-colors" />
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* First Aid Tip Card */}
      <div className="bg-emerald-900 rounded-3xl p-5 text-white flex items-center gap-4 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-10 -mt-10 blur-xl"></div>
        <div className="p-3 bg-white/10 rounded-2xl">
          <Activity className="w-6 h-6 text-emerald-400" />
        </div>
        <div>
          <h4 className="font-bold text-sm">Emergency Tip</h4>
          <p className="text-[11px] text-emerald-100/70 font-medium">Keep a safe distance from injured stray animals to avoid distress.</p>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;
