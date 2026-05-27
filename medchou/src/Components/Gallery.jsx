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

    export default function Gallery() {
      const imgs  = [
          
          img9,img4,img5,img6,img7,img3,img1,
      ]

      return (
          <section className=" h-max bg- md:h-full w-full p-10 mb-6 md:px-6  z-[1]">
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
            className="h-full w-full "
          >
            {imgs.map((img, index) => (
              <SwiperSlide key={index}>
                <img src={img} alt={`img-${index}`} className="object-cover shadow-xl  h-full w-full rounded-xl" />
              </SwiperSlide>
            ))}
          </Swiper>
        </section>
      )
  }
  