import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import MLogoL from "../../public/MLogoL.png"

export function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navVariants = {
    transparent: {
      backgroundColor: "rgba(0, 0, 0, 0)",
      backdropFilter: "blur(2px)",
      
    },
    scrolled: {
      backgroundColor: "rgba(0, 0, 0, 0.95)",
      backdropFilter: "blur(10px)",

    },
  };



  const navItems = ["Home", "About", "Services", "Contact"];

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 px-8 py-4"
      initial="transparent"
      animate={isScrolled ? "scrolled" : "transparent"}
      variants={navVariants}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <div className="w-full px-4  flex justify-between items-center">
        {/* Site Name */}
        <motion.div
          className="flex items-center "
          initial="hidden"
          animate="visible"
          //   variants={itemVariants}
        >
            <div className="mr-4" >

          <motion.img
            src={MLogoL}
            className="h-20 object-cover hover:cursor-pointer "
            whileHover={{
                scale:1.1
            }}
            
            />
            </div>
     
        </motion.div>

        {/* Navigation Items */}
        <div className="flex items-center space-x-8 ">
          {navItems.map((item, index) => (
            <motion.a
              key={item}
              href="#"
              className="text-gray-300 hover:text-white font-medium text-md uppercase tracking-wider relative"
              initial="hidden"
              animate="visible"
              variants={{
                hover : {
                    scale : 1.2,
                    background:"#a23c26",
                    padding:"20px 20px"
                 
                }
              }}
              custom={index}
              transition={{duration:0.3}}
              whileHover="hover"
            >
              {item}
          
            </motion.a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}
