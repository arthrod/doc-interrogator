import * as pdfjsLib from 'pdfjs-dist';
import type { TextItem } from 'pdfjs-dist/types/src/display/api';

// Set worker path using jsdelivr CDN which is more reliable
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdn.jsdelivr.net/npm/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

// Suppress PDF.js warnings about fonts (optional - these are harmless)
const originalWarn = console.warn;
console.warn = function (...args) {
  if (args[0]?.includes?.('TT: undefined function')) {
    return; // Suppress font warnings
  }
  originalWarn.apply(console, args);
};

interface ParsedLine {
  text: string;
  y: number;
  fontSize: number;
  height: number;
}

function isBulletPoint(text: string): boolean {
  // Check for numbered lists (1. 2. or 1) 2) etc.)
  if (text.match(/^[\d]+[\.)]\s/)) return true;
  
  // Check for various bullet characters at the start followed by space
  // Includes: • ○ ● ◦ ■ □ ▪ ▫ - * ~ → and many other unicode bullets
  // Also includes special PDF characters like  (U+F0B7), (U+F0A7), etc.
  const bulletPattern = /^[\u2022\u2023\u25E6\u2043\u2219\u25aa\u25ab\u25CF\u25CB\u25A0\u25A1\u25C6\u25C7\u25C9\u25C8\u25B8\u25B9\u25BA\u25BB\u29BE\u29BF\u2023\u2043\u204C\u204D\u2027\u2219\u22C5\u22C6\u2605\u2606\u2726\u2727\u2731\u2732\u2733\u2734\u2735\u2736\u2737\u2738\u2739\u273A\u273B\u273C\u273D\u273E\u273F\u2740\u2741\u2742\u2743\u2744\u2745\u2746\u2747\u2748\u2749\u274A\u274B\u25BA\u25B6\u25B7\u25B8\u25B9\u25C2\u25C3\u25C4\u25C5\u25CB\u25CF\u25C9\u25CC\u25CD\u25D0\u25D1\u25D2\u25D3\u25D4\u25D5\u25D6\u25D7\u25D8\u2299\u229A\u229B\u229C\u229D\u22A0\u22A1\u25A0\u25A1\u25AA\u25AB\u25AC\u25AD\u25AE\u25AF\u25B0\u25B1\u25BC\u25BB\u25BE\u25BD\u25A2\u25A3\u25A4\u25A5\u2B12\u2B13\u2B14\u2B15\u2B16\u2B17\u2B18\u2B19\u2B1B\u2B1C\u2B1D\u2B1E\u25BE\u29C1\u29C2\u2023\u204C\u204D\u2043\u2027\u2219\u00B7\u22C5\u29BF\u2022\u002D\u002A\u007E\u2192\u2794\u279C\u279D\u279E\u279F\u27A0\u27A1\u27A2\u27A3\u27A4\u27A5\u27A6\u27A7\u27A8\u27BE\u27E8\u27C9\uF0A7\uF0B7\uF0D8\uF0FC\uF0A8\uFFFD]\s+/;
  
  if (bulletPattern.test(text)) return true;
  
  // Catch font-specific bullets: single non-alphanumeric character followed by space
  // This will catch replacement characters and other unmapped font glyphs
  if (text.match(/^[^\w\s]\s+/) && text.length > 2) {
    return true;
  }
  
  return false;
}

