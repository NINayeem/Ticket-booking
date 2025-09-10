import React from 'react';

const Hero = () => {
    return (
        <div>
            <div
  className="hero min-h-screen"
  style={{
    backgroundImage:
      "url(/public/Asset/Hero.jpg)",
  }}
>
  <div className="">
    <button className='btn btn-secondary 
     hover:bg-violet-600  mr-200'>Uhaw services</button>
  </div>

</div>
<div className='bg-amber-300 border  w-220 h-25 py-20 m-20 rounded-2xl transform transition duration-500
            hover:-rotate-x-2 hover:rotate-y-3 hover:scale-105 hover:shadow-2xl  '>
<div className='flex m- py-2  justify-between ml-20 mr-20'>
  <h2><h1 className='text-bold text-3xl'>৭ কোটি+</h1>
সফল ট্রিপ/অর্ডার</h2>
<h2><h1 className='text-bold text-3xl'>৬০ লাখ+</h1>
অ্যাপ ডাউনলোড</h2>
<h2><h1 className='text-bold text-3xl'>৬০ লাখ+</h1>
মানুষের অগ্রযাত্রায়</h2>
<h2><h1 className='text-bold text-3xl'>৬০ লাখ+</h1>
মানুষের অগ্রযাত্রায়</h2>
</div>

</div>
{/* ..........................................card */}
<div className=' flex py-2 ml-20 gap-7 mb-15 mr-5'>
  
  <div className='border rounded bg-amber-50 w-55 h-89 transition-transform duration-600
              transform hover:rotate-x-2 hover:rotate-y-3 hover:scale-105 hover:shadow-2xl '>
    <img src="/public/Asset/bike.jpg" alt=""  className='w-60 h-40'/>
    <h2 className='font-bold text-3xl m-2 py-2 ml-12'> Bike Rider</h2>
    <h2 className='font-bold text-2xl m-2 '>Enjoy safe ride</h2>
    <a href='bike' className='btn btn-primary ml-2'>Choice Your rider</a>
  </div>
  {/* car */}
  <div className='border rounded bg-amber-50 w-55 h-89 transition-transform duration-600
              transform hover:rotate-x-2 hover:rotate-y-3 hover:scale-105 hover:shadow-2xl '>
    <img src="/public/Asset/car.jpg" alt=""  className='w-60 h-40'/>
    <h2 className='font-bold text-3xl m-2 py-2 ml-12'> Car</h2>
    <h2 className='font-bold text-2xl m-2 '>Enjoy safe ride</h2>
    <a className='btn btn-primary ml-2'>Choice Your rider</a>
  </div>
  {/* food */}
  <div className='border rounded bg-amber-50 w-55 h-89 transition-transform duration-600
              transform hover:rotate-x-2 hover:rotate-y-3 hover:scale-105 hover:shadow-2xl  '>
    <img src="/public/Asset/food.png" alt=""  className='w-60 h-40'/>
    <h2 className='font-bold text-3xl m-2 py-2 ml-12'> Food</h2>
    <h2 className='font-bold text-2xl m-2 '>Healhy Food</h2>
    <a className='btn btn-primary ml-2'>Choice Your rider</a>
  </div>
  {/* percel */}
  <div className='border rounded bg-amber-50 w-55 h-89 transition-transform duration-600
              transform hover:rotate-x-2 hover:rotate-y-3 hover:scale-105 hover:shadow-2xl  '>
    <img src="/public/Asset/percel.png" alt=""  className='w-60 h-40'/>
    <h2 className='font-bold text-3xl m-2 py-2 ml-12'> Percel</h2>
    <h2 className='font-bold text-2xl m-2 '>First Delivary</h2>
    <a className='btn btn-primary ml-2'>Choice Your rider</a>
  </div>
</div>
        </div>
    );
};

export default Hero;