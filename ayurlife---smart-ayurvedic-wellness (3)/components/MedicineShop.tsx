
import React, { useState } from 'react';
import { MEDICINES } from '../constants';
import { Prescription } from '../types';
import { ShoppingCart, Check, Search, Package, Star, ArrowRight } from 'lucide-react';

interface MedicineShopProps {
  prescriptions: Prescription[];
}

const MedicineShop: React.FC<MedicineShopProps> = ({ prescriptions }) => {
  const [cart, setCart] = useState<number[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [orderSuccess, setOrderSuccess] = useState(false);

  const toggleCart = (id: number) => {
    if (cart.includes(id)) {
      setCart(cart.filter(item => item !== id));
    } else {
      setCart([...cart, id]);
    }
  };

  const handleOrder = () => {
    if (cart.length === 0) return;
    setOrderSuccess(true);
    setCart([]);
    setTimeout(() => setOrderSuccess(false), 5000);
  };

  const filteredMedicines = MEDICINES.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    m.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Prescription Highlights */}
      {prescriptions.length > 0 && (
        <div className="mb-12 bg-gradient-to-br from-ayur-primary to-emerald-900 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden">
           <div className="absolute top-0 right-0 p-12 opacity-10">
              <Package size={120} />
           </div>
           <div className="relative z-10">
              <div className="flex items-center space-x-3 mb-4">
                 <div className="bg-white/20 p-2 rounded-xl backdrop-blur-md">
                    <Check size={20} className="text-white" />
                 </div>
                 <h3 className="text-xs font-bold uppercase tracking-[0.3em] opacity-80">Prescribed for You</h3>
              </div>
              <h2 className="text-4xl font-serif font-bold mb-6">Your Vaidya Recommendation</h2>
              <div className="bg-white/10 backdrop-blur-xl p-8 rounded-[2rem] border border-white/10 max-w-2xl">
                 <p className="text-xl font-medium mb-2 leading-relaxed italic">"{prescriptions[0].medicines}"</p>
                 <p className="text-sm opacity-60 mb-6">Advice: {prescriptions[0].advice}</p>
                 <button className="flex items-center space-x-2 text-sm font-bold bg-white text-ayur-primary px-6 py-3 rounded-2xl hover:bg-ayur-light transition-all">
                    <span>Quick Buy Prescription Bundle</span>
                    <ArrowRight size={16} />
                 </button>
              </div>
           </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h2 className="text-4xl font-serif font-bold text-ayur-primary">Vedic Apothecary</h2>
          <p className="text-gray-500 mt-2">Certified authentic herbs and therapeutic formulations.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row w-full md:w-auto gap-4">
          <div className="relative flex-1 sm:w-80">
            <input 
              type="text" 
              placeholder="Search by herb or category..."
              className="w-full pl-12 pr-6 py-4 rounded-3xl border border-gray-100 focus:ring-2 focus:ring-ayur-primary outline-none shadow-sm transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-4 top-4.5 text-gray-300" size={20} />
          </div>
          
          <button 
            onClick={handleOrder}
            disabled={cart.length === 0}
            className={`flex items-center space-x-3 px-8 py-4 rounded-3xl font-bold transition-all shadow-xl ${
              cart.length > 0 ? 'bg-ayur-secondary text-white hover:scale-105' : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            <ShoppingCart size={20} />
            <span>Order ({cart.length})</span>
          </button>
        </div>
      </div>

      {orderSuccess && (
        <div className="bg-emerald-50 border border-emerald-100 text-emerald-700 p-6 rounded-3xl mb-10 flex items-center animate-bounce shadow-xl">
          <div className="bg-emerald-600 text-white p-2 rounded-full mr-4">
            <Check size={20} />
          </div>
          <span className="font-bold">Order Received! Your healing herbs are being packaged in our traditional processing center.</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredMedicines.map(medicine => (
          <div key={medicine.id} className="bg-white rounded-[2rem] shadow-xl overflow-hidden border border-gray-50 flex flex-col group transition-all hover:-translate-y-2 hover:shadow-2xl">
            <div className="relative h-56 overflow-hidden">
              <img src={medicine.imageUrl} alt={medicine.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              <div className="absolute bottom-4 left-4">
                 <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-ayur-primary uppercase tracking-widest shadow-lg">
                    {medicine.category}
                 </span>
              </div>
            </div>
            
            <div className="p-8 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-xl text-gray-800 tracking-tight">{medicine.name}</h3>
                <span className="text-ayur-secondary font-bold text-lg">₹{medicine.price}</span>
              </div>
              <p className="text-xs text-gray-500 mb-6 leading-relaxed line-clamp-3">{medicine.description}</p>
              
              <div className="mt-auto space-y-6">
                 <div className="bg-ayur-light/30 p-4 rounded-2xl border border-ayur-primary/5">
                    <p className="text-[10px] font-bold text-ayur-primary uppercase tracking-widest mb-1">Vedic Benefit</p>
                    <p className="text-[10px] text-gray-700 leading-relaxed italic">{medicine.benefits}</p>
                 </div>
                 
                 <button 
                  onClick={() => toggleCart(medicine.id)}
                  className={`w-full py-4 rounded-2xl font-bold text-sm flex items-center justify-center transition-all shadow-lg ${
                    cart.includes(medicine.id)
                    ? 'bg-ayur-primary text-white'
                    : 'bg-white border-2 border-ayur-primary/10 text-ayur-primary hover:bg-ayur-primary hover:text-white hover:border-ayur-primary'
                  }`}
                >
                  {cart.includes(medicine.id) ? (
                    <><Check size={18} className="mr-3" /> In Your Basket</>
                  ) : (
                    <><ShoppingCart size={18} className="mr-3" /> Add to Order</>
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MedicineShop;
