# Document Interrogator POC

A simplified document viewer and annotation tool built with React, TypeScript, and Plate.js. This application allows users to upload PDF documents, view them in a read-only editor, select text to add answers/comments, and manage annotations through a sidebar panel.

> This is a possible solution to replacing the current implementation  in Onyx for the v2 layout. If we move forward, we will port this over to the platform-design repo so that it can be modulated and used across multiple products.

## Features

- **PDF Import**: Upload PDF documents via a simple toolbar button
- **Read-Only Document Display**: View documents without the ability to edit content
- **Text Selection & Annotation**: Select any text in the document to add answers or comments
- **Answers Panel**: Toggleable sidebar displaying all annotations with discussion threads
- **Independent Scrolling**: Document and answers panel scroll separately for better UX
- **Comment System**: Full-featured commenting and discussion on selected text

## Tech Stack

- **React 19.2.0** - UI framework
- **TypeScript 5.9.3** - Type safety
- **Plate.js 52.0.17** - Rich text editor framework
- **Vite 7.3.1** - Build tool and dev server
- **Tailwind CSS** - Styling

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd doc-interrogator
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Create a production build:
```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── editor/           # Editor configuration and plugins
│   │   ├── editor-kit.tsx           # Main plugin configuration
│   │   ├── plate-editor.tsx         # Main editor component
│   │   └── plugins/                 # Editor plugins
│   └── ui/              # UI components
│       ├── answers-panel.tsx        # Answers sidebar
│       ├── floating-toolbar.tsx     # Text selection toolbar
│       ├── pdf-import-button.tsx    # PDF upload button
│       └── ...                      # Other UI components
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions
└── app/                 # API routes (if applicable)
```

## Usage

1. **Import a PDF**: Click the "Import PDF" button in the top toolbar
2. **Select Text**: Highlight any text in the document to open the floating toolbar
3. **Add Answer**: Click the "Add Answer" button to create a new annotation
4. **View Answers**: Toggle the answers panel on the right to see all annotations
5. **Discuss**: Add comments to existing answers to start discussions

## Development Notes

- The editor is configured with a custom read-only plugin that prevents editing while allowing text selection
- The floating toolbar appears on text selection thanks to the BlockSelectionKit plugin
- All UI components use Tailwind CSS for styling
- TypeScript strict mode is enabled with `noUnusedLocals` set to false for flexibility