export async function extractTextFromPDF(file: File) {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    
    const allNodes: any[] = [];
    
    // Extract text from each page with layout information
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      
      // Group text items by lines based on Y position
      const lines: ParsedLine[] = [];
      let currentLine: { items: TextItem[]; y: number; fontSize: number; height: number } | null = null;
      
      for (const item of textContent.items) {
        if ('str' in item && item.str.trim()) {
          const textItem = item as TextItem;
          const y = textItem.transform[5];
          const height = textItem.height || 12;
          const fontSize = height;
          
          // Check if this item belongs to the current line (within 2px vertically)
          if (currentLine && Math.abs(currentLine.y - y) < 2) {
            currentLine.items.push(textItem);
          } else {
            // Start a new line
            if (currentLine) {
              // Smart join: detect if items should be concatenated without spaces
              const lineText = currentLine.items.map((item, idx) => {
                const str = item.str;
                const nextItem = currentLine!.items[idx + 1];
                
                // If this item doesn't end with space and next doesn't start with space,
                // and they're horizontally close, join without space
                if (nextItem) {
                  const x1 = item.transform[4] + (item.width || 0);
                  const x2 = nextItem.transform[4];
                  const gap = Math.abs(x2 - x1);
                  
                  // Small gap (< 2px) and no trailing/leading spaces = concatenate
                  if (gap < 2 && !str.endsWith(' ') && !nextItem.str.startsWith(' ')) {
                    return str; // Will be concatenated by join('')
                  }
                }
                return str + ' '; // Add space
              }).join('').trim();
              
              lines.push({
                text: lineText,
                y: currentLine.y,
                fontSize: currentLine.fontSize,
                height: currentLine.height,
              });
            }
            currentLine = { items: [textItem], y, fontSize, height };
          }
        }
      }
      
      // Add the last line with smart joining
      if (currentLine) {
        const lineText = currentLine.items.map((item, idx) => {
          const str = item.str;
          const nextItem = currentLine!.items[idx + 1];
          
          if (nextItem) {
            const x1 = item.transform[4] + (item.width || 0);
            const x2 = nextItem.transform[4];
            const gap = Math.abs(x2 - x1);
            
            if (gap < 2 && !str.endsWith(' ') && !nextItem.str.startsWith(' ')) {
              return str;
            }
          }
          return str + ' ';
        }).join('').trim();
        
        lines.push({
          text: lineText,
          y: currentLine.y,
          fontSize: currentLine.fontSize,
          height: currentLine.height,
        });
      }
      
      // Sort lines by Y position (top to bottom)
      lines.sort((a, b) => b.y - a.y);
      
      // Convert lines to nodes, detecting structure
      const pageNodes = convertLinesToNodes(lines);
      allNodes.push(...pageNodes);
      
      // Add page break if not last page
      if (i < pdf.numPages) {
        allNodes.push({
          type: 'p',
          children: [{ text: '---' }],
        });
      }
    }
    
    return allNodes;
  } catch (error) {
    console.error('Error extracting text from PDF:', error);
    throw new Error('Failed to extract text from PDF');
  }
}

