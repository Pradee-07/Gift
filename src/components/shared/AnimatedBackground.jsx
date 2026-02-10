import { motion } from "framer-motion";

function AnimatedBackground() {
  const hearts = Array.from({ length: 15 });

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">

      {/* Glow Blobs */}
      <motion.div
        className="absolute w-96 h-96 bg-lavender rounded-full blur-3xl opacity-30 top-10 left-10"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute w-96 h-96 bg-sky rounded-full blur-3xl opacity-30 bottom-10 right-10"
        animate={{ x: [0, -40, 0], y: [0, -30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute w-80 h-80 bg-love rounded-full blur-3xl opacity-20 top-1/2 left-1/3"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating Hearts */}
      {hearts.map((_, i) => {
        const randomLeft = Math.random() * 100 ;
        const randomDelay = Math.random() * 5;
        const randomDuration = 6 + Math.random() * 5;

        return (
          <>
          <motion.div
            key={i}
            initial={{ y: "100vh", opacity: 0 }}
            animate={{ y: "-10vh", opacity: 0.5 }}
            transition={{
              duration: randomDuration,
              repeat: Infinity,
              delay: randomDelay,
              ease: "linear",
            }}
            className="absolute text-love text-xl"
            style={{ left: `${randomLeft+randomLeft/3}%` }}
          >
            💗   
          </motion.div>
          <motion.div
            key={i}
            initial={{ y: "100vh", opacity: 0 }}
            animate={{ y: "-10vh", opacity: 0.4 }}
            transition={{
              duration: randomDuration,
              repeat: Infinity,
              delay: randomDelay,
              ease: "linear",
            }}
            className="absolute text-love text-xl"
            style={{ left: `${randomLeft+randomLeft/1.5}%` }}
          >  
          💜
          </motion.div>
          <motion.div
            key={i}
            initial={{ y: "100vh", opacity: 0 }}
            animate={{ y: "-10vh", opacity: 0.4 }}
            transition={{
              duration: randomDuration,
              repeat: Infinity,
              delay: randomDelay,
              ease: "linear",
            }}
            className="absolute text-love text-xl"
            style={{ left: `${randomLeft}%` }}
          >  
          🩵
          </motion.div>
          </>
          
        );
      })}
      {Array.from({ length: 20 }).map((_, i) => (
      <motion.div
        key={"sparkle-" + i}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.5, 0] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          delay: i * 0.3,
        }}
        className="absolute w-1 h-1 bg-white rounded-full"
        style={{
          top: `${Math.random() * 100}%`,
          left: `${Math.random() * 100}%`,
        }}
      />
    ))}
    </div>
  );
}

export default AnimatedBackground;
