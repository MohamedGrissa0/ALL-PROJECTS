import React, { useRef, useState, useEffect } from 'react';

const MovableRectangle = () => {
  const containerRef = useRef(null);
  const rectangleRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (isDragging) {
        const containerRect = containerRef.current.getBoundingClientRect();
        const rect = rectangleRef.current.getBoundingClientRect();
        const offsetX = e.clientX - containerRect.left - rect.width / 2;
        const offsetY = e.clientY - containerRect.top - rect.height / 2;

        setPosition({
          x: offsetX,
          y: offsetY,
        });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  const handleMouseDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const rectangleStyle = {
    transform: `translate(${position.x}px, ${position.y}px)`,
  };

  return (
    <div className="container bg-gray-300 h-64 relative flex items-center justify-center" ref={containerRef}>
      <div
        ref={rectangleRef}
        className="movable-rectangle bg-blue-500 w-20 h-10 absolute"
        style={rectangleStyle}
        onMouseDown={handleMouseDown}
      ></div>
    </div>
  );
};

export default MovableRectangle;
