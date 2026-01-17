
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, MapPin, X, Loader2, Dog, Cat, HelpCircle, CheckCircle2, AlertCircle, ShieldAlert, Sparkles } from 'lucide-react';
import { AnimalType, ReportStatus, EmergencyReport, Location, User } from '../types';
import { analyzeInjury, getAreaDescription } from '../services/gemini';

interface AiAnalysisResult {
  animalType: AnimalType;
  severity: string;
  summary: string;
}

interface ReportScreenProps {
  onReport: (report: EmergencyReport) => void;
  currentUser: User | null;
}

const ReportScreen: React.FC<ReportScreenProps> = ({ onReport, currentUser }) => {
  const navigate = useNavigate();
  const [photo, setPhoto] = useState<string | null>(null);
  const [animalType, setAnimalType] = useState<AnimalType>(AnimalType.DOG);
  const [notes, setNotes] = useState('');
  const [location, setLocation] = useState<Location | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState<AiAnalysisResult | null>(null);
  const [areaInfo, setAreaInfo] = useState<string | null>(null);
  const [wasAutoDetected, setWasAutoDetected] = useState(false);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          setLocation(coords);
          fetchAreaInfo(coords.lat, coords.lng);
        },
        () => alert("Please enable GPS to help rescuers find the animal.")
      );
    }
  }, []);

  const fetchAreaInfo = async (lat: number, lng: number) => {
    try {
      const info = await getAreaDescription(lat, lng);
      setAreaInfo(info || "Processing local landmarks...");
    } catch (e) {
      console.error(e);
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const b64 = reader.result as string;
        setPhoto(b64);
        setIsAnalyzing(true);
        setAiResult(null);
        setWasAutoDetected(false);
        try {
          const analysis = await analyzeInjury(b64);
          // Standardize animal type to match enum
          const detectedType = Object.values(AnimalType).includes(analysis.animalType as AnimalType) 
            ? analysis.animalType as AnimalType 
            : AnimalType.OTHER;
          
          setAnimalType(detectedType);
          setAiResult(analysis as AiAnalysisResult);
          setWasAutoDetected(true);
        } catch (e) {
          console.error("AI Analysis failed", e);
        } finally {
          setIsAnalyzing(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const getSeverityColor = (severity: string) => {
    const s = severity.toLowerCase();
    if (s.includes('critical')) return 'bg-red-500';
    if (s.includes('high')) return 'bg-orange-500';
    if (s.includes('medium')) return 'bg-yellow-500';
    return 'bg-emerald-500';
  };

  const handleSubmit = () => {
    if (!photo || !location) {
      alert("Please provide a photo and allow location access.");
      return;
    }

    const report: EmergencyReport = {
      id: Math.random().toString(36).substr(2, 9),
      photo,
      animalType,
      notes,
      location,
      status: ReportStatus.REPORTED,
      timestamp: Date.now(),
      aiAnalysis: aiResult ? `${aiResult.severity} Severity: ${aiResult.summary}` : undefined,
      reporterId: currentUser?.id || 'anonymous'
    };

    onReport(report);
    navigate(`/status/${report.id}`);
  };

  return (
    <div className="p-6 space-y-6 animate-in fade-in slide-in-from-right-4 duration-500 pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-800 text-gray-900">New Report</h1>
          <p className="text-xs text-gray-400 font-medium">Capture details for immediate dispatch</p>
        </div>
        <button onClick={() => navigate(-1)} className="p-2.5 bg-gray-100 text-gray-400 hover:text-gray-900 rounded-full transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Photo Area */}
      <div className="relative aspect-[4/3] rounded-[2.5rem] bg-gray-50 border-2 border-dashed border-gray-200 flex items-center justify-center overflow-hidden transition-all hover:border-emerald-300 group">
        {photo ? (
          <>
            <img src={photo} alt="Preview" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>
            <button 
              onClick={() => { setPhoto(null); setAiResult(null); setWasAutoDetected(false); }}
              className="absolute top-4 right-4 p-2 bg-black/60 text-white rounded-full backdrop-blur-md transition-transform hover:scale-110 z-10"
            >
              <X className="w-4 h-4" />
            </button>
            {wasAutoDetected && !isAnalyzing && (
              <div className="absolute bottom-4 left-4 bg-emerald-600/90 text-white px-3 py-1.5 rounded-xl text-[10px] font-800 uppercase tracking-widest backdrop-blur-md flex items-center gap-1.5 border border-white/20">
                <Sparkles className="w-3 h-3" /> AI Detected
              </div>
            )}
          </>
        ) : (
          <label className="flex flex-col items-center cursor-pointer p-8 w-full h-full justify-center">
            <div className="p-5 bg-white rounded-3xl shadow-xl shadow-gray-100 mb-4 group-hover:scale-110 transition-transform">
              <Camera className="w-10 h-10 text-emerald-600" />
            </div>
            <span className="text-sm font-bold text-gray-800">Snap Injury Photo</span>
            <span className="text-[11px] text-gray-400 mt-1 font-medium italic">Clear photos help vets faster</span>
            <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handlePhotoUpload} />
          </label>
        )}

        {isAnalyzing && (
          <div className="absolute inset-0 bg-emerald-900/90 backdrop-blur-sm flex flex-col items-center justify-center text-white p-8 text-center animate-in fade-in duration-300">
            <div className="w-16 h-16 bg-white/10 rounded-3xl flex items-center justify-center mb-4 animate-soft-pulse">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
            <p className="text-lg font-800 tracking-tight">AI Vision Engine</p>
            <p className="text-xs text-emerald-100/60 mt-1 font-medium">Scanning for injuries and identifying species...</p>
          </div>
        )}
      </div>

      {/* Structured AI Insights Card */}
      {aiResult && !isAnalyzing && (
        <div className="bg-emerald-900 rounded-[2rem] p-6 text-white shadow-xl shadow-emerald-100 relative overflow-hidden animate-in slide-in-from-top-4 duration-500">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
          <div className="relative z-10 space-y-4">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-emerald-400/20 rounded-lg">
                  <ShieldAlert className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Triage Analysis</p>
                  <h3 className="text-sm font-800">Automated Medical Insight</h3>
                </div>
              </div>
              <div className={`px-3 py-1 rounded-full text-[9px] font-800 uppercase tracking-widest ${getSeverityColor(aiResult.severity)}`}>
                {aiResult.severity}
              </div>
            </div>
            
            <p className="text-sm font-medium leading-relaxed italic opacity-90">
              "{aiResult.summary}"
            </p>

            <div className="pt-2 flex items-center gap-2 text-[10px] text-emerald-400/80 font-bold uppercase tracking-tighter">
              <CheckCircle2 className="w-3.5 h-3.5" /> Identity & Severity Verified by Gemini
            </div>
          </div>
        </div>
      )}

      {/* Location Bar */}
      <div className="bg-white border border-gray-100 shadow-sm rounded-3xl p-5 flex items-center gap-4">
        <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-100">
          <MapPin className="w-6 h-6 text-emerald-600" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Incident Location</p>
          <p className="text-sm font-bold text-gray-900 truncate">
            {location ? `${location.lat.toFixed(5)}, ${location.lng.toFixed(5)}` : 'Accessing GPS Satellites...'}
          </p>
          {areaInfo && <p className="text-[11px] text-emerald-600 font-bold mt-1 truncate">{areaInfo}</p>}
        </div>
      </div>

      {/* Form Details */}
      <div className="space-y-6">
        <div>
          <div className="flex justify-between items-center mb-3">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Animal Species</label>
            {wasAutoDetected && <span className="text-[9px] bg-emerald-50 px-2 py-0.5 rounded-full font-800 text-emerald-600 uppercase tracking-tighter flex items-center gap-1 border border-emerald-100">Auto-detected</span>}
          </div>
          <div className="grid grid-cols-4 gap-3">
            {[
              { id: AnimalType.DOG, icon: Dog, label: 'Dog' },
              { id: AnimalType.CAT, icon: Cat, label: 'Cat' },
              { id: AnimalType.COW, emoji: '🐮', label: 'Cow' },
              { id: AnimalType.OTHER, icon: HelpCircle, label: 'Other' },
            ].map((item) => {
              const Icon = item.icon;
              const isSelected = animalType === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setAnimalType(item.id)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-3xl border-2 transition-all active:scale-95 ${
                    isSelected 
                      ? 'bg-emerald-50 border-emerald-600 text-emerald-700 shadow-lg shadow-emerald-50' 
                      : 'bg-white border-gray-50 text-gray-400'
                  }`}
                >
                  {item.emoji ? (
                    <span className="text-2xl leading-6">{item.emoji}</span>
                  ) : Icon ? (
                    <Icon className={`w-6 h-6 ${isSelected ? 'text-emerald-600' : ''}`} />
                  ) : null}
                  <span className="text-[11px] font-bold uppercase tracking-tight">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Incident Notes</label>
          <textarea
            placeholder="Help rescuers by describing visibility, traffic, or aggressive behavior..."
            className="w-full h-32 p-5 bg-white border border-gray-100 shadow-sm rounded-[2rem] text-sm focus:ring-4 focus:ring-emerald-50 focus:border-emerald-500 outline-none transition-all resize-none font-medium placeholder:text-gray-300"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>
      </div>

      <div className="pt-2">
        <button
          onClick={handleSubmit}
          disabled={!photo || !location || isAnalyzing}
          className="w-full bg-emerald-600 text-white font-800 text-lg py-5 rounded-[2rem] shadow-2xl shadow-emerald-200 disabled:bg-gray-200 disabled:shadow-none transition-all active:scale-95 flex items-center justify-center gap-3"
        >
          {isAnalyzing ? <div className="flex items-center gap-2"><Loader2 className="w-5 h-5 animate-spin" /> Analyzing Photo...</div> : 'Broadcast Emergency'}
        </button>
        <p className="text-[10px] text-center text-gray-400 mt-4 font-bold uppercase tracking-tighter flex items-center justify-center gap-1">
          <AlertCircle className="w-3 h-3" /> Notifications will be sent to 15 nearest rescuers
        </p>
      </div>
    </div>
  );
};

export default ReportScreen;
