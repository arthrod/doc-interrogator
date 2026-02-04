'use client';

import { PdfImportButton } from './pdf-import-button';
import { ToolbarGroup } from './toolbar';

export function FixedToolbarButtons() {
  return (
    <div className="flex w-full">
      <ToolbarGroup>
        <PdfImportButton />
      </ToolbarGroup>

          <ToolbarGroup>
            <MoreToolbarButton />
          </ToolbarGroup>
        </>
      )}

      <div className="grow" />

      <ToolbarGroup>
        <MarkToolbarButton nodeType={KEYS.highlight} tooltip="Highlight">
          <HighlighterIcon />
        </MarkToolbarButton>
        <CommentToolbarButton />
      </ToolbarGroup>

      <ToolbarGroup>
        <ModeToolbarButton />
      </ToolbarGroup>
    </div>
  );
}
