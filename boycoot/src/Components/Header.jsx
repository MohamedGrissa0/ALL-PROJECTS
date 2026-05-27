import React from 'react'
import "../index"
export default function Header() {
  return (
    <div className='pt-10 mx-10 md:mx-0'>
        <div className='bg-black flex items-center justify-center p-6 h-12 md:h-20'>
        <p className='lalezar-regular text-2xl md:text-5xl  text-center text-white'>قاطع من أجل إخواننا في فلسطين</p>

        </div>
        <div className='bg-white flex items-center justify-center p-6 h-12 md:h-20'>
        <p className=' cursive lilita-one-regular  text-2xl md:text-5xl  text-center  text-black'>Support Palestine</p>

        </div>
        <div className='bg-green-500 flex items-center justify-center p-6 h-12 md:h-20'>
        <p className='lalezar-regular text-2xl md:text-5xl  text-center text-white'>قاطع من أجل نصرة دينك</p>

        </div>
        <div className='absolute top-[40px]   w-[144px] md:w-[288px] h-36 md:h-60  rectangle '>

        </div>
    </div>
  )
}
