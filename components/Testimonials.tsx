
import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Star } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">আমাদের শিক্ষার্থীদের মতামত</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-lg transition-all border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full border-2 border-primary/20" />
                <div>
                  <h4 className="font-bold text-lg text-primary">{t.name}</h4>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">{t.course}</p>
                </div>
              </div>
              
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                ))}
              </div>

              <p className="text-gray-600 leading-relaxed italic">
                "{t.text}"
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-primary text-white px-10 py-3 rounded-full font-bold shadow-lg hover:shadow-primary/30 transition-all">
            আরও দেখুন
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
