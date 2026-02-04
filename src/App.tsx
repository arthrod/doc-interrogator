import { PlateEditor } from '@/components/editor/plate-editor';
import { TooltipProvider } from '@/components/ui/tooltip';

export function App() {
  return (
    <TooltipProvider>
      <div className="h-screen">
        <PlateEditor />
      </div>
    </TooltipProvider>
  )
}

export default App
