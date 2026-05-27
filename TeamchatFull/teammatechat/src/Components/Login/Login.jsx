import React from 'react';
import "./Login.css"; // Assuming you have Tailwind CSS configured

export default function Login() {
    return (
        <div className='flex justify-center items-center min-h-screen bg-blue-300'>
            <div className='w-full max-w-4xl flex bg-white rounded-lg shadow-lg overflow-hidden'>
                {/* Left Side: Sign In */}
                <div className="w-1/2 p-8 bg-gray-800 text-white flex flex-col justify-center">
                    <h2 className="text-3xl font-bold mb-6">Welcome</h2>
                    <form className="flex flex-col space-y-4">
                        <input 
                            type='text' 
                            placeholder='Email' 
                            name="email" 
                            className="p-3 rounded border border-gray-300 text-gray-800 focus:outline-none focus:border-blue-500"
                        />
                        <input 
                            type='password' 
                            placeholder='Password' 
                            name="password" 
                            className="p-3 rounded border border-gray-300 text-gray-800 focus:outline-none focus:border-blue-500"
                        />
                        <button 
                            type="button" 
                            className="p-3 bg-blue-500 rounded text-white font-bold hover:bg-blue-600"
                        >
                            Sign In
                        </button>
                    </form>
                </div>

                {/* Separator */}
                <div className="separator bg-gray-400 w-px"></div>

                {/* Right Side: Sign Up */}
                <div className="w-1/2 p-8 flex flex-col justify-center bg-gray-100">
                    <h2 className="text-3xl font-bold mb-6">Create an Account</h2>
                    <form className="flex flex-col space-y-4">
                        <label htmlFor="file" className="flex items-center space-x-2 cursor-pointer">
                            <img 
                                src="./avatar.png" 
                                alt='Avatar' 
                                className="w-12 h-12 rounded-full border border-gray-300"
                            />
                            <span className="text-blue-500 hover:underline">Upload an image</span>
                        </label>
                        <input 
                            type='file' 
                            id='file' 
                            style={{ display: "none" }}
                        />
                        <input 
                            type='text' 
                            placeholder='Username' 
                            name="username" 
                            className="p-3 rounded border border-gray-300 focus:outline-none focus:border-blue-500"
                        />
                        <input 
                            type='text' 
                            placeholder='Email' 
                            name="email" 
                            className="p-3 rounded border border-gray-300 focus:outline-none focus:border-blue-500"
                        />
                        <input 
                            type='password' 
                            placeholder='Password' 
                            name="password" 
                            className="p-3 rounded border border-gray-300 focus:outline-none focus:border-blue-500"
                        />
                        <button 
                            type="button" 
                            className="p-3 bg-blue-500 rounded text-white font-bold hover:bg-blue-600"
                        >
                            Sign Up
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}
