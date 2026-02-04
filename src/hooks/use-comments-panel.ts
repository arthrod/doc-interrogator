import { useEffect, useState } from 'react';

export function useCommentsPanel() {
  const [isOpen, setIsOpen] = useState(() => {
    if (typeof window === 'undefined') return true;
    const stored = localStorage.getItem('comments-panel-open');
    return stored ? stored === 'true' : true;
  });

  useEffect(() => {
    localStorage.setItem('comments-panel-open', String(isOpen));
  }, [isOpen]);

  const toggle = () => setIsOpen((prev) => !prev);

  return { isOpen, toggle, setIsOpen };
}
