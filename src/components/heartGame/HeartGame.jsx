import React, { useState, useEffect } from "react";
import Heart from "./Heart";
import ScoreBoard from "./ScoreBoard";

const TOTAL_HEARTS = 25; 

const HeartGame = ({ next }) => {
  const [hearts, setHearts] = useState([]);
  const [collected, setCollected] = useState(0);
  const [gameWon, setGameWon] = useState(false);

  // continuously spawn hearts
  useEffect(() => {
    const spawnInterval = setInterval(() => {
      setHearts((prev) => [...prev, Date.now() + Math.random()]);
    }, 500); 

    return () => clearInterval(spawnInterval);
  }, []);

  const handleCollect = (id) => {
    setCollected((prev) => {
      const newCount = prev + 1;
      if (newCount >= TOTAL_HEARTS) setGameWon(true);
      return newCount;
    });
    // remove collected heart
    setHearts((prev) => prev.filter((h) => h !== id));
  };

  return (
    <div className="relative w-screen h-screen bg-gradient-to-br from-lavender to-sky overflow-hidden font-poppins">
      <ScoreBoard score={collected} total={TOTAL_HEARTS} />

      {hearts.map((id) => (
        <Heart key={id} id={id} onCollect={handleCollect} />
      ))}

      {gameWon && (
        <div className="fixed inset-0 bg-love bg-opacity-90 flex justify-center items-center z-50 animate-fadeIn">
          <div className="bg-lavender p-10 rounded-3xl text-center shadow-xl shadow-love animate-zoomIn max-w-lg">
            <h2 className="text-3xl font-bold text-love mb-4">
              💖 You caught all my hearts! 💖 <br></br>
              You not only Won this Game Chello!!🫠<br></br>
              You Already won my Heart My BabyGurlll
            </h2>
            <p className="text-xl text-white mb-6">
              "Are you a magician? Because whenever I look at you, everyone else disappears." ✨
            </p>
            <button
              onClick={next} // use the prop to go to Proposal
              className="mt-4 px-6 py-3 bg-love text-white font-bold rounded-xl hover:bg-pink-300 transition"
            >
              Guess What??👀🫣
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeartGame;
