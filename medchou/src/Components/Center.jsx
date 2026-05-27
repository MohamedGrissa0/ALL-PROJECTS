import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination } from 'swiper/modules';
import Navbar from './Navbar';

export default function Center() {
  return (
    <main className="flex flex-col items-center justify-center px-4 pt-6 md:pt-8 space-y-4  md:space-y-6 text-center">
      <div className="flex items-center gap-2 text-6xl md:text-7xl lg:text-9xl pt-14 text-white tracking-widest">
        <p className="spicy-rice-regular text-black">MED</p>
        <span className="material-symbols-outlined text-[#000] text-2xl md:text-7xl lg:text-5xl">flight</span>
        <p className="spicy-rice-regular text-black">CHOU</p>
      </div>
      <p className="text-lg md:text-2xl text-black  w-full  satisfy-regular">Hello my friend</p>
      <p className="lato-light text-2xl md:text-3xl lg:text-5xl text-gray-500 mt-2 lg:mt-4 luckiest-guy-regular">Travel & Food content creator</p>
    </main>
  );
}
