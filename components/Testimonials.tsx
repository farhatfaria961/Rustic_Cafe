import React from 'react';
import { TESTIMONIALS } from '../constants';
import { StarIcon } from './Icons';

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-dark-950 relative border-t border-dark-800">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h2 className="text-3xl md:text-4xl font-serif text-center text-white mb-16">Client Reviews</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-dark-900 p-8 rounded-2xl relative border border-dark-800">
              <div className="absolute -top-4 left-8 text-6xl text-gold-500 font-serif opacity-30">"</div>
              <div className="flex gap-1 mb-4 text-gold-500">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="w-4 h-4" fill={i < t.rating} />
                ))}
              </div>
              <p className="text-gray-300 italic mb-6 leading-relaxed">
                {t.comment}
              </p>
              <div className="flex items-center gap-3 border-t border-dark-800 pt-4">
                <div className="w-10 h-10 bg-gradient-to-br from-gold-500 to-amber-700 rounded-full flex items-center justify-center text-dark-900 font-bold">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-white font-bold text-sm">{t.name}</p>
                  <p className="text-gold-500/80 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
