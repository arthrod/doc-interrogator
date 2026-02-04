'use client';

import { PdfImportButton } from './pdf-import-button';
import { ToolbarGroup } from './toolbar';

export function FixedToolbarButtons() {
  return (
    <div className="flex w-full">
      <ToolbarGroup>
        <PdfImportButton />
      </ToolbarGroup>
    </div>
  );
}
