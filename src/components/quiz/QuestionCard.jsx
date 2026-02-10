import { motion, animate } from "framer-motion";
import { useEffect, useState } from "react";

function QuestionCard({ questionData, onAnswer, current, total, score }) {
  const [displayScore, setDisplayScore] = useState(score);
  const [pop, setPop] = useState(false);

  // Animate score counting
  useEffect(() => {
    const controls = animate(displayScore, score, {
      duration: 0.5,
      onUpdate(value) {
        setDisplayScore(Math.floor(value));
      }
    });

    if (score > displayScore) {
      setPop(true);
      setTimeout(() => setPop(false), 300);
    }

    return () => controls.stop();
  }, [score]);

  const progress = ((current + 1) / total) * 100;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4">

      {/* 🔥 Progress Bar */}
      <div className="w-full max-w-xl mb-6">
        <div className="h-3 bg-white/40 rounded-full overflow-hidden shadow-inner">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
            className="h-full bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400"
          />
        </div>

        <p className="text-center mt-2 text-sm text-gray-600">
          Question {current + 1} of {total}
        </p>
      </div>

      {/* 💜 Animated Score */}
      <motion.div
        animate={pop ? { scale: [1, 1.4, 1] } : {}}
        transition={{ duration: 0.3 }}
        className="mb-6 text-2xl font-bold text-purple-600"
      >
        Score: {displayScore}
      </motion.div>

      {/* Question Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white p-8 rounded-3xl shadow-2xl max-w-xl w-full text-center"
      >
        <h2 className="text-xl md:text-2xl font-semibold mb-6">
          {questionData.question}
        </h2>

        <div className="grid gap-4">
          {questionData.options.map((option, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onAnswer(option)}
              className="bg-gradient-to-r from-purple-400 to-pink-400 text-white py-3 rounded-full shadow-lg transition"
            >
              {option}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default QuestionCard;

