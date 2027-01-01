import { motion } from 'framer-motion';
import { useAnimation } from '../../context/AnimationContext';

export const SlideIn = ({ 
  children, 
  delay = 0, 
  duration = 0.5, 
  direction = "left", 
  distance = 50,
  className = "", 
  ...props 
}) => {
  const { isReady } = useAnimation();
  
  const getInitialX = () => {
    if (direction === "left") return -distance;
    if (direction === "right") return distance;
    return 0;
  };
  
  const getInitialY = () => {
    if (direction === "up") return -distance;
    if (direction === "down") return distance;
    return 0;
  };
  
  const variants = {
    hidden: { 
      opacity: 0, 
      x: getInitialX(),
      y: getInitialY(),
    },
    visible: { 
      opacity: 1,
      x: 0,
      y: 0,
      transition: { 
        duration, 
        delay: isReady ? delay : delay + 0.5,
        ease: [0.25, 0.1, 0.25, 1.0] // cubic-bezier easing
      }
    }
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={variants}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};