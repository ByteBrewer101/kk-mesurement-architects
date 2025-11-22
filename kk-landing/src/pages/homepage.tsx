import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Hero } from "@/components/Hero";
import BlurText from "@/components/BlurText";
import MLogo from "../../public/MLogo.png";

export function HomePage() {
  const [showHeading, setShowHeading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowHeading(false), 5500); // Slightly reduced for better flow
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative">
      {/* Background content with smooth transition */}
      <motion.div
        animate={{
          filter: showHeading ? "blur(8px)" : "blur(0px)",
          scale: showHeading ? 0.95 : 1,
        }}
        transition={{
          duration: 1.2,
          ease: [0.22, 1, 0.36, 1],
          delay: showHeading ? 0 : 0.2, // Small delay when showing content
        }}
      >
        <Hero />

        <div className="h-[500px]">hello</div>
      </motion.div>

      {/* Overlay animation */}
      <AnimatePresence mode="wait">
        {showHeading && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center bg-black z-50"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              transition: {
                duration: 1.5,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.3, // Allows text animation to complete
              },
            }}
          >
            <div className="flex flex-col items-center gap-3">
              {/* Logo animation */}
              <motion.img
                className="h-30 w-30"
                src={MLogo}
                alt="Logo"
                initial={{ filter: "blur(8px)", opacity: 0, scale: 0.8 }}
                animate={{
                  filter: "blur(0px)",
                  opacity: 1,
                  scale: 1,
                  transition: {
                    type: "spring",
                    stiffness: 120,
                    damping: 10,
                    delay: 0.5, // Slightly earlier for better sequencing
                    duration: 1.2,
                  },
                }}
                exit={{
                  filter: "blur(0px)",
                  scaleX: 20,
                  scaleY: 20,
                  opacity: 0,

                  transition: {
                    duration: 3.0,
                    ease: [0.215, 0.61, 0.355, 1],
                    delay: 0.3, // Allows text animation to complete
                  },
                }}
              />

              {/* Text animation */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    delay: 1.2, // Starts after logo is mostly visible
                    duration: 3,
                  },
                }}
              >
                <BlurText
                  text="Mesurement Architects"
                  delay={200} // Increased delay for more dramatic effect
                  animateBy="letters"
                  direction="top"
                  className="text-3xl lg:text-5xl bodoni-bold text-gray-200"
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
