
import React, { useState } from 'react';
import { analyzeSymptomsWithAI } from '../services/geminiService';
import { Sparkles, Send, AlertTriangle } from 'lucide-react';

const SymptomChecker: React.FC = () => {
  const [symptoms, setSymptoms] = useState('');
  const [doshaContext, setDoshaContext] = useState('Unknown');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleAnalysis = async () => {
    if (!symptoms.trim()) return;
    setLoading(true);
    setResult(null);
    
    const response = await analyzeSymptomsWithAI(symptoms, doshaContext);
    setResult(response);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-gradient-to-r from-ayur-primary to-emerald-700 rounded-2xl p-8 text-white mb-8 shadow-xl">
        <div className="flex items-start space-x-4">
          <div className="p-3 bg-white/10 rounded-full backdrop-blur-sm">
            <Sparkles size={32} className="text-yellow-300" />
          </div>
          <div>
            <h2 className="text-3xl font-serif font-bold mb-2">AI Ayurvedic Assistant</h2>
            <p className="text-white/80 max-w-xl">
              Describe your symptoms, and our AI, trained on ancient Samhitas, will suggest potential Dosha imbalances and home remedies.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <label className="block text-sm font-bold text-gray-700 mb-2">Your Dominant Dosha (Context)</label>
            <select 
              className="w-full p-2.5 rounded-lg border border-gray-300 bg-white text-gray-900"
              value={doshaContext}
              onChange={(e) => setDoshaContext(e.target.value)}
            >
              <option value="Unknown">I don't know yet</option>
              <option value="Vata">Vata</option>
              <option value="Pitta">Pitta</option>
              <option value="Kapha">Kapha</option>
            </select>
            <p className="text-xs text-gray-500 mt-2">Helping the AI tailor advice to your constitution.</p>
          </div>

          <div className="bg-amber-50 p-4 rounded-xl border border-amber-200">
             <div className="flex items-center text-amber-800 font-bold mb-2">
               <AlertTriangle size={18} className="mr-2" />
               Disclaimer
             </div>
             <p className="text-xs text-amber-900/80 leading-relaxed">
               This tool uses AI for informational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment.
             </p>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 h-full flex flex-col">
            <label className="block text-lg font-bold text-gray-800 mb-3">What are you feeling today?</label>
            <textarea
              className="w-full flex-1 min-h-[150px] p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-ayur-primary focus:outline-none resize-none mb-4 bg-white text-gray-900 shadow-inner"
              placeholder="E.g., I have a splitting headache on the right side, dry eyes, and feeling irritable..."
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
            />
            
            <button
              onClick={handleAnalysis}
              disabled={loading || !symptoms}
              className={`flex items-center justify-center py-3 px-6 rounded-lg font-bold transition-all ${
                loading 
                  ? 'bg-gray-200 text-gray-500 cursor-wait'
                  : 'bg-ayur-secondary text-white hover:bg-ayur-secondary/90 shadow-lg hover:shadow-xl'
              }`}
            >
              {loading ? (
                <>Analyzing Vedic Texts...</>
              ) : (
                <>
                  <Send size={18} className="mr-2" />
                  Analyze Symptoms
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {result && (
        <div className="mt-8 bg-white rounded-xl shadow-lg border border-ayur-light overflow-hidden animate-fade-in">
          <div className="bg-ayur-light px-6 py-4 border-b border-ayur-primary/10">
            <h3 className="text-xl font-serif font-bold text-ayur-dark">Analysis Result</h3>
          </div>
          <div className="p-8 prose prose-stone max-w-none">
            <div className="whitespace-pre-line text-gray-700 leading-relaxed">
               {result.split('**').map((part, i) => 
                  i % 2 === 1 ? <strong key={i} className="text-ayur-primary">{part}</strong> : part
               )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SymptomChecker;
