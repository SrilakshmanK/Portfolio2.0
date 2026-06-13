import { useEffect, useState } from 'react';

export function useCounterAnimation(target, trigger) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!trigger) return;

    let current = 0;
    const duration = 1500;
    const stepTime = Math.max(Math.floor(duration / target), 30);
    const increment = Math.max(1, Math.floor(target / (duration / stepTime)));
    let timeoutId;

    function update() {
      current += increment;
      if (current >= target) {
        setDisplayValue(target);
        return;
      }
      setDisplayValue(current);
      timeoutId = setTimeout(update, stepTime);
    }

    timeoutId = setTimeout(update, 200);

    return () => clearTimeout(timeoutId);
  }, [target, trigger]);

  return displayValue;
}
