import { motion } from "framer-motion";

const BorderFillAnimationWithText = () => {
  return (
    <div style={{ padding: "50px", display: "flex", justifyContent: "center" }}>
      <motion.div
        style={{
          position: "relative",
          width: "300px",
          height: "200px",
          border: "2px solid transparent",
          borderRadius: "8px",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        initial={{ borderColor: "transparent" }}
        animate={{ borderColor: "black" }}
        transition={{ duration: 0.8 }}
      >
        {/* Fill animation */}
        <motion.div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "black",
            transformOrigin: "left center",
            zIndex: 1,
          }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{
            duration: 1.2,
            delay: 0.8,
            ease: "easeInOut",
          }}
        />

        {/* TEXT GOES HERE - Replace "Hello World" with your text */}
        <motion.span
          style={{
            color: "white", // Text color
            fontSize: "24px", // Text size
            fontWeight: "bold", // Text weight
            zIndex: 2,
            position: "relative",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          Mesurement Architects
        </motion.span>
      </motion.div>
    </div>
  );
};

export default BorderFillAnimationWithText;
