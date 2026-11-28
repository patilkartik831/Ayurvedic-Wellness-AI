import React from 'react';
import { DoshaScore, DoshaType } from '../types';
import { DOSHA_DETAILS } from '../constants';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Download, Share2 } from 'lucide-react';

interface DoshaResultsProps {
  scores: DoshaScore;
  resetQuiz: () => void;
}

const DoshaResults: React.FC<DoshaResultsProps> = ({ scores, resetQuiz }) => {
  // Determine dominant dosha
  const sortedDoshas = Object.entries(scores).sort(([, a], [, b]) => (b as number) - (a as number));
  const dominantDosha = sortedDoshas[0][0] as DoshaType;
  const details = DOSHA_DETAILS[dominantDosha];

  const data = [
    { name: 'Vata', value: scores[DoshaType.Vata], color: '#A5C9CA' }, // Air color
    { name: 'Pitta', value: scores[DoshaType.Pitta], color: '#E76F51' }, // Fire color
    { name: 'Kapha', value: scores[DoshaType.Kapha], color: '#4C7C5d' }, // Earth color
  ];

  return (
    <div className="max-w-4xl mx-auto p-4 animate-fade-in">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-serif text-ayur-primary font-bold mb-2">Your Dosha Profile</h2>
        <p className="text-xl text-gray-600">You are primarily <span className="text-ayur-secondary font-bold">{dominantDosha}</span></p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {/* Chart Section */}
        <div className="bg-white p-6 rounded-xl shadow-md flex flex-col items-center justify-center min-h-[300px]">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Constitutional Balance</h3>
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Overview Section */}
        <div className="bg-ayur-primary/10 p-6 rounded-xl border border-ayur-primary/20">
          <h3 className="text-xl font-serif font-bold text-ayur-primary mb-4">{dominantDosha} Characteristics</h3>
          <ul className="space-y-3 text-gray-700">
            <li><strong>Elements:</strong> {details.element}</li>
            <li><strong>Qualities:</strong> {details.qualities}</li>
            <li><strong>Strengths:</strong> {details.strengths}</li>
            <li><strong>Challenges:</strong> {details.weaknesses}</li>
          </ul>
        </div>
      </div>

      {/* Recommendations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-emerald-500">
          <h3 className="text-xl font-serif font-bold text-gray-800 mb-3">Diet Recommendations</h3>
          <p className="text-gray-600 leading-relaxed">{details.diet}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-amber-500">
          <h3 className="text-xl font-serif font-bold text-gray-800 mb-3">Yoga & Lifestyle</h3>
          <p className="text-gray-600 leading-relaxed">{details.yoga}</p>
        </div>
      </div>

      <div className="flex justify-center space-x-4">
        <button 
          onClick={resetQuiz} 
          className="px-6 py-3 border border-ayur-primary text-ayur-primary rounded-lg hover:bg-ayur-primary/5 transition-colors"
        >
          Retake Assessment
        </button>
        <button className="flex items-center space-x-2 px-6 py-3 bg-ayur-primary text-white rounded-lg hover:bg-ayur-primary/90 transition-colors shadow-lg">
          <Download size={18} />
          <span>Save Report</span>
        </button>
      </div>
    </div>
  );
};

export default DoshaResults;