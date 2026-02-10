import { useState } from "react";
import QuizIntro from "./QuizIntro";
import QuizGame from "./QuizGame";

function QuizSection({ next }) {

  const [started, setStarted] = useState(false);

  if (!started) {
    return <QuizIntro startQuiz={() => setStarted(true)} />;
  }

  return <QuizGame goToHeartGame={next} />;
}

export default QuizSection;
