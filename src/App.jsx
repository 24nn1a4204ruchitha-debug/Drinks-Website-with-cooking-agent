import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedDrinks from './components/FeaturedDrinks';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-dark-950 min-h-screen text-slate-200 selection:bg-primary-500 selection:text-white overflow-x-hidden">
      {/* Background Glows */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-primary-500/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-secondary-500/5 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <div className="space-y-32">
            <FeaturedDrinks />
            <About />
            <Contact />
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;