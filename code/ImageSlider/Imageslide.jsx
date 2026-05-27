import React , {useRef} from 'react';
import "./Imageslide.css"
import img from "../../assets/pexels-scott-webb-3255761.jpg"
const Imageslide = () => {
    const slideRef = useRef();

    const handleNextClick = () => {
      const items = slideRef.current.querySelectorAll('.item');
      slideRef.current.appendChild(items[0].cloneNode(true));
      slideRef.current.removeChild(items[0]);
    };
  
    const handlePrevClick = () => {
      const items = slideRef.current.querySelectorAll('.item');
      slideRef.current.prepend(items[items.length - 1].cloneNode(true));
      slideRef.current.removeChild(items[items.length - 1]);
    };
  return (
    <div className='big'> 
    <div className="container">
      <div className="slide" ref={slideRef}>
      <div className="item" style={{ backgroundImage: `url(${img})`}}>
          <div className="content">
            <div className="name">Switzerland</div>
            <div className="des">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ab, eum!</div>
            <button>See More</button>
          </div>
        </div>
        <div className="item" style={{ backgroundImage: `url(${img})`}}>
          <div className="content">
            <div className="name">Finland</div>
            <div className="des">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ab, eum!</div>
            <button>See More</button>
          </div>
        </div>
        <div className="item" style={{ backgroundImage: 'url(https://i.ibb.co/NSwVv8D/img3.jpg)' }}>
          <div className="content">
            <div className="name">Iceland</div>
            <div className="des">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ab, eum!</div>
            <button>See More</button>
          </div>
        </div>
        <div className="item" style={{ backgroundImage: 'url(https://i.ibb.co/Bq4Q0M8/img4.jpg)' }}>
          <div className="content">
            <div className="name">Australia</div>
            <div className="des">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ab, eum!</div>
            <button>See More</button>
          </div>
        </div>
        <div className="item" style={{ backgroundImage: 'url(https://i.ibb.co/jTQfmTq/img5.jpg)' }}>
          <div className="content">
            <div className="name">Netherlands</div>
            <div className="des">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ab, eum!</div>
            <button>See More</button>
          </div>
        </div>
        <div className="item" style={{ backgroundImage: 'url(https://i.ibb.co/RNkk6L0/img6.jpg)' }}>
          <div className="content">
            <div className="name">Ireland</div>
            <div className="des">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ab, eum!</div>
            <button>See More</button>
          </div>
        </div>
      </div>
      <div className="button  flex items-center justify-center">
        <button className="prev" onClick={handlePrevClick}>
          <i className="material-icons">keyboard_arrow_left</i>
        </button>
        <button className="next" onClick={handleNextClick}>
          <i className="material-icons">keyboard_arrow_right</i>
        </button>
      </div>
    </div></div>
  );
};

export default Imageslide;
