import React from 'react';
import data from '/public/Data.json'; // adjust path if needed

const Bike = () => {
  return (
   <div>
    <h2 className='font bold text-5xl py-2 ml-80'>Choice Your rider </h2>
     <div className="p-4 grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
      
      {data.map((rider, index) => (
        <div
          key={index}
          className="bg-white shadow-md rounded-xl overflow-hidden p-4 border ransform transition duration-200
                hover:rotate-1 hover:-translate-y-1 
                hover:scale-110 hover:shadow-2xl "
        >
          <img src="https://images.unsplash.com/photo-1591637305338-647472624b6c?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
          <h2 className="text-lg font-semibold">{rider.rider_name}</h2>
          <p>Bike: {rider.bike_model}</p>
          <p>Price per km: {rider.price_per_km}৳</p>
          <p>Phone: {rider.phone}</p>
          <p>Total rides: {rider.total_rides}</p>
          <p>Total km: {rider.total_km}</p>
        <a href='booking' className='btn btn-primary py-5 m-2'>Booking</a>
        </div>
        
      ))}
   <a href="/" className='btn btn m-15 py-2 btn-primary'>back to Home</a>
    </div>
   </div>
  );
};

export default Bike;