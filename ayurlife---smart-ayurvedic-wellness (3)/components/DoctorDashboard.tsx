
import React, { useState } from 'react';
import { Appointment, DoshaType } from '../types';
import { MOCK_PATIENTS } from '../constants';
import { Video, User, Clock, ChevronDown, ChevronUp, Activity, ClipboardList, Info, CalendarCheck, MapPin } from 'lucide-react';

interface DoctorDashboardProps {
  doctorName: string;
  appointments: Appointment[];
  onStartCall: (id: string) => void;
}

const DoctorDashboard: React.FC<DoctorDashboardProps> = ({ doctorName, appointments, onStartCall }) => {
  const [expandedAppointment, setExpandedAppointment] = useState<string | null>(null);

  const getDoshaColor = (name: string) => {
    switch (name) {
      case 'Vata': return '#A5C9CA';
      case 'Pitta': return '#E76F51';
      case 'Kapha': return '#4C7C5d';
      default: return '#ccc';
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
        <div className="lg:col-span-2 space-y-8">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-3xl font-serif font-bold text-ayur-primary">Vaidya {doctorName}</h2>
              <p className="text-gray-600">Your practice is live. Patients can now schedule with you.</p>
            </div>
            <div className="text-right hidden sm:block">
              <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest">Next Session</span>
              <span className="text-xl font-bold text-ayur-secondary">{appointments.find(a => a.status === 'Scheduled')?.time || 'None'}</span>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-ayur-light/10">
              <h3 className="font-bold text-xl text-gray-800 flex items-center">
                <CalendarCheck className="mr-3 text-ayur-primary" />
                Live Consultations
              </h3>
              <span className="text-[10px] font-bold bg-ayur-primary text-white px-3 py-1 rounded-full">{appointments.length} Appointments</span>
            </div>
            
            <div className="divide-y divide-gray-50">
              {appointments.length > 0 ? appointments.map(appt => {
                // Try to find real patient data if they exist in mock, else generic
                const patientData = MOCK_PATIENTS.find(p => p.id === appt.patientId) || MOCK_PATIENTS[0];
                
                return (
                  <div key={appt.id} className="transition-all">
                    <div 
                      onClick={() => setExpandedAppointment(expandedAppointment === appt.id ? null : appt.id)}
                      className={`p-6 flex flex-col sm:flex-row items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors ${expandedAppointment === appt.id ? 'bg-ayur-light/5' : ''}`}
                    >
                      <div className="flex items-center mb-4 sm:mb-0">
                        <div className="w-14 h-14 bg-ayur-secondary/10 rounded-full flex items-center justify-center text-ayur-secondary mr-5 border border-ayur-secondary/20">
                          <User size={28} />
                        </div>
                        <div>
                          <h4 className="font-bold text-lg text-gray-800 flex items-center">
                            {appt.patientName}
                            {expandedAppointment === appt.id ? <ChevronUp size={18} className="ml-2 text-gray-300" /> : <ChevronDown size={18} className="ml-2 text-gray-300" />}
                          </h4>
                          <div className="flex items-center gap-3 mt-1">
                             <div className="flex items-center text-sm font-bold text-ayur-primary">
                                <Clock size={14} className="mr-1" /> {appt.date} @ {appt.time}
                             </div>
                             <div className="text-[10px] text-gray-400 font-medium uppercase tracking-tighter flex items-center">
                                <MapPin size={10} className="mr-1" /> Remote Call
                             </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${appt.status === 'Completed' ? 'bg-gray-100 text-gray-400' : 'bg-amber-100 text-amber-700'}`}>
                          {appt.status}
                        </div>
                        {appt.status !== 'Completed' && (
                          <button 
                            onClick={(e) => { e.stopPropagation(); onStartCall(appt.id); }}
                            className="flex items-center px-6 py-2.5 rounded-xl font-bold text-sm bg-ayur-primary text-white hover:shadow-xl transform hover:-translate-y-0.5 transition-all shadow-lg"
                          >
                            <Video size={18} className="mr-2" /> Start Call
                          </button>
                        )}
                      </div>
                    </div>

                    {expandedAppointment === appt.id && patientData && (
                      <div className="px-8 pb-8 pt-2 bg-gray-50/50 border-t border-gray-100 animate-fade-in">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
                          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                             <h5 className="text-xs font-bold text-ayur-primary uppercase mb-5 flex items-center tracking-widest">
                               <Activity size={16} className="mr-2" /> Dosha Diagnostic Data
                             </h5>
                             <div className="space-y-4">
                               {Object.entries(patientData.scores).map(([name, val]) => (
                                 <div key={name} className="flex items-center justify-between">
                                   <span className="text-sm font-medium text-gray-600 w-16">{name}</span>
                                   <div className="flex-1 mx-4 h-2 bg-gray-100 rounded-full overflow-hidden">
                                      <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${val}%`, backgroundColor: getDoshaColor(name) }}></div>
                                   </div>
                                   <span className="text-xs font-bold text-gray-800 w-8 text-right">{val}%</span>
                                 </div>
                               ))}
                             </div>
                             <div className="mt-6 flex gap-3">
                               <div className="flex-1 p-3 bg-ayur-light/20 rounded-xl border border-ayur-primary/10 text-center">
                                 <p className="text-[10px] text-ayur-primary font-bold uppercase mb-1">Dominant</p>
                                 <p className="text-sm font-bold text-gray-800">{patientData.dosha}</p>
                               </div>
                               <div className="flex-1 p-3 bg-amber-50 rounded-xl border border-amber-200 text-center">
                                 <p className="text-[10px] text-amber-700 font-bold uppercase mb-1">Status</p>
                                 <p className="text-sm font-bold text-gray-800">Critical</p>
                               </div>
                             </div>
                          </div>
                          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col">
                             <h5 className="text-xs font-bold text-ayur-secondary uppercase mb-5 flex items-center tracking-widest">
                               <ClipboardList size={16} className="mr-2" /> Patient History
                             </h5>
                             <div className="bg-gray-50 p-4 rounded-xl flex-1">
                               <p className="text-sm text-gray-700 leading-relaxed italic">"{patientData.concerns}"</p>
                             </div>
                             <div className="mt-6 flex flex-wrap gap-2">
                               <span className="bg-emerald-50 text-emerald-600 border border-emerald-100 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter">Verified Identity</span>
                               <span className="bg-blue-50 text-blue-600 border border-blue-100 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter">Returning Patient</span>
                             </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }) : (
                  <div className="p-24 text-center">
                     <div className="w-24 h-24 bg-gray-50 rounded-[2.5rem] flex items-center justify-center mx-auto mb-6 transform rotate-12 transition-transform hover:rotate-0">
                        <CalendarCheck size={40} className="text-gray-300" />
                     </div>
                     <h4 className="text-2xl font-serif font-bold text-gray-400">No scheduled sessions</h4>
                     <p className="text-sm text-gray-400 mt-2 max-w-xs mx-auto">Patient bookings will appear here. Encourage users to take the Dosha Quiz first.</p>
                  </div>
                )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
           <div className="bg-gradient-to-br from-ayur-primary to-emerald-900 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                 <ClipboardList size={80} />
              </div>
              <h3 className="font-bold text-xl mb-8 flex items-center relative z-10">
                <Info className="mr-3" size={24} /> Practice Wisdom
              </h3>
              <div className="space-y-8 relative z-10">
                 <div className="flex gap-5">
                    <div className="w-10 h-10 bg-white/10 rounded-2xl flex items-center justify-center font-serif font-bold text-sm shrink-0 border border-white/20">I</div>
                    <p className="text-xs opacity-90 leading-relaxed">Cross-reference Vata scores with reporting insomnia to validate systemic dryness.</p>
                 </div>
                 <div className="flex gap-5">
                    <div className="w-10 h-10 bg-white/10 rounded-2xl flex items-center justify-center font-serif font-bold text-sm shrink-0 border border-white/20">II</div>
                    <p className="text-xs opacity-90 leading-relaxed">Observe the sclera of eyes during video calls for redness indicating Pitta aggravation.</p>
                 </div>
                 <div className="flex gap-5">
                    <div className="w-10 h-10 bg-white/10 rounded-2xl flex items-center justify-center font-serif font-bold text-sm shrink-0 border border-white/20">III</div>
                    <p className="text-xs opacity-90 leading-relaxed">Herbal kadas should be prescribed with specific 'Anupana' (vehicle) instructions.</p>
                 </div>
              </div>
           </div>

           <div className="bg-white rounded-[2rem] p-6 border border-gray-100 shadow-lg text-center">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Practice Status</p>
              <div className="flex items-center justify-center text-emerald-500 font-bold">
                 <div className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-ping"></div>
                 Vaidya Online
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
