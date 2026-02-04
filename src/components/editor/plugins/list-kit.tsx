'use client';

import { ListPlugin } from '@platejs/list/react';
import { KEYS } from 'platejs';

// IndentKit removed
import { BlockList } from '@/components/ui/block-list';

export const ListKit = [
  // IndentKit removed
  ListPlugin.configure({
    inject: {
      targetPlugins: [
        ...KEYS.heading,
        KEYS.p,
        KEYS.blockquote,
        KEYS.codeBlock,
        KEYS.toggle,
        KEYS.img,
      ],
    },
    render: {
      belowNodes: BlockList,
    },
  }),
];
