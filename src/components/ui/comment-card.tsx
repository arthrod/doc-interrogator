'use client';

import type { TDiscussion } from '@/components/editor/plugins/discussion-kit';

import { MessageSquareIcon, MessagesSquareIcon } from 'lucide-react';
import { useEditorRef } from 'platejs/react';

import { commentPlugin } from '@/components/editor/plugins/comment-kit';

import { Button } from './button';
import { Card, CardContent, CardHeader } from './card';
import { cn } from '@/lib/utils';

export function CommentCard({
  discussion,
  isActive,
}: {
  discussion: TDiscussion;
  isActive: boolean;
}) {
  const editor = useEditorRef();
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

  const firstComment = discussion.comments[0];
  const commentCount = discussion.comments.length;
  const commentText = (firstComment?.contentRich?.[0]?.children?.[0]?.text as string) || '';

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
            <span>
              {commentCount} {commentCount === 1 ? 'comment' : 'comments'}
            </span>
          </div>
          {isResolved && (
            <span className="rounded bg-green-100 px-2 py-0.5 text-xs text-green-800 dark:bg-green-900 dark:text-green-100">
              Resolved
            </span>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-3 pt-0">
        {discussion.documentContent && (
          <div className="mb-2 rounded-sm bg-muted/50 p-2 text-sm italic">
            "{discussion.documentContent}"
          </div>
        )}
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {commentText}
        </p>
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
