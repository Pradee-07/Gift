import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import quizQuestions from "../../data/quizQuestions";
import QuestionCard from "./QuestionCard";
import QuizModal from "./QuizModal";
import QuizResult from "./QuizResult";
import Correct from "../../assets/music/correct.mp3";

function QuizGame({ goToHeartGame }) {

  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [modalType, setModalType] = useState(null);
  const [finished, setFinished] = useState(false);
  const [shake, setShake] = useState(false);

  const correctSound = new Audio(Correct); // place in public folder

  const fireConfetti = () => {
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleAnswer = (selected) => {
    const correctAnswer = quizQuestions[currentIndex].answer;

    if (selected.trim() === correctAnswer.trim()) {
      setScore(prev => prev + 1);
      setModalType("correct");

      fireConfetti();
      correctSound.play();

    } else {
      setShake(true);
      setModalType("wrong");

      setTimeout(() => setShake(false), 500);
    }
  };

  const closeModal = () => {
    if (modalType === "correct") {
      if (currentIndex < quizQuestions.length - 1) {
        setCurrentIndex(prev => prev + 1);
      } else {
        setFinished(true);
      }
    }

    setModalType(null);
  };

  const retryQuiz = () => {
    setCurrentIndex(0);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <QuizResult
        score={score}
        total={quizQuestions.length}
        retry={retryQuiz}
        next={goToHeartGame}
      />
    );
  }

  return (
    <>
      <motion.div
        animate={shake ? { x: [-10, 10, -8, 8, -5, 5, 0] } : {}}
        transition={{ duration: 0.4 }}
      >
      <QuestionCard
            questionData={quizQuestions[currentIndex]}
            onAnswer={handleAnswer}
            current={currentIndex}
            total={quizQuestions.length}
            score={score}
          />
      </motion.div>

      {modalType && (
        <QuizModal
          type={modalType}
          close={closeModal}
        />
      )}
    </>
  );
}

export default QuizGame;
