import React, { useEffect, useRef, useState} from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ElegantTrailingPointerProps {
  size?: number;
  trailCount?: number;
  color?: string;
  opacity?: number;
  smoothness?: number;
  blendMode?: "normal" | "multiply" | "screen" | "overlay";


  enableTrail?: boolean;
  enableHoverEffects?: boolean;
  className?: string;
  trailDelay?: number;
}

interface PointerPosition {
  x: number;
  y: number;
  timestamp: number;
}


const ElegantTrailingPointer: React.FC<ElegantTrailingPointerProps> = ({
  size = 20,
  trailCount = 5,
  color = "#ffffff",
  opacity = 0.8,
  smoothness = 0.1,
  blendMode = "screen",

  enableHoverEffects = true,
  className = "",

}) => {
  const [, setTrailPositions] = useState<PointerPosition[]>([]);
  const [isHovering, setIsHovering] = useState(false);

  const [isVisible, setIsVisible] = useState(false);
  const [smoothedPosition, setSmoothedPosition] = useState({ x: 0, y: 0 });
  const trailRef = useRef<HTMLDivElement>(null);
 
  //@ts-ignore
  const rafRef = useRef<number>();

  // Smooth mouse movement with requestAnimationFrame
  useEffect(() => {
    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX - size / 2;
      targetY = e.clientY - size / 2;

      if (!isVisible) setIsVisible(true);

      // Add new trail position
      setTrailPositions((prev) => {
        const newTrail = [
          ...prev,
          { x: e.clientX, y: e.clientY, timestamp: Date.now() },
        ];
        return newTrail.slice(-trailCount);
      });


    };

    const animate = () => {
      currentX += (targetX - currentX) * smoothness;
      currentY += (targetY - currentY) * smoothness;

      setSmoothedPosition({ x: currentX, y: currentY });
      rafRef.current = requestAnimationFrame(animate);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      setTrailPositions([]);
      setIsHovering(false);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
      rafRef.current = requestAnimationFrame(animate);
    };

    // Add hover effect detection
    const handleElementHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.matches(
        'button, a, [role="button"], input, select, textarea, [onclick]'
      );
      setIsHovering(isInteractive);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("mouseover", handleElementHover);

    // Start animation loop
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mouseover", handleElementHover);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [ isVisible, size, smoothness,trailCount]);




  // Main pointer variants
  const pointerVariants = {
    initial: { scale: 0, opacity: 0 },
    animate: {
      scale: isHovering ? 1.5 : 1,
      opacity: isHovering ? 1 : opacity,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 300,
      },
    },
    exit: { scale: 0, opacity: 0 },
  };



  return (
    <AnimatePresence>
      {isVisible && (
        <div
          className={`fixed top-0 left-0 pointer-events-none z-50 ${className}`}
          style={{ mixBlendMode: blendMode }}
          ref={trailRef}
        >
          {/* Main Pointer */}
          <motion.div
            key="main-pointer"
            className="absolute rounded-full backdrop-blur-sm"
            style={{
              width: size,
              height: size,
              backgroundColor: color,
              boxShadow: `
                0 0 20px ${color}40,
                0 0 40px ${color}20,
                inset 0 0 20px ${color}30
              `,
            }}
            variants={{pointerVariants}}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{
              x: smoothedPosition.x,
              y: smoothedPosition.y,
            }}
          />

   
    
          {/* Hover Ring Effect */}
          {enableHoverEffects && isHovering && (
            <motion.div
              className="absolute rounded-full border-2 backdrop-blur-md"
              style={{
                width: size * 2,
                height: size * 2,
                borderColor: color,
                boxShadow: `0 0 30px ${color}50`,
                x: smoothedPosition.x + size / 2 - size,
                y: smoothedPosition.y + size / 2 - size,
              }}
              initial={{ scale: 0.5, opacity: 0.5 }}
              animate={{
                scale: 1,
                opacity: 0.6,
                transition: {
                  type: "spring",
                  damping: 25,
                  stiffness: 200,
                },
              }}
              exit={{ scale: 0, opacity: 0 }}
            />
          )}
        </div>
      )}
    </AnimatePresence>
  );
};

export default ElegantTrailingPointer;
