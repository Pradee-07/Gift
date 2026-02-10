import { motion } from "framer-motion";

function QuizResult({ score, total, retry, next }) {

  const fullScore = score === total;

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 to-purple-100 px-6">

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="bg-white/90 backdrop-blur-lg p-10 rounded-3xl shadow-2xl text-center max-w-lg"
      >
        <h1 className="text-4xl font-bold mb-4 text-purple-700">
          Final Score 💖
        </h1>

        <p className="text-3xl mb-6">
          {score} / {total}
        </p>

        {fullScore ? (
          <>
            <p className="mb-6 text-lg text-green-600">
              I knew you’d get everything right 😌✨
            </p>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={next}
              className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-3 rounded-full shadow-lg"
            >
              Unlock Heart Game 💕
            </motion.button>
          </>
        ) : (
          <>
            <p className="mb-6 text-red-500">
              Hmmm 👀 Something feels suspicious…
            </p>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={retry}
              className="bg-purple-500 text-white px-8 py-3 rounded-full shadow-lg"
            >
              Retry Quiz 💜
            </motion.button>
          </>
        )}
      </motion.div>
    </div>
  );
}

export default QuizResult;
