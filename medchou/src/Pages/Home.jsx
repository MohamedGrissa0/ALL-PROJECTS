import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Navigation, Pagination } from 'swiper/modules'
import img from "../assets/1 (1).jpg"
import img1 from "../assets/1 (2).jpg"
import img2 from "../assets/1 (3).jpg"
import img3 from "../assets/1 (4).jpg"
import img4 from "../assets/2 (1).jpg"
import img5 from "../assets/2 (2).jpg"
import img6 from "../assets/2 (3).jpg"
import img7 from "../assets/2 (4).jpg"
import img9 from "../assets/438327876_18427914982050205_7667318113976095298_n.jpg"

export default function Home() {
  const imgs  = [
    img9, img4, img5, img6, img7, img3, img1,
  ]

  return (
    <div id='home' className="flex flex-col h-screen">
      <div className="w-full">
        <header className="fixed top-0 left-0 w-full bg-opacity-80 backdrop-blur-md shadow-lg z-[99]">
          <nav className="flex flex-row justify-center items-center gap-y-4 gap-x-4 py-4 md:py-6 md:gap-x-8 text-md md:text-xl text-black">
            <a href="#home" className="satisfy-regular hover:text-yellow-300 transition duration-300 ease-in-out">Home</a>
            <a href="#abt" className="satisfy-regular hover:text-yellow-300 transition duration-300 ease-in-out">About</a>
            <a href="#social" className="satisfy-regular hover:text-yellow-300 transition duration-300 ease-in-out">Social</a>
            <a href="#CountriesVisited" className="satisfy-regular hover:text-yellow-300 transition duration-300 ease-in-out">My world tour</a>
            <a href="#contact" className="satisfy-regular hover:text-yellow-300 transition duration-300 ease-in-out">Contact</a>
          </nav>
        </header>
      </div>
      <main className="flex flex-col items-center justify-center px-4 pt-6 md:pt-8 space-y-4 md:space-y-6 text-center">
        <div className="flex items-center gap-2 text-6xl md:text-7xl xl:text-7xl 2xl:text-9xl pt-16 text-white tracking-widest">
          <p className="spicy-rice-regular text-black">MED</p>
          <span className="material-symbols-outlined text-[#000] text-2xl md:text-7xl lg:text-5xl">flight</span>
          <p className="spicy-rice-regular text-black">CHOU</p>
        </div>
        <p className="text-lg md:text-2xl text-black w-full satisfy-regular">Hello my friend</p>
        <p className="lato-light text-2xl md:text-3xl lg:text-5xl text-gray-500 mt-2 lg:mt-4 luckiest-guy-regular">Travel & Food content creator</p>
      </main>
      <section className="h-max md:h-full w-full px-12 py-16 -mt-6 md:px-6 xl:px-10 2xl:px-8 z-[1]">
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={20}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
            1536: { slidesPerView: 5 },
            1920: { slidesPerView: 5 },
          }}
          navigation
          pagination={{ clickable: true }}
          className="h-full w-full"
        >
          {imgs.map((img, index) => (
            <SwiperSlide key={index}>
              <img src={img} alt={`img-${index}`} className="object-cover shadow-xl h-full w-full rounded-xl" />
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    </div>
  )
}
