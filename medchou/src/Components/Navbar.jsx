import React from 'react';

export default function Header() {
  return (
    <div className="w-full">
      <header className="fixed top-0 left-0  w-full bg-opacity-80 backdrop-blur-md shadow-lg z-[99]">
        <nav className="flex flex-row justify-center items-center gap-y-4 gap-x-4 py-4 md:py-6 md:gap-x-8 text-md md:text-xl text-black">
          <a href="#home" className="satisfy-regular hover:text-yellow-300 transition duration-300 ease-in-out">Home</a>
          <a href="#abt" className="satisfy-regular hover:text-yellow-300 transition duration-300 ease-in-out">About</a>
          <a href="#social" className="satisfy-regular hover:text-yellow-300 transition duration-300 ease-in-out">Social</a>
          <a href="#CountriesVisited" className="satisfy-regular hover:text-yellow-300 transition duration-300 ease-in-out">My world tour</a>
          <a href="#contact" className="satisfy-regular hover:text-yellow-300 transition duration-300 ease-in-out">Contact</a>
        </nav>
      </header>
    </div>
  );
}
