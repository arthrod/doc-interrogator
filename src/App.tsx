import { PlateEditor } from '@/components/editor/plate-editor';
import { TooltipProvider } from '@/components/ui/tooltip';

export function App() {
  return (
    <TooltipProvider>
      <div className="min-h-screen p-8">
        <PlateEditor />
      </div>
    </TooltipProvider>
  )
}

export default App
