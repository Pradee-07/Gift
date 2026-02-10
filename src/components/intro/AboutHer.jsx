import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import PageWrapper from "../shared/PageWrapper";
import herImage from "../../assets/images/she.jpeg";

function AboutHer({ next }) {
  const [typingDone, setTypingDone] = useState(false);

  const aboutText = `➤ Epovumey neeye eludhi na padichey palagiruchi laa… 🫠
Oru change ku Ippo edho enala mudinja konjam eludhuren 🤗

➤ You are the lavender in my life when everything feels grey.
(English la lam eludha varala di enaku 😌)

➤ Like enaku na yen oru visayam panra nu theriyama irundhaalum…
Nee dha enoda enakana safe place ah irundha.
You are actually my HOME amidst all this chaos.

➤ Somehow you made my ordinary days feel like festivals.`;

  const typeSpeed = 30;

  useEffect(() => {
    const totalTime = aboutText.length * typeSpeed;

    const timer = setTimeout(() => {
      setTypingDone(true);
    }, totalTime + 500);

    return () => clearTimeout(timer);
  }, []);

  return (
  <PageWrapper>
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-10">

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl md:text-4xl font-bold text-center mb-6"
      >
        About My Kirukkiiii !! 💜🫂
      </motion.h2>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row items-center gap-8 max-w-5xl w-full">

        {/* Image */}
        <div className="w-44 h-44 md:w-60 md:h-60 rounded-3xl overflow-hidden shadow-2xl flex-shrink-0">
          <img
            src={herImage}
            alt="her"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Text */}
        <div className="whitespace-pre-line text-sm md:text-base text-gray-700 leading-relaxed max-w-xl text-center md:text-left">
          <Typewriter
            words={[aboutText]}
            loop={1}
            cursor
            cursorStyle="|"
            typeSpeed={typeSpeed}
            deleteSpeed={0}
            delaySpeed={1000000}
          />
        </div>
      </div>

      {/* Button directly after text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: typingDone ? 1 : 0 }}
        className="mt-6"
      >
        <button
          onClick={next}
          disabled={!typingDone}
          className={`bg-gradient-to-r from-lavender to-sky text-white px-6 py-3 rounded-full shadow-xl transition-all duration-300 hover:scale-105 ${
            !typingDone ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          Adutha Section Polama?? 👀
        </button>
      </motion.div>

    </div>
  </PageWrapper>
);

}

export default AboutHer;
