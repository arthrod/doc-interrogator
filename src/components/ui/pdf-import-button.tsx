'use client';

import * as React from 'react';

import { FileText } from 'lucide-react';
import { useEditorRef } from 'platejs/react';
import { toast } from 'sonner';

import { extractTextFromPDF, convertTextToPlateValue } from '@/lib/pdf-parser';

import { Button } from './button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from './tooltip';

export function PdfImportButton() {
  const editor = useEditorRef();
  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      toast.error('Please select a valid PDF file');
      return;
    }

    const toastId = toast.loading('Extracting text from PDF...');

    try {
      const nodes = await extractTextFromPDF(file);
      const value = convertTextToPlateValue(nodes);
      
      // Insert the content at the current selection
      editor.tf.insertNodes(value);
      
      toast.success('PDF content imported successfully!', { id: toastId });
      
      // Reset input
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    } catch (error) {
      console.error('Error importing PDF:', error);
      toast.error('Failed to import PDF content', { id: toastId });
    }
  };

  return (
    <>
      <input
        ref={inputRef}
        accept=".pdf"
        className="hidden"
        type="file"
        onChange={handleFileChange}
      />
      
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => inputRef.current?.click()}
          >
            <FileText className="size-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Import PDF Text</TooltipContent>
      </Tooltip>
    </>
  );
}
