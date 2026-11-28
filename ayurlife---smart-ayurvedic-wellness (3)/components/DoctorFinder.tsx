
import React, { useState } from 'react';
import { Doctor, AvailableSlot } from '../types';
import { MapPin, Star, Calendar, Check, Video, Filter, UserCheck, ShieldCheck, Clock } from 'lucide-react';

interface DoctorFinderProps {
  doctors: Doctor[];
  onBookAppointment: (doctorId: number, date: string, time: string) => void;
}

const DoctorFinder: React.FC<DoctorFinderProps> = ({ doctors, onBookAppointment }) => {
  const [filterText, setFilterText] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [bookingDoctor, setBookingDoctor] = useState<number | null>(null);
  
  const [apptDate, setApptDate] = useState('');
  const [apptTime, setApptTime] = useState('');

  const specialties = ['All', ...Array.from(new Set(doctors.map(d => d.specialty)))];

  const filteredDoctors = doctors.filter(doc => {
    const matchesText = doc.name.toLowerCase().includes(filterText.toLowerCase()) || 
                        doc.location.toLowerCase().includes(filterText.toLowerCase());
    const matchesSpec = selectedSpecialty === 'All' || doc.specialty === selectedSpecialty;
    return matchesText && matchesSpec;
  });

  const handleConfirm = (id: number) => {
    if (!apptDate || !apptTime) {
      alert("Please select a date and a time slot.");
      return;
    }
    onBookAppointment(id, apptDate, apptTime);
    setBookingDoctor(null);
    setApptDate('');
    setApptTime('');
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
        <div className="max-w-xl">
          <h2 className="text-4xl font-serif text-ayur-primary font-bold mb-3">Vaidya Directory</h2>
          <p className="text-gray-600">Find and book consultations with certified Ayurvedic practitioners globally.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row w-full md:w-auto gap-4">
          <div className="relative flex-1 sm:w-64">
            <input 
              type="text" 
              placeholder="Filter by name..." 
              className="w-full p-3 pl-10 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-ayur-primary outline-none bg-white text-gray-900 shadow-sm"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
            />
            <MapPin className="absolute left-3 top-3.5 text-gray-400" size={18} />
          </div>
          <div className="relative sm:w-48">
            <select 
              className="w-full p-3 pl-10 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-ayur-primary appearance-none bg-white text-gray-900 shadow-sm text-sm font-bold"
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
            >
              {specialties.map(spec => <option key={spec} value={spec}>{spec}</option>)}
            </select>
            <Filter className="absolute left-3 top-3.5 text-gray-400" size={18} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredDoctors.map(doctor => (
          <div key={doctor.id} className="bg-white rounded-[2rem] shadow-xl overflow-hidden border border-gray-100 flex flex-col group transition-all hover:shadow-2xl hover:-translate-y-1">
            <div className="p-8 border-b border-gray-50 relative bg-gradient-to-br from-ayur-light/10 to-transparent">
              <div className="absolute top-4 right-4 flex flex-col items-end gap-2">
                {doctor.id > 1000000 && ( 
                   <div className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-[10px] font-bold flex items-center border border-emerald-100">
                      <UserCheck size={12} className="mr-1" /> Active Profile
                   </div>
                )}
                <div className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-[10px] font-bold flex items-center border border-blue-100">
                   <Clock size={12} className="mr-1" /> Available Soon
                </div>
              </div>
              <div className="flex items-center">
                <div className="relative">
                  <img src={doctor.imageUrl} alt={doctor.name} className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md" />
                  <div className="absolute bottom-0 right-0 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
                <div className="ml-5">
                  <h3 className="font-bold text-xl text-gray-800">{doctor.name}</h3>
                  <p className="text-xs text-ayur-primary font-bold uppercase tracking-widest mt-1">{doctor.specialty}</p>
                  <div className="flex items-center mt-2 text-amber-500 font-bold text-sm">
                    <Star size={14} fill="currentColor" className="mr-1" /> {doctor.rating}
                    <span className="text-gray-400 font-medium ml-2 text-xs">({doctor.experience} yrs exp)</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-8 flex-1 bg-white">
              <p className="text-sm text-gray-500 leading-relaxed mb-6">Expert Vaidya providing personalized dietary, herbal, and lifestyle plans based on ancient Vedic principles.</p>
              
              <div className="flex items-center text-xs text-gray-400 mb-6">
                <ShieldCheck size={16} className="text-ayur-primary mr-2" /> Verified Holistic Practitioner
              </div>

              {bookingDoctor === doctor.id ? (
                <div className="bg-ayur-light/30 p-5 rounded-2xl animate-fade-in border border-ayur-primary/10">
                   <h4 className="text-[10px] font-bold text-ayur-primary uppercase mb-4 tracking-widest text-center">Select Available Slot</h4>
                   
                   <div className="space-y-4 mb-5">
                      {/* Date Selection */}
                      <div className="flex flex-wrap gap-2 justify-center">
                         {doctor.availableSlots?.map((slot) => (
                           <button 
                             key={slot.date}
                             onClick={() => { setApptDate(slot.date); setApptTime(''); }}
                             className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${apptDate === slot.date ? 'bg-ayur-primary text-white border-ayur-primary shadow-md' : 'bg-white text-gray-600 border-gray-200 hover:border-ayur-primary'}`}
                           >
                             {slot.date}
                           </button>
                         ))}
                      </div>

                      {/* Time Selection (Only if date is selected) */}
                      {apptDate && (
                        <div className="animate-fade-in pt-2 border-t border-ayur-primary/10">
                           <p className="text-[9px] text-center font-bold text-gray-400 uppercase mb-2">Free Times on {apptDate}</p>
                           <div className="flex flex-wrap gap-2 justify-center">
                              {doctor.availableSlots?.find(s => s.date === apptDate)?.times.map(t => (
                                <button 
                                  key={t}
                                  onClick={() => setApptTime(t)}
                                  className={`px-3 py-1 rounded-full text-[10px] font-bold border transition-all ${apptTime === t ? 'bg-ayur-secondary text-white border-ayur-secondary shadow-md' : 'bg-white text-ayur-primary border-ayur-primary/20 hover:bg-ayur-light'}`}
                                >
                                  {t}
                                </button>
                              ))}
                           </div>
                        </div>
                      )}
                   </div>

                   <div className="flex gap-2">
                      <button 
                        onClick={() => handleConfirm(doctor.id)} 
                        disabled={!apptDate || !apptTime}
                        className={`flex-1 py-2.5 rounded-xl font-bold text-xs transition-all ${!apptDate || !apptTime ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-ayur-primary text-white hover:bg-ayur-primary/90'}`}
                      >
                        Confirm Booking
                      </button>
                      <button onClick={() => { setBookingDoctor(null); setApptDate(''); setApptTime(''); }} className="flex-1 bg-white text-gray-500 py-2.5 rounded-xl font-bold text-xs border border-gray-200 hover:bg-gray-50">Cancel</button>
                   </div>
                </div>
              ) : (
                <button 
                  onClick={() => setBookingDoctor(doctor.id)}
                  className="w-full py-4 rounded-2xl bg-ayur-dark text-white font-bold flex items-center justify-center hover:bg-ayur-primary transition-all shadow-lg"
                >
                  <Calendar size={18} className="mr-3" /> View Free Dates
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorFinder;
