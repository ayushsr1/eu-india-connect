import { useState, useEffect } from 'react';

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      // Precision check to avoid division by zero
      const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setProgress(scrolled);
    };
    
    // Use passive listener for better scroll performance
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] z-[1001] bg-transparent pointer-events-none">
      <div 
        className="h-full bg-accent transition-all duration-150 ease-out shadow-[0_0_8px_rgba(249,115,22,0.5)]"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}