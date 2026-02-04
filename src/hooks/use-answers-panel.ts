import { useEffect, useState } from 'react';

export function useAnswersPanel() {
  const [isOpen, setIsOpen] = useState(() => {
    if (typeof window === 'undefined') return true;
    const stored = localStorage.getItem('answers-panel-open');
    return stored ? stored === 'true' : true;
  });

  useEffect(() => {
    localStorage.setItem('answers-panel-open', String(isOpen));
  }, [isOpen]);

  const toggle = () => setIsOpen((prev) => !prev);

  return { isOpen, toggle, setIsOpen };
}
