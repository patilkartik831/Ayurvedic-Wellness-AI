
import React, { useState } from 'react';
import { 
  ArrowRight, Activity, Users, Video, ShieldCheck, ClipboardCheck, 
  HelpCircle, Rocket, Cpu, Globe, Database, Smartphone 
} from 'lucide-react';

const Documentation: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'diagram' | 'viva' | 'future'>('diagram');

  const diagramSteps = [
    { title: "Dosha Assessment", icon: Activity, desc: "Patient takes a 25-point holistic quiz to calculate Prakriti (Nature) and Vikriti (Imbalance).", color: "bg-ayur-light" },
    { title: "Doctor Matching", icon: Users, desc: "System filters registered Vaidyas based on the patient's dominant Dosha and specific concerns.", color: "bg-ayur-secondary/10" },
    { title: "Consultation Loop", icon: Video, desc: "Doctor reviews AI-analyzed report and initiates a secure video call for Nadi Pariksha simulation.", color: "bg-ayur-primary/10" },
    { title: "AI Prescription", icon: ClipboardCheck, desc: "Vaidya issues a digital prescription linked to the patient's dosha imbalance for herbs and diet.", color: "bg-amber-50" },
    { title: "Digital Apothecary", icon: Globe, desc: "Prescribed medicines are automatically added to the patient's shopping cart for direct ordering.", color: "bg-emerald-50" }
  ];

  const vivaQuestions = [
    { q: "How is the Dosha score calculated?", a: "Each question has 3 options mapped to Vata, Pitta, and Kapha. We use a weighted summation algorithm to find the percentage of each dosha, identifying the dominant 'Prakriti'." },
    { q: "What is the role of the Gemini API in this project?", a: "It powers the Symptom Checker and provides contextual insights to doctors during consultations, cross-referencing user symptoms with ancient Ayurvedic Samhitas (texts)." },
    { q: "How do you handle real-time data flow between Doctor and Patient?", a: "The app uses a unified state management system where appointments booked by patients trigger dynamic updates on the doctor's dashboard via the simulated database." },
    { q: "Why is the video call feature important?", a: "In Ayurveda, 'Nadi Pariksha' (pulse diagnosis) and 'Darshana' (observation) are critical. The video call allows the doctor to observe the patient's tongue, nails, and complexion live." }
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 md:p-10">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-serif font-bold text-ayur-primary mb-3">Project Documentation Hub</h2>
        <p className="text-gray-500">Comprehensive overview for Project Evaluation & Viva</p>
      </div>

      <div className="flex justify-center mb-10 bg-white p-2 rounded-2xl shadow-sm border border-gray-100 max-w-md mx-auto">
        <button onClick={() => setActiveTab('diagram')} className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'diagram' ? 'bg-ayur-primary text-white' : 'text-gray-400 hover:text-ayur-primary'}`}>FLOW DIAGRAM</button>
        <button onClick={() => setActiveTab('viva')} className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'viva' ? 'bg-ayur-primary text-white' : 'text-gray-400 hover:text-ayur-primary'}`}>VIVA Q&A</button>
        <button onClick={() => setActiveTab('future')} className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'future' ? 'bg-ayur-primary text-white' : 'text-gray-400 hover:text-ayur-primary'}`}>FUTURE SCOPE</button>
      </div>

      {activeTab === 'diagram' && (
        <div className="space-y-8 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {diagramSteps.map((step, i) => (
              <div key={i} className="relative">
                <div className={`p-6 rounded-3xl h-full border border-gray-100 shadow-sm ${step.color} flex flex-col items-center text-center transition-transform hover:scale-105`}>
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-sm">
                    <step.icon className="text-ayur-primary" size={24} />
                  </div>
                  <h4 className="font-bold text-sm text-gray-800 mb-2">{step.title}</h4>
                  <p className="text-[10px] text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
                {i < 4 && <ArrowRight className="hidden md:block absolute -right-6 top-1/2 -translate-y-1/2 text-ayur-secondary/30" size={24} />}
              </div>
            ))}
          </div>
          <div className="bg-ayur-primary/5 p-8 rounded-[2.5rem] border border-dashed border-ayur-primary/20">
             <h4 className="text-xs font-bold text-ayur-primary uppercase mb-4 text-center tracking-widest">Technical Architecture</h4>
             <div className="flex flex-wrap justify-center gap-6 text-[10px] font-mono text-gray-500">
                <span className="flex items-center"><Database size={14} className="mr-2" /> Centralized State Store</span>
                <span className="flex items-center"><Cpu size={14} className="mr-2" /> Gemini AI Integration</span>
                <span className="flex items-center"><Video size={14} className="mr-2" /> WebRTC Simulation</span>
                <span className="flex items-center"><ShieldCheck size={14} className="mr-2" /> Encrypted Logic</span>
             </div>
          </div>
        </div>
      )}

      {activeTab === 'viva' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
          {vivaQuestions.map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xl hover:shadow-ayur-primary/5 transition-all">
              <div className="flex items-start space-x-4">
                 <div className="bg-ayur-light text-ayur-primary w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-bold">
                    Q{i+1}
                 </div>
                 <div>
                    <h4 className="font-bold text-gray-800 mb-3 leading-tight">{item.q}</h4>
                    <p className="text-sm text-gray-500 leading-relaxed italic">"{item.a}"</p>
                 </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'future' && (
        <div className="space-y-10 animate-fade-in">
           <div className="bg-gradient-to-br from-ayur-primary to-emerald-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden">
              <Rocket className="absolute -right-10 -bottom-10 opacity-10" size={300} />
              <div className="relative z-10">
                <h3 className="text-3xl font-serif font-bold mb-6">Future Scope & Roadmap</h3>
                <p className="max-w-2xl text-ayur-light/80 leading-relaxed mb-10">
                   Our goal is to transform AyurLife into a fully automated digital vaidya, bridging the gap between 5,000-year-old wisdom and 21st-century technology.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                   <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/10">
                      <Smartphone className="mb-4 text-ayur-secondary" size={32} />
                      <h4 className="font-bold mb-2">IoT Integration</h4>
                      <p className="text-xs opacity-70">Integrating smart wearables to collect real-time heart rate variability (HRV) for digital pulse analysis.</p>
                   </div>
                   <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/10">
                      <Globe className="mb-4 text-ayur-secondary" size={32} />
                      <h4 className="font-bold mb-2">Multilingual AI</h4>
                      <p className="text-xs opacity-70">Support for regional Indian languages to make Ayurvedic consultation accessible to rural populations.</p>
                   </div>
                   <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/10">
                      <ShieldCheck className="mb-4 text-ayur-secondary" size={32} />
                      <h4 className="font-bold mb-2">Blockchain Records</h4>
                      <p className="text-xs opacity-70">Storing patient health history on a decentralized ledger to ensure tamper-proof medical records.</p>
                   </div>
                </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Documentation;
