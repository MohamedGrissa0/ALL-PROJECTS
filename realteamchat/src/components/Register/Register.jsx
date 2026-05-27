import React from 'react';

export default function Register() {
  return (
    <div className='h-screen flex  col-span-6 w-full bg-transparent blur-1'>
      <div className=' shadow-md rounded-lg p-8 w-96'>
        <h2 className='text-2xl font-semibold text-center mb-6'>Welcome</h2>
        <form className='flex flex-col'>
          <input 
            type="text" 
            placeholder="Username" 
            className='mb-4 p-2 border border-gray-300 rounded'
            required 
          />
          <input 
            type="password" 
            placeholder="Password" 
            className='mb-4 p-2 border border-gray-300 rounded'
            required 
          />
          <button 
            type="submit" 
            className='bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition duration-200'
          >
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
}