function convertLinesToNodes(lines: ParsedLine[]) {
  const nodes: any[] = [];
  
  // Calculate average font size and line height
  const avgFontSize = lines.reduce((sum, line) => sum + line.fontSize, 0) / lines.length;
  
  // Calculate average vertical spacing between lines
  const spacings: number[] = [];
  for (let i = 0; i < lines.length - 1; i++) {
    spacings.push(Math.abs(lines[i].y - lines[i + 1].y));
  }
  const avgSpacing = spacings.reduce((sum, s) => sum + s, 0) / spacings.length;
  const largeGapThreshold = avgSpacing * 1.5; // Gaps larger than this indicate separate paragraphs
  
  let i = 0;
  let previousWasHeading = false;
  
  while (i < lines.length) {
    const line = lines[i];
    const text = line.text.trim();
    
    if (!text) {
      i++;
      continue;
    }
    
    // Detect headings based on font size
    if (line.fontSize > avgFontSize * 1.3) {
      // Large text = heading
      const level = line.fontSize > avgFontSize * 1.8 ? 1 : 
                    line.fontSize > avgFontSize * 1.5 ? 2 : 3;
      nodes.push({
        type: `h${level}`,
        children: [{ text }],
      });
      previousWasHeading = true;
      i++;
    } else if (isBulletPoint(text)) {
      // Detect list items with various bullet characters
      const isNumbered = text.match(/^[\d]+[\.)]\s/);
      // Remove bullet character - handle both known bullets and generic single char + space
      let cleanText = text.replace(/^[\d]+[\.)]\s/, '');
      
      // If still has content after number removal, try removing generic bullet pattern
      if (cleanText === text) {
        cleanText = text.replace(/^[^\w\s]\s+/, '').replace(/^[\u2022\u2023\u25E6\u2043\u2219\u25aa\u25ab\u25CF\u25CB\u25A0\u25A1\u25C6\u25C7\u25C9\u25C8\u25B8\u25B9\u25BA\u25BB\u29BE\u29BF\u2023\u2043\u204C\u204D\u2027\u2219\u22C5\u22C6\u2605\u2606\u2726\u2727\u2731\u2732\u2733\u2734\u2735\u2736\u2737\u2738\u2739\u273A\u273B\u273C\u273D\u273E\u273F\u2740\u2741\u2742\u2743\u2744\u2745\u2746\u2747\u2748\u2749\u274A\u274B\u25BA\u25B6\u25B7\u25B8\u25B9\u25C2\u25C3\u25C4\u25C5\u25CB\u25CF\u25C9\u25CC\u25CD\u25D0\u25D1\u25D2\u25D3\u25D4\u25D5\u25D6\u25D7\u25D8\u2299\u229A\u229B\u229C\u229D\u22A0\u22A1\u25A0\u25A1\u25AA\u25AB\u25AC\u25AD\u25AE\u25AF\u25B0\u25B1\u25BC\u25BB\u25BE\u25BD\u25A2\u25A3\u25A4\u25A5\u2B12\u2B13\u2B14\u2B15\u2B16\u2B17\u2B18\u2B19\u2B1B\u2B1C\u2B1D\u2B1E\u25BE\u29C1\u29C2\u2023\u204C\u204D\u2043\u2027\u2219\u00B7\u22C5\u29BF\u2022\u002D\u002A\u007E\u2192\u2794\u279C\u279D\u279E\u279F\u27A0\u27A1\u27A2\u27A3\u27A4\u27A5\u27A6\u27A7\u27A8\u27BE\u27E8\u27C9\uF0A7\uF0B7\uF0D8\uF0FC\uF0A8\uFFFD]\s+/, '');
      }
      
      nodes.push({
        type: 'p',
        indent: 1,
        listStyleType: isNumbered ? 'decimal' : 'disc',
        children: [{ text: cleanText }],
      });
      previousWasHeading = false;
      i++;
    } else {
      // Regular paragraph - group consecutive similar lines more carefully
      const paragraphLines = [text];
      let j = i + 1;
      
      // If previous was a heading, keep it as a single line
      const maxLinesToGroup = previousWasHeading ? 1 : 5; // Reduced from 10 to 5
      
      // Group lines that are close together and similar font size
      while (j < lines.length && 
             paragraphLines.length < maxLinesToGroup &&
             Math.abs(lines[j].fontSize - line.fontSize) < 2 &&
             lines[j].text.trim() &&
             !isBulletPoint(lines[j].text) &&
             lines[j].fontSize <= avgFontSize * 1.2) {
        
        // Check vertical gap - if it's large, don't group
        const verticalGap = Math.abs(lines[j - 1].y - lines[j].y);
        if (verticalGap > largeGapThreshold) {
          break; // Large gap indicates new paragraph
        }
        
        // Check if next line looks like it might be a heading (larger font)
        if (lines[j].fontSize > avgFontSize * 1.3) {
          break;
        }
        
        paragraphLines.push(lines[j].text.trim());
        j++;
      }
      
      nodes.push({
        type: 'p',
        children: [{ text: paragraphLines.join(' ') }],
      });
      previousWasHeading = false;
      i = j;
    }
  }
  
  return nodes;
}

export function convertTextToPlateValue(nodes: any[]) {
  return nodes;
}
