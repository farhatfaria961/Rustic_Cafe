import React, { useState } from 'react';

const Reservation: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', date: '', guests: 2, time: '' });
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('success');
    // Simulating API call
    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <section id="reserve" className="py-20 bg-dark-900 relative">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-dark-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row border border-dark-700">
          
          <div className="md:w-1/2 p-8 md:p-12 relative overflow-hidden">
            <div className="absolute inset-0 z-0">
               <img src="https://images.unsplash.com/photo-1550966871-3ed3c47e2ce2?q=80&w=800&auto=format&fit=crop" alt="Restaurant Interior" className="w-full h-full object-cover opacity-30" />
               <div className="absolute inset-0 bg-gold-500/10 mix-blend-overlay"></div>
            </div>
            <div className="relative z-10 h-full flex flex-col justify-center text-white">
               <h3 className="text-3xl font-serif font-bold mb-4">Book a Table</h3>
               <p className="text-gray-300 mb-6">Experience culinary excellence. Reservations are recommended, especially for weekends.</p>
               <div className="space-y-2 text-sm text-gray-400">
                  <p>Open Daily: 5:00 PM - 11:00 PM</p>
                  <p>Dress Code: Smart Casual</p>
               </div>
            </div>
          </div>

          <div className="md:w-1/2 p-8 md:p-12 bg-dark-800">
            {status === 'success' ? (
               <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                 <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center text-2xl font-bold">✓</div>
                 <h4 className="text-xl font-bold text-white">Reservation Request Sent!</h4>
                 <p className="text-gray-400">We will confirm your table shortly via email.</p>
               </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-dark-900 border border-dark-700 rounded-lg p-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Date</label>
                    <input 
                      type="date" 
                      required
                      value={formData.date}
                      onChange={e => setFormData({...formData, date: e.target.value})}
                      className="w-full bg-dark-900 border border-dark-700 rounded-lg p-3 text-white focus:outline-none focus:border-gold-500 transition-colors [color-scheme:dark]"
                    />
                   </div>
                   <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Time</label>
                    <input 
                      type="time" 
                      required
                      value={formData.time}
                      onChange={e => setFormData({...formData, time: e.target.value})}
                      className="w-full bg-dark-900 border border-dark-700 rounded-lg p-3 text-white focus:outline-none focus:border-gold-500 transition-colors [color-scheme:dark]"
                    />
                   </div>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Guests</label>
                  <select 
                    value={formData.guests}
                    onChange={e => setFormData({...formData, guests: Number(e.target.value)})}
                    className="w-full bg-dark-900 border border-dark-700 rounded-lg p-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                  >
                    {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} People</option>)}
                  </select>
                </div>
                <button type="submit" className="w-full bg-gold-500 text-dark-900 font-bold py-4 rounded-lg hover:bg-gold-400 transition-colors">
                  Confirm Booking
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reservation;
