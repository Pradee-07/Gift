import { motion } from "framer-motion";

function QuizIntro({ startQuiz }) {
  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 px-6">

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="bg-white/80 backdrop-blur-lg p-10 rounded-3xl shadow-2xl text-center max-w-xl"
      >
        <h1 className="text-4xl font-bold mb-6 text-purple-700">
          Oru Chinna Quizzzz!!
        </h1>

        <p className="text-lg text-gray-600 mb-8">
          Let’s see how much you really know about us 😌✨
        </p>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={startQuiz}
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-10 py-4 rounded-full shadow-lg text-lg"
        >
          Start The Quiz 💜
        </motion.button>
      </motion.div>
    </div>
  );
}

export default QuizIntro;
