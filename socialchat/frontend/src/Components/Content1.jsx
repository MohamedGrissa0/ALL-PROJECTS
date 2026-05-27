  import React from 'react';
import Sidebar1 from './Sidebar1';
import Center1 from './Center1';
import RightBar from './RightBar';
import ChatOnline from '../Pages/ChatOnline';

export default function Content1() {

  return (
    <div className={`grid grid-cols-1 md:grid-cols-4 `}>
        <Sidebar1 />
        <Center1 />
        <RightBar />
        {/* { <ChatOnline />} */}
    </div>
  );
}
