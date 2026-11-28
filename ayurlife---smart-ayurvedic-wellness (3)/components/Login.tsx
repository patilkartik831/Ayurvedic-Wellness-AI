
import React, { useState } from 'react';
import { Leaf, ArrowRight, Lock, Mail, User, Stethoscope, Briefcase, GraduationCap } from 'lucide-react';
import { UserRole } from '../types';

interface LoginProps {
  onLogin: (email: string, role: UserRole, name?: string, specialty?: string, experience?: number) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [role, setRole] = useState<UserRole>(UserRole.PATIENT);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [specialty, setSpecialty] = useState('Nadi Pariksha Specialist');
  const [experience, setExperience] = useState(5);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      setLoading(false);
      onLogin(email, role, name, specialty, experience);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-ayur-base flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-ayur-primary/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-ayur-secondary/5 rounded-full translate-x-1/3 translate-y-1/3"></div>

      <div className="mb-8 text-center relative z-10">
        <div className="flex items-center justify-center mb-4">
            <div className="bg-gradient-to-br from-ayur-primary to-emerald-700 p-4 rounded-2xl shadow-lg transform rotate-3">
                <Leaf className="h-10 w-10 text-white" />
            </div>
        </div>
        <h1 className="text-4xl font-serif font-bold text-ayur-primary tracking-tight">AyurLife</h1>
        <p className="text-ayur-secondary font-bold tracking-widest uppercase text-[10px] mt-3 tracking-[0.2em]">Authentic Vedic Care</p>
      </div>

      <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl w-full max-w-md border border-ayur-light/50 relative z-10 backdrop-blur-sm bg-white/90">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 font-serif text-center">
            {role === UserRole.DOCTOR ? 'Vaidya Portal' : 'Patient Entrance'}
        </h2>
        
        {/* Role Toggle */}
        <div className="flex bg-gray-100 p-1 rounded-2xl mb-8">
          <button 
            type="button"
            onClick={() => setRole(UserRole.PATIENT)}
            className={`flex-1 py-3 rounded-xl text-xs font-bold flex items-center justify-center transition-all ${role === UserRole.PATIENT ? 'bg-white shadow-md text-ayur-primary' : 'text-gray-500 hover:bg-white/50'}`}
          >
            <User size={16} className="mr-2" />
            Patient
          </button>
          <button 
            type="button"
            onClick={() => setRole(UserRole.DOCTOR)}
            className={`flex-1 py-3 rounded-xl text-xs font-bold flex items-center justify-center transition-all ${role === UserRole.DOCTOR ? 'bg-white shadow-md text-ayur-primary' : 'text-gray-500 hover:bg-white/50'}`}
          >
            <Stethoscope size={16} className="mr-2" />
            Doctor
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
            {role === UserRole.DOCTOR && (
              <div className="grid grid-cols-1 gap-4 animate-fade-in">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide ml-1">Practice Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 text-gray-400" size={18} />
                    <input type="text" required className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-ayur-primary bg-white text-gray-900" placeholder="Dr. Vikram Sharma" value={name} onChange={e => setName(e.target.value)} />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide ml-1">Specialty</label>
                    <div className="relative">
                      <Briefcase className="absolute left-3 top-3 text-gray-400" size={18} />
                      <select className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-ayur-primary bg-white text-gray-900 text-xs font-bold appearance-none" value={specialty} onChange={e => setSpecialty(e.target.value)}>
                        <option>Nadi Pariksha</option>
                        <option>Panchakarma</option>
                        <option>Herbalism</option>
                        <option>Dietetics</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide ml-1">Years Exp.</label>
                    <div className="relative">
                      <GraduationCap className="absolute left-3 top-3 text-gray-400" size={18} />
                      <input type="number" required className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-ayur-primary bg-white text-gray-900 text-xs" value={experience} onChange={e => setExperience(parseInt(e.target.value))} />
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide ml-1">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
                  <input type="email" required className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-ayur-primary bg-white text-gray-900" placeholder="your@clinic.com" value={email} onChange={e => setEmail(e.target.value)} />
                </div>
            </div>
            
            <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide ml-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
                  <input type="password" required className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-ayur-primary bg-white text-gray-900" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} />
                </div>
            </div>

            <button type="submit" disabled={loading} className="w-full bg-ayur-primary text-white font-bold py-4 rounded-xl hover:bg-ayur-primary/90 transition-all flex items-center justify-center shadow-lg transform hover:-translate-y-1">
                {loading ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span> : (
                  <>{role === UserRole.DOCTOR ? 'Register & Start Practice' : 'Sign In'} <ArrowRight size={18} className="ml-2" /></>
                )}
            </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
