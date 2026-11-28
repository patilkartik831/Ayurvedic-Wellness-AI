
import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Video, VideoOff, PhoneOff, Send, User, Settings, Activity, ShoppingBag, ClipboardList, Info } from 'lucide-react';
import { UserRole, Appointment } from '../types';
import { MEDICINES, MOCK_PATIENTS } from '../constants';

interface VideoCallProps {
  onEndCall: () => void;
  role: UserRole;
  activeAppointment: Appointment | null;
  onPrescribe: (medicines: string, advice: string) => void;
}

const VideoCall: React.FC<VideoCallProps> = ({ onEndCall, role, activeAppointment, onPrescribe }) => {
  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(true);
  const [medicines, setMedicines] = useState('');
  const [advice, setAdvice] = useState('');
  const [timer, setTimer] = useState(0);
  const [activeTab, setActiveTab] = useState<'medicines' | 'catalog'>('medicines');

  // Simulation: Link to a mock patient's diagnostic data if not found
  const patientData = MOCK_PATIENTS.find(p => p.id === 101);

  useEffect(() => {
    const interval = setInterval(() => setTimer(t => t + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleIssue = () => {
    if (!medicines.trim()) {
      alert("Please provide at least one medicine recommendation.");
      return;
    }
    onPrescribe(medicines, advice);
  };

  return (
    <div className="fixed inset-0 bg-gray-900 z-[100] flex flex-col md:flex-row overflow-hidden font-sans">
      {/* Main Video Area */}
      <div className="flex-1 relative bg-black flex items-center justify-center">
        <div className="text-center text-white">
            <div className="w-36 h-36 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white/5 shadow-2xl overflow-hidden relative">
                <User size={80} className="text-gray-600 mt-4" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>
            <h3 className="text-2xl font-serif font-bold">
              {role === UserRole.DOCTOR ? `Patient: ${activeAppointment?.patientName || "User"}` : 'Consulting with Vaidya'}
            </h3>
            <p className="text-ayur-secondary animate-pulse text-sm mt-2 font-bold tracking-widest uppercase">Stream Encrypted</p>
        </div>

        {/* Small Inset Video (Self) */}
        <div className="absolute top-8 right-8 w-40 h-56 bg-gray-800 rounded-3xl border-2 border-white/10 shadow-2xl overflow-hidden group">
            <div className="w-full h-full flex items-center justify-center bg-gray-900">
                <User size={40} className="text-gray-700" />
            </div>
            <div className="absolute bottom-4 left-4 text-[10px] font-bold text-white bg-black/60 px-2 py-1 rounded-full backdrop-blur-md">Local Source (You)</div>
        </div>

        {/* Floating Controls */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center space-x-6 bg-white/10 backdrop-blur-xl px-8 py-5 rounded-[2.5rem] border border-white/20 shadow-2xl">
          <button onClick={() => setMicOn(!micOn)} className={`p-5 rounded-full transition-all hover:scale-110 active:scale-95 ${micOn ? 'bg-white/20 text-white' : 'bg-red-500 text-white shadow-lg shadow-red-500/20'}`}>
            {micOn ? <Mic size={26} /> : <MicOff size={26} />}
          </button>
          <button onClick={() => setVideoOn(!videoOn)} className={`p-5 rounded-full transition-all hover:scale-110 active:scale-95 ${videoOn ? 'bg-white/20 text-white' : 'bg-red-500 text-white shadow-lg shadow-red-500/20'}`}>
            {videoOn ? <Video size={26} /> : <VideoOff size={26} />}
          </button>
          <button onClick={onEndCall} className="p-5 bg-red-600 text-white rounded-full hover:bg-red-700 transition-all hover:scale-110 shadow-xl shadow-red-600/30">
            <PhoneOff size={26} />
          </button>
          <div className="w-px h-12 bg-white/10 mx-2"></div>
          <button className="p-5 bg-white/20 text-white rounded-full hover:bg-white/30"><Settings size={26} /></button>
        </div>

        <div className="absolute top-8 left-8 bg-black/50 backdrop-blur-md text-white px-4 py-2 rounded-2xl text-xs font-mono flex items-center border border-white/5">
          <div className="w-2 h-2 bg-red-500 rounded-full mr-3 animate-pulse"></div>
          {formatTime(timer)}
        </div>
      </div>

      {/* Side Panel (Contextual Intelligence) */}
      <div className="w-full md:w-[420px] bg-white flex flex-col border-l border-gray-100 shadow-2xl">
        {role === UserRole.DOCTOR ? (
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="p-6 bg-ayur-light/10 border-b border-gray-100">
               <div className="flex items-center justify-between mb-4">
                 <h4 className="text-xs font-bold text-ayur-primary uppercase tracking-[0.2em]">Diagnostic Profile</h4>
                 <span className="text-[10px] bg-ayur-primary text-white px-2 py-1 rounded-lg font-bold">PATIENT ID: 101</span>
               </div>
               {patientData && (
                 <div className="space-y-4">
                    <div className="flex space-x-1 h-3 rounded-full overflow-hidden shadow-inner bg-gray-100">
                        <div className="bg-[#A5C9CA]" style={{ width: `${patientData.scores.Vata}%` }} title="Vata"></div>
                        <div className="bg-[#E76F51]" style={{ width: `${patientData.scores.Pitta}%` }} title="Pitta"></div>
                        <div className="bg-[#4C7C5d]" style={{ width: `${patientData.scores.Kapha}%` }} title="Kapha"></div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 bg-white rounded-2xl border border-gray-100">
                            <p className="text-[10px] text-gray-400 font-bold uppercase">Aggravated</p>
                            <p className="text-sm font-bold text-gray-800">{patientData.dosha}</p>
                        </div>
                        <div className="p-3 bg-white rounded-2xl border border-gray-100">
                            <p className="text-[10px] text-gray-400 font-bold uppercase">Pulse Rate</p>
                            <p className="text-sm font-bold text-gray-800">72 BPM (Sarp)</p>
                        </div>
                    </div>
                 </div>
               )}
            </div>

            <div className="flex p-4 gap-2">
               <button onClick={() => setActiveTab('medicines')} className={`flex-1 py-3 text-[10px] font-bold uppercase rounded-xl transition-all ${activeTab === 'medicines' ? 'bg-ayur-primary text-white shadow-lg' : 'bg-gray-50 text-gray-400'}`}>Prescription Pad</button>
               <button onClick={() => setActiveTab('catalog')} className={`flex-1 py-3 text-[10px] font-bold uppercase rounded-xl transition-all ${activeTab === 'catalog' ? 'bg-ayur-primary text-white shadow-lg' : 'bg-gray-50 text-gray-400'}`}>Herbal Catalog</button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-4">
              {activeTab === 'medicines' ? (
                <div className="space-y-4 animate-fade-in">
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">Herbs & Dosage</label>
                    <textarea 
                      className="w-full h-40 p-4 bg-gray-50 text-sm border-none rounded-2xl outline-none resize-none shadow-inner focus:ring-1 focus:ring-ayur-primary/20"
                      placeholder="E.g., 250mg Ashwagandha, once daily with warm milk..."
                      value={medicines}
                      onChange={(e) => setMedicines(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">Lifestyle Guidance</label>
                    <textarea 
                      className="w-full h-32 p-4 bg-gray-50 text-sm border-none rounded-2xl outline-none resize-none shadow-inner focus:ring-1 focus:ring-ayur-primary/20"
                      placeholder="E.g., Practice Pranayama for 10 mins daily. Avoid cold beverages."
                      value={advice}
                      onChange={(e) => setAdvice(e.target.value)}
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-3 animate-fade-in">
                  {MEDICINES.map(m => (
                    <div key={m.id} className="p-4 bg-white border border-gray-100 rounded-2xl hover:border-ayur-primary/30 transition-all flex justify-between items-center group shadow-sm">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-ayur-light/20 rounded-xl flex items-center justify-center mr-3">
                           <ShoppingBag size={18} className="text-ayur-primary" />
                        </div>
                        <div>
                           <h5 className="text-xs font-bold text-gray-800">{m.name}</h5>
                           <p className="text-[10px] text-gray-400">{m.category}</p>
                        </div>
                      </div>
                      <button onClick={() => setMedicines(p => p + (p ? '\n' : '') + `- ${m.name}: 1 dose daily`)} className="p-2 bg-ayur-light text-ayur-primary rounded-xl hover:bg-ayur-primary hover:text-white transition-all">
                        <Send size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-6 border-t border-gray-100">
               <button 
                 onClick={handleIssue}
                 className="w-full py-4 bg-ayur-primary text-white rounded-[1.5rem] font-bold flex items-center justify-center hover:bg-ayur-primary/90 transition-all shadow-xl shadow-ayur-primary/20"
               >
                 <Send size={18} className="mr-3" /> Issue Digital Prescription
               </button>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col p-8 bg-white">
            <div className="mb-10 text-center">
                <div className="w-20 h-20 bg-ayur-primary/10 rounded-[2rem] flex items-center justify-center mx-auto mb-6 transform rotate-6">
                    <Activity className="text-ayur-primary" size={32} />
                </div>
                <h3 className="text-2xl font-serif font-bold text-gray-800 mb-3 tracking-tight">Active Analysis</h3>
                <p className="text-sm text-gray-500 leading-relaxed italic">"Your Vaidya is analyzing your metabolic scores and Prakriti profile. Your herbal prescription will appear in your dashboard instantly after the call."</p>
            </div>
            
            <div className="space-y-6">
               <div className="p-6 bg-ayur-light/20 rounded-[2rem] border border-ayur-primary/5">
                  <h4 className="flex items-center text-xs font-bold text-ayur-primary uppercase tracking-[0.2em] mb-4">
                     <Info size={16} className="mr-2" /> Live Instructions
                  </h4>
                  <ul className="space-y-4 text-xs text-gray-600">
                     <li className="flex items-start"><span className="w-1.5 h-1.5 bg-ayur-primary rounded-full mt-1.5 mr-3 shrink-0"></span> Keep your camera steady for facial diagnosis.</li>
                     <li className="flex items-start"><span className="w-1.5 h-1.5 bg-ayur-primary rounded-full mt-1.5 mr-3 shrink-0"></span> Inform the doctor about your recent sleep patterns.</li>
                  </ul>
               </div>
               <div className="p-6 bg-gray-50 rounded-[2rem] border border-gray-100">
                  <h4 className="flex items-center text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-4">
                     <ClipboardList size={16} className="mr-2" /> Shared Session Notes
                  </h4>
                  <div className="h-40 border-2 border-dashed border-gray-200 rounded-2xl flex items-center justify-center">
                     <p className="text-[10px] text-gray-300 font-bold uppercase">Notes Syncing...</p>
                  </div>
               </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoCall;
