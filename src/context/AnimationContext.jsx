import { createContext, useContext, useState, useEffect } from 'react';

const AnimationContext = createContext({
  isReady: false,
  setIsReady: () => {},
});

export const AnimationProvider = ({ children }) => {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Allow animations to start after the page has fully loaded
    if (document.readyState === 'complete') {
      setIsReady(true);
    } else {
      window.addEventListener('load', () => setIsReady(true));
      // Fallback in case the load event already fired
      setTimeout(() => setIsReady(true), 1000);
    }

    return () => window.removeEventListener('load', () => setIsReady(true));
  }, []);

  return (
    <AnimationContext.Provider value={{ isReady, setIsReady }}>
      {children}
    </AnimationContext.Provider>
  );
};

export const useAnimation = () => useContext(AnimationContext);