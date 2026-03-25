import React from 'react';

const Newsletter = () => {
  return (
    <section className="bg-blue-600 py-16 px-10 text-center text-white">
      <h2 className="text-3xl font-bold mb-4">Subscribe to our Newsletter</h2>
      <p className="mb-8 opacity-90">Get weekly laundry tips and exclusive discount coupons!</p>
      <div className="max-w-md mx-auto flex">
        <input type="email" placeholder="Enter your email" className="flex-1 p-4 rounded-l-lg text-gray-900" />
        <button className="bg-gray-900 text-white px-6 py-4 rounded-r-lg font-bold hover:bg-black">
          Subscribe
        </button>
      </div>
    </section>
  );
};

export default Newsletter;