'use client';

import * as React from 'react';

import { CommentPlugin } from '@platejs/comment/react';
import { getCommentKey, getDraftCommentKey } from '@platejs/comment';
import { nanoid } from 'platejs';
import { useEditorRef, usePluginOption } from 'platejs/react';

import { commentPlugin } from '@/components/editor/plugins/comment-kit';
import { discussionPlugin, type TDiscussion } from '@/components/editor/plugins/discussion-kit';

import { Button } from './button';

export function CommentToolbarButton() {
  const editor = useEditorRef();
  const discussions = usePluginOption(discussionPlugin, 'discussions');

  const handleAddAnswer = () => {
    // Set draft first to mark the selection
    editor.getTransforms(commentPlugin).comment.setDraft();

    // Get the draft comment nodes
    const commentsNodeEntry = editor
      .getApi(CommentPlugin)
      .comment.nodes({ at: [], isDraft: true });

    if (commentsNodeEntry.length === 0) return;

    // Get the highlighted text as the answer content
    const documentContent = commentsNodeEntry
      .map(([node]) => node.text)
      .join('');

    const discussionId = nanoid();

    // Create the answer with the highlighted text as both the document content and the answer itself
    const newDiscussion: TDiscussion = {
      id: discussionId,
      comments: [
        {
          id: nanoid(),
          contentRich: [{ type: 'p', children: [{ text: documentContent }] }],
          createdAt: new Date(),
          discussionId,
          isEdited: false,
          userId: editor.getOption(discussionPlugin, 'currentUserId'),
        },
      ],
      createdAt: new Date(),
      documentContent,
      isResolved: false,
      userId: editor.getOption(discussionPlugin, 'currentUserId'),
    };

    // Add to discussions
    editor.setOption(discussionPlugin, 'discussions', [
      ...discussions,
      newDiscussion,
    ]);

    // Convert draft marks to real comment marks
    commentsNodeEntry.forEach(([, path]) => {
      editor.tf.setNodes(
        {
          [getCommentKey(discussionId)]: true,
        },
        { at: path, split: true }
      );
      editor.tf.unsetNodes([getDraftCommentKey()], { at: path });
    });

    // Don't set activeId - we don't want to open the popover
  };

  return (
    <Button
      size="sm"
      variant="ghost"
      onClick={handleAddAnswer}
      data-plate-prevent-overlay
    >
      Add Answer
    </Button>
  );
}
