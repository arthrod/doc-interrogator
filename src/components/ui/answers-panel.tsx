'use client';

import * as React from 'react';

import { ChevronLeftIcon, ChevronRightIcon, FilterIcon, MessageSquareTextIcon } from 'lucide-react';
import { usePluginOption } from 'platejs/react';

import { discussionPlugin } from '@/components/editor/plugins/discussion-kit';
import { commentPlugin } from '@/components/editor/plugins/comment-kit';
import { useAnswersPanel } from '@/hooks/use-answers-panel';

import { Button } from './button';
import { AnswerCard } from './answer-card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from './dropdown-menu';
import { cn } from '@/lib/utils';

type FilterType = 'all' | 'unresolved' | 'resolved';

export function AnswersPanel() {
  const { isOpen, toggle } = useAnswersPanel();
  const [filter, setFilter] = React.useState<FilterType>('all');
  const discussions = usePluginOption(discussionPlugin, 'discussions');
  const activeId = usePluginOption(commentPlugin, 'activeId');

  const filteredDiscussions = React.useMemo(() => {
    if (filter === 'all') return discussions;
    if (filter === 'unresolved')
      return discussions.filter((d) => !d.isResolved);
    return discussions.filter((d) => d.isResolved);
  }, [discussions, filter]);

  return (
    <div
      className={cn(
        'relative flex h-full flex-col border-l bg-background transition-all duration-300',
        isOpen ? 'w-[350px]' : 'w-0'
      )}
    >
      {/* Toggle Button */}
      <Button
        className={cn(
          'absolute left-0 top-4 z-10 h-8 w-8 -translate-x-1/2 rounded-full shadow-md',
          !isOpen && 'left-0 translate-x-0'
        )}
        size="icon"
        variant="outline"
        onClick={toggle}
      >
        {isOpen ? (
          <ChevronRightIcon className="size-4" />
        ) : (
          <ChevronLeftIcon className="size-4" />
        )}
      </Button>

      {/* Panel Content */}
      {isOpen && (
        <>
          {/* Header */}
          <div className="border-b p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Answers</h2>
              {/* TODO: Add category filter dropdown here alongside all/resolved/unresolved filters
                   Example: Add a second DropdownMenu for filtering by category (e.g., legal, financial, technical)
                   Categories will be stored in discussion.category field (see discussion-kit.tsx TODO)
              */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="sm" variant="outline">
                    <FilterIcon className="mr-2 size-4" />
                    {filter === 'all'
                      ? 'All'
                      : filter === 'unresolved'
                        ? 'Unresolved'
                        : 'Resolved'}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuRadioGroup
                    value={filter}
                    onValueChange={(value) => setFilter(value as FilterType)}
                  >
                    <DropdownMenuRadioItem value="all">
                      All Answers
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="unresolved">
                      Unresolved
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="resolved">
                      Resolved
                    </DropdownMenuRadioItem>
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {filteredDiscussions.length}{' '}
              {filteredDiscussions.length === 1 ? 'answer' : 'answers'}
            </p>
          </div>

          {/* Answers List */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {filteredDiscussions.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center text-sm text-muted-foreground">
                <MessageSquareTextIcon className="mb-2 size-8" />
                <p>No answers yet</p>
                <p className="mt-1 text-xs">
                  Select text to add an answer
                </p>
              </div>
            ) : (
              filteredDiscussions.map((discussion) => (
                <AnswerCard
                  key={discussion.id}
                  discussion={discussion}
                  isActive={activeId === discussion.id}
                />
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}
