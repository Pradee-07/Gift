import { motion } from "framer-motion";

function QuizModal({ type, close }) {

  const isCorrect = type === "correct";

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-50 overflow-hidden">

      {isCorrect && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: 0, opacity: 1 }}
              animate={{ y: -300, opacity: 0 }}
              transition={{ duration: 2, delay: i * 0.1 }}
              className="absolute text-pink-400 text-xl"
              style={{
                left: `${Math.random() * 100}%`,
                bottom: 0
              }}
            >
              💖
            </motion.div>
          ))}
        </div>
      )}

      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-white p-8 rounded-3xl text-center shadow-2xl max-w-sm relative z-10"
      >
        {isCorrect ? (
          <>
            <h2 className="text-2xl mb-4 text-green-600">
              Yessss gurllll 😌✨
            </h2>
            <p className="mb-6">You got it right 💖</p>
          </>
        ) : (
          <>
            <h2 className="text-2xl mb-4 text-red-500">
              Don’t worry gurlll 💅
            </h2>
            <p className="mb-6">Give it another try 😌</p>
          </>
        )}

        <button
          onClick={close}
          className="bg-purple-500 text-white px-6 py-2 rounded-full shadow-lg hover:scale-105 transition"
        >
          Continue 💜
        </button>
      </motion.div>

    </div>
  );
}

export default QuizModal;
