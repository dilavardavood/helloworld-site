import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import Services from './components/Services';
import Products from './components/Products';
import Contact from './components/Contact';
import { featureFlags } from './config/featureFlags';


function App() {
  return (
    <div className="min-h-screen relative">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Products />
        {featureFlags.showContactSection && <Contact />}
      </main>

      <Footer />
    </div>
  )
}

export default App;
