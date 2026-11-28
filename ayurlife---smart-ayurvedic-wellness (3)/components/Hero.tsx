import React from 'react';
import { ViewState } from '../types';
import { ArrowRight, Activity, Users, ShieldCheck } from 'lucide-react';

interface HeroProps {
  setView: (view: ViewState) => void;
}

const Hero: React.FC<HeroProps> = ({ setView }) => {
  return (
    <div>
      {/* Main Hero */}
      <div className="relative bg-ayur-primary overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1544367563-12123d8965cd?q=80&w=2070&auto=format&fit=crop" 
            alt="Ayurveda Background" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ayur-primary via-ayur-primary/90 to-transparent"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 space-y-8">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white leading-tight">
              Balance Your Life with <span className="text-ayur-secondary">Ancient Wisdom</span>
            </h1>
            <p className="text-lg text-ayur-light/90 max-w-lg leading-relaxed">
              Discover your unique Dosha type, get personalized holistic health plans, and connect with certified Ayurvedic practitioners from the comfort of your home.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => setView(ViewState.QUIZ)}
                className="px-8 py-4 bg-ayur-secondary text-white rounded-lg font-bold shadow-lg hover:bg-ayur-secondary/90 transition-all flex items-center justify-center"
              >
                Take Dosha Quiz <ArrowRight className="ml-2" size={20} />
              </button>
              <button 
                onClick={() => setView(ViewState.DOCTORS)}
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-bold hover:bg-white/10 transition-all"
              >
                Find a Doctor
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif font-bold text-ayur-dark">Why Choose AyurLife?</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-ayur-primary text-center hover:transform hover:-translate-y-1 transition-transform">
            <div className="w-16 h-16 bg-ayur-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Activity className="text-ayur-primary" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Scientific Dosha Analysis</h3>
            <p className="text-gray-600">Our 50+ point assessment algorithm accurately identifies your Prakriti (constitution) and Vikriti (imbalance).</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-ayur-secondary text-center hover:transform hover:-translate-y-1 transition-transform">
            <div className="w-16 h-16 bg-ayur-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="text-ayur-secondary" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Verified Practitioners</h3>
            <p className="text-gray-600">Access a network of certified Vaidyas. Filter by specialization, experience, and patient ratings.</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-ayur-accent text-center hover:transform hover:-translate-y-1 transition-transform">
            <div className="w-16 h-16 bg-ayur-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="text-ayur-accent" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Holistic Security</h3>
            <p className="text-gray-600">Your health data is encrypted. We prioritize your privacy while delivering personalized wellness solutions.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;