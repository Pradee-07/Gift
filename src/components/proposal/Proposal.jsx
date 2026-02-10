import React, { useState, useEffect, useRef } from "react";

// Falling Heart Component
const FallingHeart = ({ speedMultiplier = 1 }) => {
  const [pos, setPos] = useState({
    top: Math.random() * -20, // start above the screen
    left: Math.random() * 100,
    size: 20 + Math.random() * 20,
    speed: (1 + Math.random()) * speedMultiplier,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setPos((prev) => {
        let newTop = prev.top + prev.speed;

        // Loop back to top
        if (newTop > 110) newTop = -10;

        return { ...prev, top: newTop };
      });
    }, 16);

    return () => clearInterval(interval);
  }, [speedMultiplier]);

  return (
    <div
      className="absolute opacity-50"
      style={{
        top: `${pos.top}%`,
        left: `${pos.left}%`,
        fontSize: `${pos.size}px`,
      }}
    >
      ❤️
    </div>
  );
};

// Confetti
const Confetti = () => (
  <div className="fixed inset-0 pointer-events-none z-50">
    {Array.from({ length: 100 }).map((_, i) => (
      <div
        key={i}
        className="absolute bg-love w-2 h-2 rounded-full animate-fall"
        style={{
          left: Math.random() * 100 + "vw",
          top: Math.random() * -20 + "vh",
          animationDuration: 2 + Math.random() * 3 + "s",
        }}
      ></div>
    ))}
  </div>
);

const Proposal = () => {
  const yesRef = useRef(null);
  const [yesScale, setYesScale] = useState(1);
  const [yesGlow, setYesGlow] = useState(false);
  const [noPos, setNoPos] = useState({ top: 50, left: 60 }); // percentage
  const [showConfetti, setShowConfetti] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [heartSpeed, setHeartSpeed] = useState(1);

  // Move No button randomly but avoid Yes button
  const moveNoButton = () => {
    if (!yesRef.current) return;

    const yesRect = yesRef.current.getBoundingClientRect();
    const buffer = 100; // safe space around Yes button

    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;

    let newLeft, newTop;
    let attempts = 0;

    do {
      newLeft = Math.random() * (windowWidth - 100);
      newTop = Math.random() * (windowHeight - 50);
      attempts++;
    } while (
      newLeft + 80 > yesRect.left - buffer &&
      newLeft < yesRect.right + buffer &&
      newTop + 40 > yesRect.top - buffer &&
      newTop < yesRect.bottom + buffer &&
      attempts < 50
    );

    setNoPos({
      top: (newTop / windowHeight) * 100,
      left: (newLeft / windowWidth) * 100,
    });

    // Grow Yes button
    setYesScale((prev) => Math.min(prev + 0.1, 3));
    setYesGlow(true);

    // Increase hearts speed temporarily
    setHeartSpeed(1.5);
    setTimeout(() => {
      setHeartSpeed(1);
      setYesGlow(false);
    }, 400);
  };

  const handleYes = () => {
    setShowConfetti(true);
    setTimeout(() => setShowModal(true), 500);
  };

  return (
    <div className="relative w-screen h-screen bg-gradient-to-br from-lavender to-sky overflow-hidden font-poppins flex flex-col justify-center items-center text-center px-4">

      {/* Falling Hearts */}
      {Array.from({ length: 30 }).map((_, i) => (
        <FallingHeart key={i} speedMultiplier={heartSpeed} />
      ))}

      {/* Proposal Text */}
      <h1 className="text-4xl md:text-6xl font-bold text-red-500 mb-6 animate-fadeIn ">
        💖 Will You Be My Valentine? 💖<br></br>For All the upcoming Years??
      </h1>

      <p className="text-xl md:text-2xl text-white mb-8 animate-fadeIn delay-500">
        From the first moment, you stole my heart. 💜<br></br> Every day with you feels magical.
      </p>

      {/* Buttons */}
      <div className="relative h-40 w-full flex justify-center items-center mt-6">
        {/* Yes Button */}
        <button
          ref={yesRef}
          style={{ transform: `scale(${yesScale})` }}
          className={`px-14 py-5 font-bold rounded-full text-white bg-gradient-to-r from-lavender via-love to-sky
            ${yesGlow ? "shadow-[0_0_40px_rgba(255,192,221,0.9)] ring-4 ring-love animate-pulse" : "shadow-lg"} 
            transition-all duration-300`}
          onClick={handleYes}
        >
          Yes! 💌
        </button>

        {/* No Button */}
        <button
          onMouseEnter={moveNoButton}
          style={{
            position: "absolute",
            top: `${noPos.top}%`,
            left: `${noPos.left}%`,
            transition: "top 0.5s ease, left 0.5s ease",
          }}
          className="px-8 py-4 bg-sky text-white font-bold rounded-full shadow-lg"
        >
          No 😅
        </button>
      </div>

      {/* Confetti */}
      {showConfetti && <Confetti />}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-love bg-opacity-90 z-50 flex justify-center items-center animate-fadeIn px-6 py-8">
          <div className="relative bg-orange-400 p-8 md:p-16 rounded-3xl text-center max-w-2xl w-full mx-4 md:mx-0 animate-zoomIn
            shadow-[0_10px_30px_rgba(255,159,28,0.4)] overflow-hidden">

            {/* Sparkle Background */}
            {Array.from({ length: 15 }).map((_, i) => (
              <div
                key={i}
                className="absolute bg-white rounded-full opacity-50 animate-fall"
                style={{
                  width: `${Math.random() * 6 + 4}px`,
                  height: `${Math.random() * 6 + 4}px`,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * -20}%`,
                  animationDuration: `${2 + Math.random() * 2}s`,
                }}
              ></div>
            ))}

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-50 mb-4">
              Finally, You said Yes 💖
            </h2>

            <p className="text-lg sm:text-xl md:text-2xl text-white mb-6 leading-relaxed pb-4">
              I Think unaku idhu pudichirukummnuu...🫠!! And now Tata bye bye... See u Soon dii Kirukkiii Chelloo💜.... 
              And Finallyyy Happy Valentines Day My Love💝!!    
            </p>

            <p className="text-base sm:text-lg text-softText italic">
              💜 By Ur Porukkii🩵
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Proposal;
