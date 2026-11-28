
import React, { useState, useEffect } from 'react';
import { ViewState, DoshaScore, UserRole, User, Doctor, Appointment, Prescription } from './types';
import { MOCK_DOCTORS, MOCK_PATIENTS } from './constants';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DoshaQuiz from './components/DoshaQuiz';
import DoshaResults from './components/DoshaResults';
import DoctorFinder from './components/DoctorFinder';
import SymptomChecker from './components/SymptomChecker';
import Login from './components/Login';
import DoctorDashboard from './components/DoctorDashboard';
import VideoCall from './components/VideoCall';
import MedicineShop from './components/MedicineShop';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);
  const [quizScores, setQuizScores] = useState<DoshaScore | null>(null);
  
  const [registeredDoctors, setRegisteredDoctors] = useState<Doctor[]>(MOCK_DOCTORS);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [activeAppointment, setActiveAppointment] = useState<Appointment | null>(null);

  const handleLogin = (email: string, role: UserRole, name?: string, specialty?: string, experience?: number) => {
    // If the email matches a mock doctor, use that ID, otherwise create new
    const existingDoc = registeredDoctors.find(d => d.email === email);
    const userId = existingDoc ? existingDoc.id : Date.now();
    
    const newUser: User = { id: userId, email, role, name: name || existingDoc?.name, specialty, experience };
    setUser(newUser);

    if (role === UserRole.DOCTOR) {
      if (!existingDoc) {
        const newDoctor: Doctor = {
          id: userId,
          name: name || "Vaidya",
          specialty: specialty || "General Ayurvedic Practitioner",
          experience: experience || 5,
          location: "Virtual Clinic",
          rating: 5.0,
          imageUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
          available: true,
          email: email,
          availableSlots: [
            { date: "Oct 27", times: ["11:00 AM", "02:30 PM", "06:00 PM"] },
            { date: "Oct 28", times: ["10:00 AM", "01:00 PM", "04:00 PM"] }
          ]
        };
        setRegisteredDoctors(prev => [newDoctor, ...prev]);
      }
      setCurrentView(ViewState.DOCTOR_DASHBOARD);
    } else {
      setCurrentView(ViewState.HOME);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView(ViewState.HOME);
    setQuizScores(null);
    setActiveAppointment(null);
  };

  const handleBooking = (doctorId: number, date: string, time: string) => {
    const doctor = registeredDoctors.find(d => d.id === doctorId);
    if (!doctor || !user) return;

    const newAppointment: Appointment = {
      id: `app-${Date.now()}`,
      patientId: user.id,
      patientName: user.name || "Ayur Patient",
      doctorId: doctorId,
      date,
      time,
      status: 'Scheduled'
    };

    setAppointments(prev => [...prev, newAppointment]);
    alert(`Success! Appointment confirmed with ${doctor.name} on ${date} at ${time}. You can join the call from your profile when it's time.`);
  };

  const handleStartCall = (appointmentId: string) => {
    const appt = appointments.find(a => a.id === appointmentId);
    if (appt) {
      setActiveAppointment(appt);
      setCurrentView(ViewState.VIDEO_CALL);
    }
  };

  const handleSendPrescription = (medicines: string, advice: string) => {
    if (!activeAppointment || !user) return;

    const newPrescription: Prescription = {
      id: `pres-${Date.now()}`,
      appointmentId: activeAppointment.id,
      patientId: activeAppointment.patientId,
      doctorId: user.id,
      medicines,
      advice,
      date: new Date().toLocaleDateString()
    };

    setPrescriptions(prev => [...prev, newPrescription]);
    setAppointments(prev => prev.map(a => a.id === activeAppointment.id ? { ...a, status: 'Completed' } : a));
    
    setActiveAppointment(null);
    setCurrentView(user.role === UserRole.DOCTOR ? ViewState.DOCTOR_DASHBOARD : ViewState.MEDICINE_SHOP);
  };

  const renderView = () => {
    if (!user) return <Login onLogin={handleLogin} />;

    switch (currentView) {
      case ViewState.HOME:
        return <Hero setView={setCurrentView} />;
      case ViewState.QUIZ:
        return <DoshaQuiz onComplete={(scores) => { setQuizScores(scores); setCurrentView(ViewState.RESULTS); }} />;
      case ViewState.RESULTS:
        return quizScores ? (
          <DoshaResults scores={quizScores} resetQuiz={() => { setQuizScores(null); setCurrentView(ViewState.QUIZ); }} />
        ) : (
          <DoshaQuiz onComplete={(scores) => { setQuizScores(scores); setCurrentView(ViewState.RESULTS); }} />
        );
      case ViewState.DOCTORS:
        return <DoctorFinder doctors={registeredDoctors} onBookAppointment={handleBooking} />;
      case ViewState.SYMPTOM_CHECKER:
        return <SymptomChecker />;
      case ViewState.DOCTOR_DASHBOARD:
        return (
          <DoctorDashboard 
            doctorName={user.name || "Vaidya"} 
            appointments={appointments.filter(a => a.doctorId === user.id)}
            onStartCall={handleStartCall}
          />
        );
      case ViewState.VIDEO_CALL:
        return (
          <VideoCall 
            role={user.role} 
            activeAppointment={activeAppointment} 
            onEndCall={() => setCurrentView(user.role === UserRole.DOCTOR ? ViewState.DOCTOR_DASHBOARD : ViewState.MEDICINE_SHOP)} 
            onPrescribe={handleSendPrescription}
          />
        );
      case ViewState.MEDICINE_SHOP:
        return <MedicineShop prescriptions={prescriptions.filter(p => p.patientId === user.id)} />;
      case ViewState.PROFILE:
        return (
          <div className="max-w-4xl mx-auto p-8">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
               <div className="bg-ayur-primary h-32 relative">
                 <div className="absolute -bottom-12 left-8">
                    <div className="w-24 h-24 bg-white rounded-full p-1 shadow-lg">
                      <div className="w-full h-full bg-ayur-light rounded-full flex items-center justify-center text-3xl">
                        {user.role === UserRole.DOCTOR ? '🏥' : '👤'}
                      </div>
                    </div>
                 </div>
               </div>
               <div className="pt-16 pb-8 px-8">
                  <h2 className="text-3xl font-serif font-bold text-gray-800">{user.name || user.email}</h2>
                  <p className="text-gray-500 font-medium">{user.role === UserRole.DOCTOR ? user.specialty : "Holistic Wellness Member"}</p>
                  
                  <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="font-bold text-gray-800 mb-4 flex items-center">
                        <span className="w-2 h-2 bg-ayur-primary rounded-full mr-2"></span>
                        Recent Prescriptions
                      </h3>
                      {prescriptions.filter(p => p.patientId === user.id).length > 0 ? (
                        <div className="space-y-4">
                          {prescriptions.filter(p => p.patientId === user.id).map(p => (
                            <div key={p.id} className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                              <div className="flex justify-between mb-2">
                                <span className="text-xs font-bold text-ayur-primary uppercase">{p.date}</span>
                                <span className="text-xs text-gray-400">#PRES-{p.id.slice(-4)}</span>
                              </div>
                              <p className="text-sm text-gray-700 font-bold mb-1">Medicines:</p>
                              <p className="text-sm text-gray-600 mb-2">{p.medicines}</p>
                              <button 
                                onClick={() => setCurrentView(ViewState.MEDICINE_SHOP)}
                                className="text-xs text-ayur-secondary font-bold hover:underline"
                              >
                                Order Prescribed Medicines
                              </button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-gray-400 italic">No prescriptions found yet.</p>
                      )}
                    </div>
                    
                    <div>
                      <h3 className="font-bold text-gray-800 mb-4 flex items-center">
                        <span className="w-2 h-2 bg-ayur-secondary rounded-full mr-2"></span>
                        Account Details
                      </h3>
                      <div className="space-y-3">
                         <div className="flex justify-between text-sm py-2 border-b border-gray-50">
                           <span className="text-gray-500">Email</span>
                           <span className="text-gray-800">{user.email}</span>
                         </div>
                         <div className="flex justify-between text-sm py-2 border-b border-gray-50">
                           <span className="text-gray-500">Role</span>
                           <span className="bg-ayur-light px-2 py-0.5 rounded text-[10px] font-bold text-ayur-primary uppercase">{user.role}</span>
                         </div>
                      </div>
                      <button onClick={handleLogout} className="mt-8 w-full py-2 bg-red-50 text-red-600 font-bold rounded-lg border border-red-100 hover:bg-red-100 transition-colors">Sign Out</button>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        );
      default:
        return <Hero setView={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-ayur-base text-ayur-dark font-sans flex flex-col">
      {user && <Navbar currentView={currentView} setView={setCurrentView} role={user.role} />}
      <main className="flex-grow">{renderView()}</main>
      {user && (
        <footer className="bg-ayur-dark text-ayur-light py-10">
          <div className="max-w-7xl mx-auto px-4 text-center opacity-40 text-[10px]">
            AYURLIFE ECOSYSTEM © {new Date().getFullYear()} - BRIDGING ANCIENT VEDA WITH MODERN AI
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;
