import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import PageWrapper from "../shared/PageWrapper";

function Intro({ next }) {
  const [typingDone, setTypingDone] = useState(false);

  const introText = `Heyyy Kirukkii 💜!!!
I made something special for us...
Ready?`;

  const typeSpeed = 50;

  useEffect(() => {
    const totalTime = introText.length * typeSpeed;

    const timer = setTimeout(() => {
      setTypingDone(true);
    }, totalTime + 300); // small buffer

    return () => clearTimeout(timer);
  }, []);

  return (
    <PageWrapper>
      <div className="h-screen flex flex-col justify-center items-center text-center px-6">

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="whitespace-pre-line text-3xl md:text-5xl font-semibold mb-8"
        >
          <Typewriter
            words={[introText]}
            loop={1}
            cursor
            cursorStyle="|"
            typeSpeed={typeSpeed}
            deleteSpeed={0}
            delaySpeed={1000000}
          />
        </motion.h1>

        <motion.button
          onClick={next}
          disabled={!typingDone}
          initial={{ opacity: 0 }}
          animate={{ opacity: typingDone ? 1 : 0 }}
          whileHover={typingDone ? { scale: 1.1 } : {}}
          className={`bg-lavender text-white px-8 py-3 rounded-full shadow-xl transition ${
            !typingDone ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          Let’s Begin 💗
        </motion.button>

      </div>
    </PageWrapper>
  );
}

export default Intro;
