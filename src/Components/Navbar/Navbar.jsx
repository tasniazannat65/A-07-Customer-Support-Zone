import React from 'react';
import Container from '../Container';

const Navbar = () => {
    return (
       
               <div className="navbar bg-base-100 inter-font">
  <Container>
       <div className="navbar-start ">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        
          <li className="transition-btn"><a href="">Home</a></li>
        <li className="transition-btn"><a href="">FAQ</a></li>
        <li className="transition-btn"><a href="">Changelog</a></li>
        <li className="transition-btn"><a href="">Blog</a></li>
        <li className="transition-btn"><a href="">Download</a></li>
        <li className="transition-btn"><a href="">Contact</a></li>
       
        
      </ul>
    </div>
    <a className="text-[#130B2D] font-bold text-xl lg:text-2xl">CS — Ticket System</a>
  </div>
  
  <div className="navbar-end space-x-4">
    <ul className="hidden lg:flex items-center space-x-4">
        <li><a href="">Home</a></li>
        <li><a href="">FAQ</a></li>
        <li><a href="">Changelog</a></li>
        <li><a href="">Blog</a></li>
        <li><a href="">Download</a></li>
        <li><a href="">Contact</a></li>
      </ul>
    <a className="btn font-semibold text-white bg-linear-to-r from-[#632EE3] to-[#9F62F2] px-4 py-3 rounded-sm">+ New Ticket</a>
  </div>
  </Container>
  

</div>
 
        
    );
};

export default Navbar;