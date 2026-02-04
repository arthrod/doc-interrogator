'use client';

import type { TDiscussion } from '@/components/editor/plugins/discussion-kit';

import { CommentPlugin } from '@platejs/comment/react';
import { MessageSquareIcon, MessagesSquareIcon, Trash2Icon } from 'lucide-react';
import { useEditorPlugin, useEditorRef } from 'platejs/react';

import { commentPlugin } from '@/components/editor/plugins/comment-kit';
import { discussionPlugin } from '@/components/editor/plugins/discussion-kit';

import { Button } from './button';
import { Card, CardContent, CardHeader } from './card';
import { Tooltip, TooltipContent, TooltipTrigger } from './tooltip';
import { cn } from '@/lib/utils';

export function AnswerCard({
  discussion,
  isActive,
}: {
  discussion: TDiscussion;
  isActive: boolean;
}) {
  const editor = useEditorRef();
  const { tf } = useEditorPlugin(CommentPlugin);
  const isResolved = discussion.isResolved;

  const handleJumpToLocation = () => {
    // Set as active
    editor.setOption(commentPlugin, 'activeId', discussion.id);

    // Find and scroll to it
    const pathMap = editor.getOption(commentPlugin, 'uniquePathMap');
    const blockPath = pathMap.get(discussion.id);

    if (blockPath) {
      const nodeEntry = editor.api.node(blockPath);
      if (nodeEntry) {
        const [node] = nodeEntry;
        const domNode = editor.api.toDOMNode(node);
        domNode?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  const handleAddComment = () => {
    // Set as active to open the BlockDiscussion popover
    editor.setOption(commentPlugin, 'activeId', discussion.id);
  };

  const handleDeleteAnswer = () => {
    // Remove the discussion from the discussions array
    const discussions = editor.getOption(discussionPlugin, 'discussions');
    const updatedDiscussions = discussions.filter((d) => d.id !== discussion.id);
    editor.setOption(discussionPlugin, 'discussions', updatedDiscussions);

    // Remove the comment marks (highlights) from the editor
    tf.comment.unsetMark({ id: discussion.id });
  };

  // Note: In the internal data structure, discussion.comments[] contains all items
  // The first item (index 0) is the "answer", subsequent items are "replies"
  const commentCount = discussion.comments.length;

  // Display logic: "1 answer" or "X replies" (commentCount - 1 for reply count)
  const displayText = commentCount === 1 
    ? '1 answer' 
    : `${commentCount - 1} ${commentCount === 2 ? 'reply' : 'replies'}`;

  return (
    <Card
      className={cn(
        'cursor-pointer transition-all hover:shadow-md',
        isActive && 'ring-2 ring-primary',
        isResolved && 'opacity-60'
      )}
      onClick={handleJumpToLocation}
    >
      <CardHeader className="p-3 pb-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {commentCount > 1 ? (
              <MessagesSquareIcon className="size-4" />
            ) : (
              <MessageSquareIcon className="size-4" />
            )}
            <span>{displayText}</span>
          </div>
          <div className="flex items-center gap-1">
            {isResolved && (
              <span className="rounded bg-green-100 px-2 py-0.5 text-xs text-green-800 dark:bg-green-900 dark:text-green-100">
                Resolved
              </span>
            )}
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-6 w-6 p-0"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddComment();
                  }}
                >
                  <MessageSquareIcon className="size-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Add comment</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-6 w-6 p-0 text-destructive hover:text-destructive"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteAnswer();
                  }}
                >
                  <Trash2Icon className="size-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Delete answer</TooltipContent>
            </Tooltip>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-3 pt-0">
        {discussion.documentContent && (
          <div className="mb-2 rounded-sm bg-muted/50 p-2 text-sm italic">
            "{discussion.documentContent}"
          </div>
        )}
        <Button
          className="mt-2"
          size="sm"
          variant="outline"
          onClick={(e) => {
            e.stopPropagation();
            handleJumpToLocation();
          }}
        >
          Jump to location
        </Button>
      </CardContent>
    </Card>
  );
}
