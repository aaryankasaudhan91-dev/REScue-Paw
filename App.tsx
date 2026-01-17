
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useNavigate, Link, Navigate } from 'react-router-dom';
import { Home, PlusCircle, LayoutDashboard, MessageCircle, PawPrint, ShieldCheck, User as UserIcon, LogOut, UserCircle } from 'lucide-react';
import HomeScreen from './screens/HomeScreen';
import ReportScreen from './screens/ReportScreen';
import DashboardScreen from './screens/DashboardScreen';
import StatusScreen from './screens/StatusScreen';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import SplashScreen from './screens/SplashScreen';
import ProfileScreen from './screens/ProfileScreen';
import ChatAssistant from './components/ChatAssistant';
import { UserRole, EmergencyReport, User } from './types';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [reports, setReports] = useState<EmergencyReport[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // Initialize demo data for all roles
    const existingUsers = localStorage.getItem('rescue_paw_users');
    if (!existingUsers) {
      localStorage.setItem('rescue_paw_users', JSON.stringify([
        { id: 'demo_cit', name: 'John Citizen', email: 'citizen@demo.com', password: '123456', role: 'CITIZEN' },
        { id: 'demo_vol', name: 'Sarah Volunteer', email: 'volunteer@demo.com', password: '123456', role: 'VOLUNTEER' },
        { id: 'demo_ngo', name: 'Hope Rescue', email: 'ngo@demo.com', password: '123456', role: 'NGO', organization: 'Hope NGO' },
        { id: 'demo_vet', name: 'Dr. Paw Clinic', email: 'vet@demo.com', password: '123456', role: 'VET', organization: 'City Vet Hospital' }
      ]));
    }

    const savedUser = localStorage.getItem('rescue_paw_current_user');
    if (savedUser) setCurrentUser(JSON.parse(savedUser));

    const savedReports = localStorage.getItem('street_pet_reports');
    if (savedReports) setReports(JSON.parse(savedReports));
    
    setIsInitialized(true);

    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  const login = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('rescue_paw_current_user', JSON.stringify(user));
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('rescue_paw_current_user');
  };

  const addReport = (report: EmergencyReport) => {
    const newReports = [{ ...report, reporterId: currentUser?.id || 'anonymous' }, ...reports];
    setReports(newReports);
    localStorage.setItem('street_pet_reports', JSON.stringify(newReports));
  };

  const updateReportStatus = (id: string, status: EmergencyReport['status']) => {
    const newReports = reports.map(r => r.id === id ? { ...r, status } : r);
    setReports(newReports);
    localStorage.setItem('street_pet_reports', JSON.stringify(newReports));
  };

  if (!isInitialized) return null;

  return (
    <Router>
      <div className="flex flex-col min-h-screen max-w-md mx-auto bg-white shadow-xl relative overflow-hidden">
        {showSplash && <SplashScreen />}
        
        {currentUser ? (
          <>
            <header className="px-6 py-4 bg-white border-b flex justify-between items-center sticky top-0 z-50">
              <Link to="/" className="flex items-center gap-2">
                <div className="p-2 bg-emerald-600 rounded-lg">
                  <PawPrint className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-gray-800 text-lg leading-tight tracking-tight italic">REScue <span className="text-emerald-600">Paw</span></span>
              </Link>
              <div className="flex items-center gap-3">
                <Link to="/profile" className="flex flex-col items-end">
                   <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter leading-none">{currentUser.role}</span>
                   <span className="text-xs font-semibold text-gray-700 leading-tight">{currentUser.name.split(' ')[0]}</span>
                </Link>
                <button 
                  onClick={logout}
                  className="p-2 bg-gray-50 rounded-full border text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </header>

            <main className="flex-1 overflow-y-auto pb-24">
              <Routes>
                <Route path="/" element={<HomeScreen role={currentUser.role} reports={reports} />} />
                <Route path="/report" element={<ReportScreen onReport={addReport} currentUser={currentUser} />} />
                <Route path="/dashboard" element={<DashboardScreen reports={reports} onUpdate={updateReportStatus} />} />
                <Route path="/profile" element={<ProfileScreen user={currentUser} reports={reports} onLogout={logout} />} />
                <Route path="/status/:id" element={<StatusScreen reports={reports} />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>

            <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t px-6 py-3 flex justify-around items-center safe-bottom z-50">
              <Link to="/" className="flex flex-col items-center gap-1 text-gray-400 hover:text-emerald-500">
                <Home className="w-6 h-6" />
                <span className="text-[10px] font-medium uppercase tracking-wider">Home</span>
              </Link>
              <Link to={currentUser.role === 'CITIZEN' ? '/' : '/dashboard'} className="flex flex-col items-center gap-1 text-gray-400 hover:text-emerald-500">
                <LayoutDashboard className="w-6 h-6" />
                <span className="text-[10px] font-medium uppercase tracking-wider">
                  {currentUser.role === 'CITIZEN' ? 'Cases' : 'Board'}
                </span>
              </Link>
              <Link to="/report" className="flex flex-col items-center -mt-8">
                <div className="w-14 h-14 bg-emerald-600 rounded-full flex items-center justify-center shadow-lg shadow-emerald-200 border-4 border-white transform transition-transform active:scale-95">
                  <PlusCircle className="w-8 h-8 text-white" />
                </div>
                <span className="text-[10px] font-bold text-emerald-600 mt-1 uppercase">Report</span>
              </Link>
              <Link to="/profile" className="flex flex-col items-center gap-1 text-gray-400 hover:text-emerald-500">
                <UserCircle className="w-6 h-6" />
                <span className="text-[10px] font-medium uppercase tracking-wider">Profile</span>
              </Link>
            </nav>

            <ChatAssistant />
          </>
        ) : (
          <Routes>
            <Route path="/login" element={<LoginScreen onLogin={login} />} />
            <Route path="/register" element={<RegisterScreen onRegister={login} />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        )}

        <div className="px-4 py-2 bg-gray-900 text-[10px] text-gray-400 text-center">
          Not a replacement for professional veterinary care. Call emergency services for human danger.
        </div>
      </div>
    </Router>
  );
};

export default App;
