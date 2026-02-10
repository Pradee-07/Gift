import { useState } from "react";

// Intro & Memory Flow
import Intro from "./components/intro/Intro";
import AboutHer from "./components/intro/AboutHer";
import DoYouRemember from "./components/memories/DoYouRemember";

// Quiz & Games
import QuizSection from "./components/quiz/QuizSection";
import HeartGame from "./components/heartGame/HeartGame";

// Final
import Proposal from "./components/proposal/Proposal";

function App() {
  const [screen, setScreen] = useState("intro");

  const goTo = (nextScreen) => {
    setScreen(nextScreen);
  };

  return (
    <>
      {screen === "intro" && (
        <Intro next={() => goTo("about")} />
      )}

      {screen === "about" && (
        <AboutHer next={() => goTo("memories")} />
      )}

      {screen === "memories" && (
        <DoYouRemember next={() => goTo("quiz")} />
      )}



      {screen === "quiz" && (
        <QuizSection next={() => goTo("heartgame")} />
      )}

      {screen === "heartgame" && (
        <HeartGame next={() => goTo("proposal")} />
      )}

      {screen === "proposal" && (
        <Proposal />
      )}
    </>
  );
}

export default App;
