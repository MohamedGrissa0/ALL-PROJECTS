import React from 'react';
import { format } from 'timeago.js';

const Messages = ({ currentFriend, scrollRef, messages, user }) => {
  return (
    <div className={`flex-grow ${messages?.length >= 4 ? 'overflow-y-scroll hide-scrollbar' : ''} mb-4 px-4 py-6 space-y-4`} style={{ maxHeight: '70vh' }}>
      {messages.map((m, index) => (
        <div className={`flex ${m.sender === user._id ? 'justify-end' : 'justify-start'}`} key={m._id || index}>
          <div className='flex items-center space-x-4'>
            {m.sender !== user._id && (
              <img
                src={currentFriend?.avatar ? `http://localhost:5000/api/${currentFriend?.avatar}` : 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRObNSnagThQVZ9Zk39zmDVLzkvCs0X4NALK1R7rj-W6EnbDBZjorQ03lfi6fhUT2Eg-iw&usqp=CAU'}
                className='rounded-full h-10 w-10 object-cover shadow-lg' alt='friend avatar'
              />
            )}
            <div className={`flex flex-col max-w-xs md:max-w-sm lg:max-w-md ${m.sender === user._id ? 'items-end' : 'items-start'}`}>
              {m.text && (
                <p className={`px-4 py-2 rounded-xl shadow-md ${m.sender === user._id ? 'bg-blue-500 text-white' : 'bg-gray-700 text-gray-200'}`}>
                  {m.text}
                </p>
              )}
              {m.image && (
                <img
                  src={`http://localhost:5000/api/uploads/${m.image}`}
                  alt="message"
                  className="mt-2 max-h-80 w-full object-contain rounded-xl shadow-md transition-transform transform hover:scale-105"
                  style={{ maxWidth: '100%', height: 'auto' }}
                />
              )}
              <p className={`text-xs text-gray-400 mt-1 ${m.sender === user._id ? 'self-end' : 'self-start'}`}>
                {format(m.createdAt)}
              </p>
            </div>
          </div>
        </div>
      ))}
      <div ref={scrollRef}></div>
    </div>
  );
};

export default Messages;
