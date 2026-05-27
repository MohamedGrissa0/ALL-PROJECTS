import React, { useEffect, useState } from 'react';

export default function App() {
  const API_URL = 'https://jsonplaceholder.typicode.com/';
  const [type, setType] = useState('users');
  const [items, setItems] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`${API_URL}${type}`);
        
        if (res.ok) {
          const data = await res.json();
          setItems(data);
        } else {
          throw new Error('Error Fetching Data');
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [type]);

  return (
    <div className="container mx-auto p-4">
      <button className="text-3xl font-bold mb-4">App</button>
      <div className="grid grid-cols-3 gap-4">
        <button
          className={`col-span-1 cursor-pointer py-2 text-center rounded-md ${
            type === 'users' ? 'bg-blue-500 text-white' : 'bg-gray-300'
          }`}
          onClick={() => setType('users')}
        >
          Users
        </button>
        <button
          className={`col-span-1 cursor-pointer py-2 text-center rounded-md ${
            type === 'posts' ? 'bg-blue-500 text-white' : 'bg-gray-300'
          }`}
          onClick={() => setType('posts')}
        >
          Posts
        </button>
        <button
          className={`col-span-1 cursor-pointer py-2 text-center rounded-md ${
            type === 'albums' ? 'bg-blue-500 text-white' : 'bg-gray-300'
          }`}
          onClick={() => setType('albums')}
        >
          Albums
        </button>
      </div>
      <ul className="mt-4">
        {items.map((item) => (
          <li key={item.id} className="bg-gray-100 p-2 mb-2 rounded-md">
            {/* Display specific properties of the item */}
            <p>id: {item.id}</p>

            <p>User: {item.name}</p>
            <p>Title: {item.title}</p>
            {/* Add more properties or customize as per your fetched data */}
          </li>
        ))}
      </ul>
    </div>
  );
}
