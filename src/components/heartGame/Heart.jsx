import React, { useEffect, useState } from "react";

const Heart = ({ id, onCollect }) => {
  const [position, setPosition] = useState({ top: -50, left: Math.random() * 90 + "%" });
  const [clicked, setClicked] = useState(false);
  const [size] = useState(40 + Math.random() * 20); // bigger hearts 40-60px

  useEffect(() => {
    if (clicked) return;
    const fallInterval = setInterval(() => {
      setPosition((prev) => {
        if (prev.top > window.innerHeight) {
          // reset to top randomly
          return { top: -50, left: Math.random() * 90 + "%" };
        }
        return { ...prev, top: prev.top + 2 + Math.random() * 3 };
      });
    }, 16);

    return () => clearInterval(fallInterval);
  }, [clicked]);

  const handleClick = () => {
    if (!clicked) {
      setClicked(true);
      onCollect(id);
      setTimeout(() => {
        setClicked(false); // remove clicked after animation so hearts continue falling
      }, 200);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`absolute cursor-pointer transform transition duration-300 ${
        clicked ? "scale-150 opacity-70" : "animate-bounce"
      }`}
      style={{
        top: position.top,
        left: position.left,
        fontSize: `${size}px`,
      }}
    >
      ❤️
    </div>
  );
};

export default Heart;
