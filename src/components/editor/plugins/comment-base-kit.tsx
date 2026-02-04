import { BaseCommentPlugin } from '@platejs/comment';

import { CommentLeaf } from '@/components/ui/comment-node';

export const BaseCommentKit = [
  BaseCommentPlugin.withComponent(CommentLeaf),
];
