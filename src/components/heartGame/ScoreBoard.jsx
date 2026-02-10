import React from "react";

const ScoreBoard = ({ score, total }) => {
  return (
    <div className="fixed top-4 left-1/2 transform -translate-x-1/2 px-6 py-3 rounded-full bg-lavender shadow-lg shadow-love text-love font-poppins text-xl flex items-center space-x-3">
      <span className="text-2xl">💖</span>
      <span className="font-bold">{score}/{total} Hearts</span>
    </div>
  );
};

export default ScoreBoard;
