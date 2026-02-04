import { BaseListPlugin } from '@platejs/list';
import { KEYS } from 'platejs';

import { BlockList } from '@/components/ui/block-list';

export const BaseListKit = [
  // Indent plugin removed
  BaseListPlugin.configure({
    inject: {
      targetPlugins: [
        ...KEYS.heading,
        KEYS.p,
        KEYS.blockquote,
        KEYS.codeBlock,
      ],
    },
    render: {
      belowNodes: BlockList as any, // Type cast to handle RenderNodeWrapper vs RenderStaticNodeWrapper
    },
  }),
];
