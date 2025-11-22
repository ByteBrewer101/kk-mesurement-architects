import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Enhanced AnimatedHeading with character animation
const EnhancedAnimatedHeading: React.FC = () => {
  const text: string = "measurement architects";
  const letters: string[] = text.split("");

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center bg-white z-50"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        filter: "blur(25px)",
        scale: 1.3,
      }}
      transition={{
        duration: 2,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="flex flex-wrap justify-center gap-1 md:gap-2">
        {letters.map((letter: string, index: number) => (
          <motion.span
            key={index}
            className="text-6xl md:text-8xl font-bold text-gray-900 inline-block"
            initial={{
              opacity: 0,
              y: 60,
              filter: "blur(10px)",
            }}
            animate={{
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
            }}
            transition={{
              duration: 0.8,
              delay: index * 0.05,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            {letter === " " ? "\u00A0" : letter}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
};

// Enhanced Hero with floating elements
const EnhancedHero: React.FC = () => {
  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4 relative overflow-hidden"
      initial={{
        opacity: 0,
        filter: "blur(25px)",
      }}
      animate={{
        opacity: 1,
        filter: "blur(0px)",
      }}
      transition={{
        duration: 2,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {/* Background floating elements */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-4 h-4 bg-white rounded-full opacity-20"
        animate={{
          y: [0, -30, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-1/3 right-1/3 w-6 h-6 bg-blue-400 rounded-full opacity-30"
        animate={{
          y: [0, 40, 0],
          scale: [1, 1.5, 1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      <div className="text-center max-w-4xl relative z-10">
        <motion.h2
          className="text-5xl md:text-7xl font-bold text-white mb-6"
          initial={{ y: 50, opacity: 0, filter: "blur(10px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          transition={{ delay: 0.5, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          Precision Meets
        </motion.h2>
        <motion.h2
          className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-6"
          initial={{ y: 50, opacity: 0, filter: "blur(10px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          transition={{ delay: 0.8, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          Innovation
        </motion.h2>
        <motion.p
          className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.8 }}
        >
          We architect digital solutions with mathematical precision and
          creative vision, building experiences that stand the test of time.
        </motion.p>
        <motion.div
          className="flex gap-4 justify-center flex-wrap"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
        >
          <motion.button
            className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            View Projects
          </motion.button>
          <motion.button
            className="border border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-gray-900 transition-colors"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Learn More
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
};

// Main Enhanced App Component
const EnhancedApp: React.FC = () => {
  const [showHeading, setShowHeading] = useState<boolean>(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowHeading(false);
    }, 4000); // Show heading for 4 seconds (longer for character animation)

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {showHeading ? (
          <EnhancedAnimatedHeading key="heading" />
        ) : (
          <EnhancedHero key="hero" />
        )}
      </AnimatePresence>
    </div>
  );
};

export default EnhancedApp;
