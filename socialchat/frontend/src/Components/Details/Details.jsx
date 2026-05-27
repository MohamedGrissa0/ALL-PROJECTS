import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

export default function Details() {
  const dispatch = useDispatch();
  const [messages, setMessages] = useState([]);
  const user = useSelector((state) => state.user);
  const conversationId = useSelector((state) => state.currentChat?.currentchat); // Assuming you're managing the current chat in your Redux store
  const [sharedPhotos, setSharedPhotos] = useState([]);
  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
    // Optionally, clear any user-related data from local storage
    localStorage.removeItem("user");
  };
  useEffect(() => {
    const fetchSharedPhotos = async () => {
      console.log('Conversation ID:', conversationId); // Log the entire conversation object

      try {
        const response = await axios.get(`http://localhost:5000/api/user/shared-photos/${conversationId._id}`);
        setSharedPhotos(response.data);
      } catch (error) {
        console.error('Error fetching shared photos', error);
      }
    };

    if (conversationId && conversationId._id) { // Add a check for the conversationId
      fetchSharedPhotos();
    } else {
      console.warn("No conversation ID found");
    }
}, [conversationId , messages]);


useEffect(() => {
  const getMessages = async () => {
    if (!conversationId?._id) return;
    try {
      const res = await axios.get(`http://localhost:5000/api/msg/${conversationId._id}`);
      setMessages(res.data);
      // Ensure scroll is disabled when loading previous messages
    } catch (err) {
      toast.error("Failed to fetch messages: " + err.message);
    }
  };

  if (conversationId) {
    getMessages();
  } else {
    setMessages([]); // Reset messages if no current chat
  }
}, [conversationId , messages]);


  return (
    <div className='col-span-3 flex flex-col items-center h-full border-l-[1px] border-zinc-500 w-full'>
  <div className='w-full flex flex-col py-4 px-4 items-center'>
    <div className='flex flex-col w-full items-center justify-center'>
      <div className='w-14 h-14 items-center justify-center'>
        <img
          src={user?.avatar ? `http://localhost:5000/api/${user?.avatar}` : 'default-avatar-url'}
          className='rounded-full h-full w-full object-cover'
          alt='User Avatar'
        />
      </div>
      <div className='flex items-center flex-col'>
        <p className='text-lg'>{user.username}</p>
        <p className='text-lg'>Web Developer</p>
      </div>
    </div>
  </div>
  <div className='bg-zinc-500 h-[1px] w-full'></div>

  <div className='flex flex-col py-2 px-4 items-center w-full'>
    <div className='flex items-center w-full justify-between'>
      <p>Shared photos</p>
    </div>
    
    {/* Scrollable container without scrollbar visibility */}
    <div className={`flex-grow w-full overflow-y-auto mb-4 px-1 py-2 space-y-4 hide-scrollbar`} style={{ maxHeight: '45vh' }}>
      {sharedPhotos.length > 0 ? (
        sharedPhotos.map((photo, index) => (
          <div key={index} className='flex items-center justify-between'>
            <div className='flex items-center space-x-2'>
              <div className='w-8 h-8 items-center justify-center'>
                <img
                  src={`http://localhost:5000/api/uploads/${photo.image}`}
                  className='rounded-full h-full w-full object-cover'
                  alt={`Shared photo ${index + 1}`}
                />
              </div>
              <p>{`Photo ${index + 1}`}</p>
            </div>
            <div className='flex items-center justify-center'>
              {/* Download Button */}
              <a href={`http://localhost:5000/api/uploads/${photo.image}`} download={`photo_${index + 1}`}>
                <span className="material-symbols-outlined bg-[#1D2D45] p-1 rounded-lg">
                  download
                </span>
              </a>
            </div>
          </div>
        ))
      ) : (
        <p>No shared photos available.</p>
      )}
    </div>
  </div>

  <div className='flex flex-col items-center justify-end mb-4 h-full space-y-2'>
    <Link to="/Setting">
      <button className='px-8 py-1 w-36 bg-[#9e4768] rounded-lg'>Setting</button>
    </Link>
    <button className='px-8 py-1 w-36 bg-[#1454A9] rounded-lg' onClick={handleLogout}>
      Logout
    </button>
  </div>
</div>

  );
}
