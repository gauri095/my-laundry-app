import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

const Booking = () => {
  const [cart, setCart] = useState([]);
  const [formData, setFormData] = useState({ user_name: '', user_email: '', user_phone: '' });
  const [status, setStatus] = useState('');

  const services = [
    { id: 1, name: "Premium Wash & Fold", price: 20 },
    { id: 2, name: "Dry Cleaning", price: 35 },
    { id: 3, name: "Steam Ironing", price: 15 }
  ];

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleBooking = (e) => {
    e.preventDefault();
    if(cart.length === 0) return alert("Please add at least one item!");

    // Real EmailJS call (Add your keys here)
    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
      ...formData,
      items: cart.map(item => item.name).join(", "),
      total: cart.reduce((acc, curr) => acc + curr.price, 0)
    }, 'YOUR_PUBLIC_KEY')
    .then(() => setStatus('Success! We will contact you shortly.'))
    .catch(() => setStatus('Error sending email. Please try again.'));
  };

  return (
    <section id="booking" className="p-10 bg-white">
      <h2 className="text-3xl font-bold text-center mb-10">Select Your Services</h2>
      <div className="grid md:grid-cols-2 gap-10">
        {/* Left Side: Service List */}
        <div className="border p-6 rounded-2xl shadow-sm">
          {services.map(item => (
            <div key={item.id} className="flex justify-between items-center border-b py-4">
              <div><p className="font-bold">{item.name}</p><p className="text-blue-600">${item.price}</p></div>
              <button onClick={() => setCart([...cart, item])} className="bg-blue-100 text-blue-600 px-4 py-1 rounded-md font-semibold hover:bg-blue-600 hover:text-white transition">
                + Add
              </button>
            </div>
          ))}
        </div>

        {/* Right Side: Form */}
        <form onSubmit={handleBooking} className="space-y-4 bg-gray-50 p-6 rounded-2xl">
          <input name="user_name" onChange={handleInputChange} placeholder="Your Name" className="w-full p-3 border rounded-lg" required />
          <input name="user_email" onChange={handleInputChange} type="email" placeholder="Email Address" className="w-full p-3 border rounded-lg" required />
          <input name="user_phone" onChange={handleInputChange} type="tel" placeholder="Phone Number" className="w-full p-3 border rounded-lg" required />
          <div className="p-3 bg-blue-600 text-white rounded-lg text-center font-bold">
            Total Items: {cart.length} | Total: ${cart.reduce((a, b) => a + b.price, 0)}
          </div>
          <button type="submit" className="w-full bg-green-600 text-white py-4 rounded-lg font-bold hover:bg-green-700">
            Confirm Booking
          </button>
          {status && <p className="text-center font-bold text-green-600">{status}</p>}
        </form>
      </div>
    </section>
  );
};

export default Booking;