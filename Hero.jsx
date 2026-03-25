import React from 'react';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <section className="flex flex-col md:flex-row p-10 items-center bg-blue-50 min-h-[500px]">
      <div className="md:w-1/2 space-y-6">
        <h1 className="text-5xl font-extrabold leading-tight text-gray-900">
          Fresh Clothes, <br/> <span className="text-blue-600">Delivered To You.</span>
        </h1>
        <p className="text-lg text-gray-600">
          Professional laundry and dry cleaning services with 24-hour turnaround. 
          Quality you can trust, prices you'll love.
        </p>
        <Link to="booking" smooth={true} duration={500}>
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition shadow-lg">
            Book a Service Today
          </button>
        </Link>
      </div>
      <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
        <img 
          src="https://images.unsplash.com/photo-1545173153-5dd9215c678b?auto=format&fit=crop&q=80&w=500" 
          alt="Laundry Day" 
          className="rounded-3xl shadow-2xl border-8 border-white"
        />
      </div>
    </section>
  );
};

export default Hero;