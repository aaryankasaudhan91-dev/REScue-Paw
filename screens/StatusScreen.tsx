
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { EmergencyReport, ReportStatus } from '../types';
import { CheckCircle2, Circle, ArrowLeft, MapPin, Phone, Shield, Navigation } from 'lucide-react';

interface StatusScreenProps {
  reports: EmergencyReport[];
}

const StatusScreen: React.FC<StatusScreenProps> = ({ reports }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const report = reports.find(r => r.id === id);

  if (!report) return <div className="p-10 text-center font-bold text-gray-400">Report not found.</div>;

  const steps = [
    { status: ReportStatus.REPORTED, label: 'Incident Broadcasted', desc: 'Alert sent to 15 nearby rescuers' },
    { status: ReportStatus.ACCEPTED, label: 'Hero En Route', desc: 'A volunteer has accepted the case' },
    { status: ReportStatus.RESCUED, label: 'Safe in Transit', desc: 'Animal being transported to a clinic' },
    { status: ReportStatus.TREATED, label: 'Recovering', desc: 'Professional care is being provided' },
  ];

  const currentIdx = steps.findIndex(s => s.status === report.status);

  return (
    <div className="p-6 space-y-6 animate-in slide-in-from-left-4 duration-500 pb-10">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate('/')} className="p-3 bg-white border border-gray-100 rounded-full shadow-sm hover:text-emerald-600 transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-xl font-800 text-gray-900 tracking-tight">Track Recovery</h1>
          <p className="text-[10px] text-emerald-600 font-800 uppercase tracking-widest">Case ID #{id?.slice(0,6)}</p>
        </div>
      </div>

      <div className="bg-white border border-gray-100 rounded-[2.5rem] overflow-hidden shadow-xl shadow-emerald-50">
        <div className="h-56 relative group">
          <img src={report.photo} alt="Case" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-4 left-4 flex gap-2">
            <span className="px-3 py-1 bg-emerald-600 text-white text-[10px] font-800 rounded-full uppercase tracking-widest shadow-lg">LIVE UPDATES</span>
            <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-[10px] font-bold rounded-full flex items-center gap-1 ring-1 ring-white/30">
              <Shield className="w-3 h-3 text-emerald-400" /> Priority Help
            </span>
          </div>
        </div>
        
        <div className="p-5 border-b border-gray-50 bg-gray-50/50 flex justify-between items-center">
          <div className="flex items-center gap-3">
             <div className="p-2.5 bg-white rounded-2xl border border-gray-100 shadow-sm">
                <Navigation className="w-5 h-5 text-emerald-600" />
             </div>
             <div>
               <p className="text-[10px] font-800 text-gray-400 uppercase tracking-widest">Target Location</p>
               <p className="text-sm font-bold text-gray-900 truncate max-w-[120px]">Near Park Avenue</p>
             </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-800 text-gray-400 uppercase tracking-widest">Est. Impact</p>
            <p className="text-sm font-800 text-emerald-600 flex items-center justify-end gap-1">
              Rescue imminent
            </p>
          </div>
        </div>

        <div className="p-8 space-y-10">
          {steps.map((step, idx) => (
            <div key={step.status} className="flex gap-6 relative">
              {idx < steps.length - 1 && (
                <div className={`absolute left-[13px] top-8 w-[2px] h-[calc(100%+16px)] transition-colors duration-1000 ${
                  idx < currentIdx ? 'bg-emerald-500' : 'bg-gray-100'
                }`} />
              )}
              
              <div className="relative z-10">
                <div className={`w-7 h-7 rounded-full border-2 transition-all duration-700 flex items-center justify-center ${
                  idx <= currentIdx ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-200' : 'bg-white border-gray-100 text-gray-200'
                }`}>
                  {idx <= currentIdx ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <Circle className="w-4 h-4" />
                  )}
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <h3 className={`text-sm font-800 transition-colors duration-700 tracking-tight ${idx <= currentIdx ? 'text-gray-900' : 'text-gray-300'}`}>
                    {step.label}
                  </h3>
                  {idx === currentIdx && (
                    <span className="flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                  )}
                </div>
                <p className={`text-xs mt-1 font-medium leading-relaxed transition-colors duration-700 ${idx <= currentIdx ? 'text-gray-500' : 'text-gray-200'}`}>
                  {step.desc}
                </p>
                {idx === currentIdx && (
                   <div className="mt-3 px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-800 rounded-full inline-block uppercase tracking-widest border border-emerald-100">
                      Processing Now
                   </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 pt-4">
        <button className="p-5 bg-gray-900 text-white rounded-[2rem] font-800 text-sm flex items-center justify-center gap-3 active:scale-95 transition-all shadow-xl shadow-gray-200">
          <Phone className="w-5 h-5" /> Call Rescuer
        </button>
        <button className="p-5 bg-white border-2 border-gray-100 text-gray-700 rounded-[2rem] font-800 text-sm flex items-center justify-center hover:bg-gray-50 active:scale-95 transition-all shadow-sm">
          Update Info
        </button>
      </div>

      <p className="text-[10px] text-center text-gray-400 font-bold uppercase tracking-widest pt-4">
        Thank you for being a hero today.
      </p>
    </div>
  );
};

export default StatusScreen;
