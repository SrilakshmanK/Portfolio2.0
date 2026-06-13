import { useEffect, useState, useCallback } from 'react';

export function useTypingAnimation(texts, { typeSpeed = 80, deleteSpeed = 40, pauseTime = 2500 } = {}) {
  const [currentText, setCurrentText] = useState('');
  const [showCursor, setShowCursor] = useState(true);

  const animate = useCallback(() => {
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeoutId;

    function type() {
      const fullText = texts[textIndex];

      if (isDeleting) {
        charIndex--;
      } else {
        charIndex++;
      }

      setCurrentText(fullText.substring(0, charIndex));

      let nextDelay = isDeleting ? deleteSpeed : typeSpeed;

      if (!isDeleting && charIndex === fullText.length) {
        nextDelay = pauseTime;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        nextDelay = 500;
      }

      timeoutId = setTimeout(type, nextDelay);
    }

    timeoutId = setTimeout(type, 1000);

    return () => clearTimeout(timeoutId);
  }, [texts, typeSpeed, deleteSpeed, pauseTime]);

  useEffect(() => {
    const cleanup = animate();
    return cleanup;
  }, [animate]);

  return { currentText, showCursor };
}
