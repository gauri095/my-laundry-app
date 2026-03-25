import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Booking from './components/Booking';
import Newsletter from './components/Newsletter';
import './index.css';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <div className="w-full py-12 bg-blue-600 text-white flex justify-around text-center shadow-inner">
        <div><h2 className="text-3xl font-bold">15+</h2><p>Services</p></div>
        <div><h2 className="text-3xl font-bold">240+</h2><p>Happy Clients</p></div>
        <div><h2 className="text-3xl font-bold">2+</h2><p>Years Experience</p></div>
      </div>
      <Booking />
      <Newsletter />
      <footer className="bg-gray-900 text-gray-400 p-10 text-center">
        <p>© 2026 Laundry Mart Service. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;