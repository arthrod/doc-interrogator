'use client';

import { createPlatePlugin } from 'platejs/react';

export const ReadOnlyKit = [
  createPlatePlugin({
    key: 'read-only',
    handlers: {
      onKeyDown: (editor) => (e) => {
        // Allow selection shortcuts
        if (e.metaKey || e.ctrlKey) {
          if (e.key === 'a' || e.key === 'c') return;
        }
        // Allow arrow keys and other navigation
        if (
          e.key === 'ArrowLeft' ||
          e.key === 'ArrowRight' ||
          e.key === 'ArrowUp' ||
          e.key === 'ArrowDown' ||
          e.key === 'Home' ||
          e.key === 'End' ||
          e.key === 'PageUp' ||
          e.key === 'PageDown'
        ) {
          return;
        }
        // Prevent all other keys
        e.preventDefault();
      },
      onPaste: () => (e) => {
        e.preventDefault();
      },
      onCut: () => (e) => {
        e.preventDefault();
      },
      onDrop: () => (e) => {
        e.preventDefault();
      },
    },
  }),
];
