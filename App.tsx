import React, { useState, useEffect } from 'react';
import { UtensilsIcon } from './components/Icons';
import MenuSection from './components/MenuSection';
import Testimonials from './components/Testimonials';
import Reservation from './components/Reservation';
import Footer from './components/Footer';
import ChefAssistant from './components/ChefAssistant';
import { LoginPage, SignupPage } from './components/Auth';

// Hero Section Component
const HeroSection: React.FC<{ onMenuClick: () => void, onReserveClick: () => void }> = ({ onMenuClick, onReserveClick }) => (
  <header id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
    {/* Background Image with Overlay */}
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2000&auto=format&fit=crop" 
        alt="Restaurant Interior" 
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950/80 via-dark-950/60 to-dark-950"></div>
    </div>

    {/* Hero Content */}
    <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-8 animate-fade-in-up">
      <h2 className="text-gold-500 tracking-[0.2em] uppercase text-sm md:text-base font-bold mb-4">
        Taste the Extraordinary
      </h2>
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white font-bold leading-tight">
        Rustic <span className="text-gold-500">Eatery</span> <br /> Cafe
      </h1>
      <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
        Experience a symphony of flavors curated by world-class chefs in an atmosphere of timeless luxury.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
        <button 
          onClick={onMenuClick}
          className="px-8 py-4 bg-transparent border border-white text-white rounded-full hover:bg-white hover:text-dark-950 transition-all duration-300 font-bold uppercase tracking-widest text-sm"
        >
          View Menu
        </button>
        <button 
          onClick={onReserveClick}
          className="px-8 py-4 bg-gold-500 text-dark-900 rounded-full hover:bg-gold-400 shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all duration-300 font-bold uppercase tracking-widest text-sm"
        >
          Reservation
        </button>
      </div>
    </div>
  </header>
);

type View = 'home' | 'menu' | 'login' | 'signup';

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (newView: View) => {
    setView(newView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToReservation = () => {
    if (view !== 'home') {
      setView('home');
      // Delay scrolling until render is complete
      setTimeout(() => {
        document.getElementById('reserve')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById('reserve')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLoginSuccess = () => {
    navigateTo('home');
    // In a real app, you would update user state here
  };

  return (
    <div className="min-h-screen flex flex-col relative bg-dark-950">
      
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-40 transition-all duration-300 border-b ${
        scrolled ? 'bg-dark-950/90 backdrop-blur-md border-dark-800 py-3' : 'bg-transparent border-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
          <div 
            className="flex items-center gap-2 text-white cursor-pointer"
            onClick={() => navigateTo('home')}
          >
            <UtensilsIcon className="text-gold-500 w-8 h-8" />
            <span className="text-2xl font-serif font-bold tracking-tight">Rustic Eatery Cafe</span>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden md:flex gap-8 text-sm font-medium tracking-widest uppercase">
              <button 
                onClick={() => navigateTo('home')} 
                className={`text-gray-300 hover:text-gold-500 transition-colors ${view === 'home' ? 'text-gold-500' : ''}`}
              >
                Home
              </button>
              <button 
                onClick={() => navigateTo('menu')} 
                className={`text-gray-300 hover:text-gold-500 transition-colors ${view === 'menu' ? 'text-gold-500' : ''}`}
              >
                Menu
              </button>
              <button 
                onClick={navigateToReservation} 
                className="text-gray-300 hover:text-gold-500 transition-colors"
              >
                Reserve
              </button>
            </div>

            <div className="h-6 w-px bg-dark-700 hidden md:block"></div>

            <div className="flex items-center gap-4 text-sm font-bold uppercase tracking-wide">
              <button 
                onClick={() => navigateTo('login')}
                className={`hidden sm:block transition-colors ${view === 'login' ? 'text-gold-500' : 'text-white hover:text-gold-500'}`}
              >
                Login
              </button>
              <button 
                onClick={() => navigateTo('signup')}
                className="bg-gold-500 hover:bg-gold-400 text-dark-900 px-5 py-2 rounded-full transition-colors"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow">
        {view === 'home' && (
          <>
            <HeroSection 
              onMenuClick={() => navigateTo('menu')} 
              onReserveClick={navigateToReservation} 
            />
            <Testimonials />
            <Reservation />
          </>
        )}
        {view === 'menu' && (
          <div className="pt-24 animate-fade-in">
             <MenuSection />
          </div>
        )}
        {view === 'login' && (
          <LoginPage onNavigate={navigateTo} onLoginSuccess={handleLoginSuccess} />
        )}
        {view === 'signup' && (
          <SignupPage onNavigate={navigateTo} onLoginSuccess={handleLoginSuccess} />
        )}
      </main>

      <Footer />
      
      {/* AI Assistant Widget - Only show on Home and Menu pages */}
      {(view === 'home' || view === 'menu') && <ChefAssistant />}

    </div>
  );
};

export default App;
