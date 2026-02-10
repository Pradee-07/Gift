import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageWrapper from "../shared/PageWrapper";
import { memories } from "../../data/memories";
import { useSwipeable } from "react-swipeable";
import musicFile from "../../assets/music/music.mp3";

function DoYouRemember({ next }) {
  const [index, setIndex] = useState(0);
  const [showCaption, setShowCaption] = useState(false);
  const [showGamePopup, setShowGamePopup] = useState(false);


  // 🎵 MUSIC SETUP
const audioRef = useRef(null);
const fadeRef = useRef(null);

useEffect(() => {
  // Prevent duplicate audio in StrictMode
  if (audioRef.current) return;

  const audio = new Audio(musicFile);
  audio.loop = true;
  audio.volume = 0;
  audioRef.current = audio;

  const playAudio = async () => {
    try {
      await audio.play();

      let vol = 0;
      fadeRef.current = setInterval(() => {
        if (vol < 0.3) {
          vol += 0.01;
          audio.volume = vol;
        } else {
          clearInterval(fadeRef.current);
        }
      }, 120);

    } catch (err) {
      console.log("Autoplay blocked. Waiting for interaction...");

      // If autoplay blocked → start on first interaction
      const resume = async () => {
        await audio.play();
        document.removeEventListener("click", resume);
      };

      document.addEventListener("click", resume);
    }
  };

  playAudio();

  return () => {
    if (fadeRef.current) clearInterval(fadeRef.current);
    audio.pause();
    audio.currentTime = 0;
    audioRef.current = null;
  };

}, []);


  const handlers = useSwipeable({
    onSwipedLeft: () => showCaption && handleNext(),
  });

  const handleNext = () => {
    setShowCaption(false);

    if (index < memories.length - 1) {
      setIndex((prev) => prev + 1);
    } else {
      setShowGamePopup(true);
    }
  };

  const progress = ((index + 1) / memories.length) * 100;

  return (
    <PageWrapper>
      <div className="h-screen w-full flex flex-col px-4 sm:px-6 py-6 overflow-hidden">

        {/* 🔥 Progress Bar */}
        <div className="w-full max-w-3xl mx-auto mt-2">
          <div className="h-3 bg-white/40 rounded-full overflow-hidden shadow-inner">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.6 }}
              className="h-full bg-gradient-to-r from-lavender via-love to-sky"
            />
          </div>

          <p className="text-center text-sm mt-2 text-gray-600">
            Memory {index + 1} of {memories.length}
          </p>
        </div>

        {/* 💭 Main Content */}
        <div
          {...handlers}
          className="flex-1 flex flex-col items-center justify-between text-center max-w-2xl mx-auto w-full mt-4"
        >
          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-2xl sm:text-3xl md:text-4xl font-semibold"
          >
            Do you remember this? 💭
          </motion.h2>

          {/* Memory Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -100, opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="cursor-pointer w-full flex justify-center my-4"
              onClick={() => setShowCaption(true)}
            >
              <div className="bg-white p-4 rounded-2xl shadow-2xl w-full max-w-md">
                <motion.img
                  src={memories[index].image}
                  alt="memory"
                  initial={{ filter: "blur(10px)" }}
                  animate={{ filter: showCaption ? "blur(0px)" : "blur(6px)" }}
                  transition={{ duration: 0.8 }}
                  className="rounded-xl w-full max-h-[45vh] object-contain"
                />

                <p className="text-xs sm:text-sm text-gray-500 mt-3">
                  Our Memories
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Caption + Button */}
          <div className="min-h-[140px] flex flex-col items-center justify-end w-full">

            {showCaption && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white/70 backdrop-blur-md px-5 py-4 rounded-2xl shadow-lg w-full max-w-md"
              >
                <p className="text-base sm:text-lg font-medium text-gray-700">
                  {memories[index].caption}
                </p>
              </motion.div>
            )}

            {showCaption && (
              <motion.button
                onClick={handleNext}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-4 bg-sky text-white px-6 py-3 rounded-full shadow-lg"
              >
              💜  Next 💙
              </motion.button>
            )}
          </div>
        </div>
      </div>

      {/* 🎮 Game Popup */}
      <AnimatePresence>
        {showGamePopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-3xl p-8 text-center max-w-sm mx-4 shadow-2xl"
            >
              <h3 className="text-2xl font-semibold mb-4">
                Epdi irundhucii di Kirukkiii... 💜 <br />
                I know unaku idellam kandipa nyabagam irukumnu!!
              </h3>

              <p className="text-gray-600 mb-6">
                So… Now Expect The Unexpectedd 😉
              </p>

              <button
                onClick={next}
                className="bg-gradient-to-r from-lavender to-sky text-white px-6 py-3 rounded-full shadow-lg hover:scale-105 transition"
              >
                Arambikalamaaa 
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </PageWrapper>
  );
}

export default DoYouRemember;
