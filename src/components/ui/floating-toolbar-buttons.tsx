'use client';

import * as React from 'react';

import { useEditorRef } from 'platejs/react';
import { CommentToolbarButton } from './comment-toolbar-button';
import { ToolbarGroup } from './toolbar';

export function FloatingToolbarButtons() {
  // Always show just the Add Answer button on text selection

  return (
    <ToolbarGroup>
      <CommentToolbarButton />
    </ToolbarGroup>
  );
}
