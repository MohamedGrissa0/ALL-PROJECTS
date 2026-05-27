import React, { useEffect, useState } from 'react';
import { FaTrashAlt } from 'react-icons/fa'; // Adjust this based on the specific icon library you're using

export default function Content({ items ,handleDelete,handleCheck }) {
    console.log(items)
   
 

   
    return (
        <div className="flex-1 flex justify-center items-center bg-red-200">
            {items.length > 0 ? (
                <ul className="space-y-4">
                    {items.map(item => (
                        <li key={item.id} className='flex flex-row justify-between items-center border p-4 rounded-lg'>
                            <div className="flex items-center">
                                <input type='checkbox' className='mr-4' checked={item.checked} onChange={() => handleCheck(item.id)} />
                                <p className='text-lg'>{item.name}</p>
                            </div>
                            <button onClick={() => handleDelete(item.id)} className='text-white bg-red-500 border rounded-lg px-4 py-2'>
                                <FaTrashAlt /> {/* Render the trash icon */}
                            </button>
                        </li>
                    ))}
                </ul>
            ) : <p>Your List is Empty</p>}
          
        </div>
    );
}
