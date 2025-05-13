import { motion } from 'framer-motion';
import { useAnimation } from '../../context/AnimationContext';

export const FadeIn = ({ 
  children, 
  delay = 0, 
  duration = 0.5, 
  className = "", 
  ...props 
}) => {
  const { isReady } = useAnimation();
  
  const variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        duration, 
        delay: isReady ? delay : delay + 0.5,
        ease: "easeOut" 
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