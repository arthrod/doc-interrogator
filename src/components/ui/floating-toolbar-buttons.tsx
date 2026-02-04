'use client';

import * as React from 'react';

import { useEditorRef } from 'platejs/react';

import { commentPlugin } from '@/components/editor/plugins/comment-kit';
import { CommentToolbarButton } from './comment-toolbar-button';
import { ToolbarGroup } from './toolbar';

export function FloatingToolbarButtons() {
  const editor = useEditorRef();

  // Check if current selection already has comment marks
  // Always show just the Add Answer button on text selection
  const hasCommentMark = React.useMemo(() => {
    try {
      return editor.api.some.mark({ key: 'comment' });
    } catch {
      return false;
    }
  }, [editor]);

  return (
    <ToolbarGroup>
      <CommentToolbarButton />
    </ToolbarGroup>
  );
}
