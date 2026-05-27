import React from 'react';
import { TiWorld } from "react-icons/ti";
import img from "../assets/aa.jpg";

const About = () => {
  return (
    <div id='abt' className='h-[100vh]  px-6 md:px-0 flex items-center flex-col justify-center gap-6 bg-gradient-to-b'>
      <p className="text-4xl md:text-5xl 2xl:text-7xl text-center mt-16 md:mt-20 luckiest-guy-regular text-black">
        About Me
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 items-center h-max ">
        <div className="h-80 md:h-[700px] xl:h-[500px] 2xl:h-[700px] px-4 md:p-10 xl:p-22 2xl:p-22">
          <img
            className="w-full h-full object-cover rounded-lg shadow-lg"
            alt="MedChou"
            src={img}
          />
        </div>
        <div className="flex flex-col h-full items-start p-6 md:p-10 xl:p-5">
          <h1 className="text-3xl md:text-4xl 2xl:text-5xl font-bold text-green-800 mb-6 luckiest-guy-regular text-center w-full">
            Hi. I'm MedChou.
          </h1>
          <p className="text-md md:text-2xl text-gray-700 leading-relaxed mb-6 satisfy-regular">
            I'm passionate about discovering hidden gems. Captured in this stunning photograph
            overlooking a picturesque coastal village, I exude a sense of calm and curiosity. With
            a keen eye for breathtaking views and unique experiences, I embrace the beauty of each
            destination, always eager to learn about new cultures and make lasting memories. My
            style is casual yet sophisticated, perfectly suited for the adventures that await me.
            Whether exploring ancient towns, savoring local cuisine, or simply enjoying the
            tranquility of nature, I'm always on the lookout for the next great journey.
          </p>
          <div className="flex items-center text-center w-full justify-center">
            <h1 className='text-3xl md:text-5xl font-bold text-green-800 luckiest-guy-regular text-center'>
              32+ Countries
            </h1>
            <TiWorld size={40} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
