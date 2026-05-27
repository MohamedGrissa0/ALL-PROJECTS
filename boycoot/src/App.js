import React from 'react';
import Header from './Components/Header';
import Center from './Components/Center';
import Products from './Components/Products';
import ReactGA from 'react-ga';
import Note from './Components/Note';


function App() {
  

  return (
    <div className='bg-gray-100'>
      <div className='container mx-auto'>
        <Header />
        <Center />
        <Note/>
        <Products />
      </div>
    </div>
  );
}

export default App;
