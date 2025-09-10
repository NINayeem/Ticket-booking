import React from 'react';

const Navbar = () => {
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li><a>Home</a></li>
        <li>
          <a href='bike'>Bike</a>
         
        </li>
        <li><a href='car'>Car</a></li>
        <li><a>Food</a></li>
        <li><a>Percel</a></li>
        <li><a>Detilse</a></li>
      </ul>
    </div>
   <a href="/"><img className='h-15' src="/public/Asset/Ulogo.png" alt="" /></a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1 gap-8">
      <a href="/"><li>Home</li></a>
         <a href="bike"><li>Bike</li></a>
            <a href="car"><li>Car</li></a>
               <a href="food"><li>Foood</li></a>
                  <a href=""><li>Percel</li></a>
                     <a href=""><li>detiles</li></a>
     
     
    </ul>
  </div>
  <div className="navbar-end">
    
    <a className="btn btn-primary">Login</a>
  </div>
</div>
        </div>
    );
};

export default Navbar;