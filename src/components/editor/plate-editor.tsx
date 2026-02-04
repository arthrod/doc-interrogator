'use client';

import { normalizeNodeId } from 'platejs';
import { Plate, usePlateEditor } from 'platejs/react';

import { EditorKit } from '@/components/editor/editor-kit';
import { Editor, EditorContainer } from '@/components/ui/editor';
import { AnswersPanel } from '@/components/ui/answers-panel';

export function PlateEditor() {
  const editor = usePlateEditor({
    plugins: EditorKit,
    value: [
      {
        type: 'p',
        children: [{ text: '' }],
      },
    ],
  });

  return (
    <Plate editor={editor}>
      <div className="flex h-screen overflow-hidden">
        <EditorContainer className="flex-1 overflow-y-auto">
          <Editor variant="fullWidth" />
        </EditorContainer>
        <AnswersPanel />
      </div>
    </Plate>
  );
}
