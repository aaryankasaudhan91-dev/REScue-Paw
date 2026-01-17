
import React, { useState } from 'react';
import { EmergencyReport, ReportStatus } from '../types';
import { Clock, MapPin, CheckCircle2, Navigation, Search, Filter, ShieldAlert, PawPrint, ExternalLink } from 'lucide-react';
import { getLocalResources } from '../services/gemini';

interface DashboardScreenProps {
  reports: EmergencyReport[];
  onUpdate: (id: string, status: ReportStatus) => void;
}

const DashboardScreen: React.FC<DashboardScreenProps> = ({ reports, onUpdate }) => {
  const [loadingResources, setLoadingResources] = useState<string | null>(null);
  const [resources, setResources] = useState<any>(null);

  const fetchNearbyVets = async (report: EmergencyReport) => {
    setLoadingResources(report.id);
    try {
      const data = await getLocalResources(report.location.lat, report.location.lng);
      setResources(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingResources(null);
    }
  };

  return (
    <div className="p-6 space-y-6 animate-in fade-in duration-500 pb-10">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-800 text-gray-900 tracking-tight">Case Board</h1>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Live Feed</p>
        </div>
        <div className="flex gap-2">
          <button className="p-3 bg-white border border-gray-100 rounded-2xl shadow-sm text-gray-400 transition-colors hover:text-emerald-600"><Search className="w-5 h-5" /></button>
          <button className="p-3 bg-white border border-gray-100 rounded-2xl shadow-sm text-gray-400 transition-colors hover:text-emerald-600"><Filter className="w-5 h-5" /></button>
        </div>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide -mx-1 px-1">
        {['Incoming', 'High Priority', 'Rescued', 'Archived'].map((tab, i) => (
          <button key={tab} className={`px-5 py-2.5 rounded-2xl text-[11px] font-800 uppercase tracking-wider whitespace-nowrap transition-all ${
            i === 0 ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100' : 'bg-white border border-gray-100 text-gray-400 hover:bg-gray-50'
          }`}>
            {tab}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {reports.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-dashed border-gray-200">
               <PawPrint className="w-8 h-8 text-gray-200" />
            </div>
            <p className="text-gray-400 font-bold text-sm uppercase tracking-widest">System Clear</p>
            <p className="text-xs text-gray-300 font-medium mt-1 italic">No reports submitted in your region.</p>
          </div>
        ) : (
          reports.map(report => (
            <div key={report.id} className="bg-white border border-gray-100 rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl hover:shadow-emerald-50 transition-all border-l-4 border-l-orange-500">
              <div className="p-5 flex gap-5">
                <div className="relative shrink-0">
                  <img src={report.photo} alt="Case" className="w-24 h-24 rounded-3xl object-cover ring-4 ring-gray-50" />
                  <div className="absolute -top-2 -left-2 bg-orange-600 text-white p-1.5 rounded-xl shadow-lg">
                    <ShieldAlert className="w-4 h-4" />
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h3 className="text-lg font-800 text-gray-900 leading-tight truncate">{report.animalType} <span className="text-gray-400">#{(report.id).slice(0,4)}</span></h3>
                    <span className="text-[10px] text-gray-400 font-800 uppercase tracking-tighter flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-lg shrink-0">
                      <Clock className="w-3 h-3" /> 
                      {new Date(report.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2 font-medium line-clamp-2 leading-relaxed italic">"{report.notes || 'Emergency assistance requested'}"</p>
                  
                  <div className="mt-4 flex items-center gap-4">
                    <div className={`px-3 py-1 rounded-full flex items-center gap-1.5 ${
                      report.status === ReportStatus.REPORTED ? 'bg-orange-50 text-orange-600' : 'bg-emerald-50 text-emerald-600'
                    }`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${report.status === ReportStatus.REPORTED ? 'bg-orange-600' : 'bg-emerald-600'} animate-pulse`} />
                      <span className="text-[10px] font-800 uppercase tracking-widest">{report.status}</span>
                    </div>
                    <span className="text-[11px] text-gray-400 font-bold flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600" /> 2.4 KM
                    </span>
                  </div>
                </div>
              </div>

              {report.aiAnalysis && (
                <div className="mx-5 mb-5 p-4 bg-emerald-900 text-white rounded-3xl border border-emerald-800 shadow-lg shadow-emerald-50">
                  <div className="flex items-center gap-2 mb-2">
                    <Activity className="w-3.5 h-3.5 text-emerald-400" />
                    <p className="text-[10px] font-800 text-emerald-400 uppercase tracking-widest">AI Triage Intel</p>
                  </div>
                  <p className="text-xs font-medium leading-relaxed opacity-90 italic">"{report.aiAnalysis}"</p>
                </div>
              )}

              <div className="bg-gray-50/80 p-5 flex gap-3 border-t border-gray-100">
                {report.status === ReportStatus.REPORTED && (
                  <button 
                    onClick={() => onUpdate(report.id, ReportStatus.ACCEPTED)}
                    className="flex-1 bg-gray-900 text-white text-xs font-800 py-3.5 rounded-2xl flex items-center justify-center gap-2 active:scale-95 transition-transform"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Accept Case
                  </button>
                )}
                {report.status === ReportStatus.ACCEPTED && (
                  <button 
                    onClick={() => onUpdate(report.id, ReportStatus.RESCUED)}
                    className="flex-1 bg-emerald-600 text-white text-xs font-800 py-3.5 rounded-2xl flex items-center justify-center gap-2 active:scale-95 transition-transform"
                  >
                    <Navigation className="w-4 h-4" /> Direct Rescue
                  </button>
                )}
                <button 
                  onClick={() => fetchNearbyVets(report)}
                  className="px-6 bg-white border border-gray-100 text-gray-600 text-xs font-800 py-3.5 rounded-2xl hover:bg-white active:scale-95 transition-all shadow-sm"
                >
                  {loadingResources === report.id ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Nearby Vets'}
                </button>
              </div>

              {resources && loadingResources === null && (
                <div className="p-6 bg-white border-t border-gray-100 space-y-4 animate-in slide-in-from-top-4 duration-300">
                  <div className="flex justify-between items-center">
                    <p className="text-[10px] font-800 text-emerald-600 uppercase tracking-widest">Recommended Clinics</p>
                    <ExternalLink className="w-3.5 h-3.5 text-gray-300" />
                  </div>
                  <div className="text-xs text-gray-600 space-y-2 leading-relaxed font-medium">
                    {resources.text}
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {resources.sources?.map((s: any, idx: number) => (
                      <a key={idx} href={s.uri} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-xl text-[10px] font-800 uppercase tracking-tight hover:bg-emerald-100 transition-colors">
                        <Navigation className="w-3 h-3" /> {s.title}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const Activity = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
);

const Loader2 = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
);

export default DashboardScreen;
