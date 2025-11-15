import LeftToolbar from './LeftToolbar';
import TopHeader from './TopHeader';
import PropertiesPanel from './PropertiesPanel';
import CanvasArea from '../canvas/CanvasArea';
import ContextualToolbar from './ContextualToolbar';

const EditorLayout = () => {
  return (
    <div className="flex flex-col h-screen w-screen bg-gray-100 font-sans">
      <TopHeader />
      <div className="flex flex-1 overflow-hidden">
        <LeftToolbar />
        <main className="flex-1 bg-gray-200 p-8 overflow-auto relative">
          <ContextualToolbar />
          <CanvasArea />
        </main>
        <PropertiesPanel />
      </div>
    </div>
  );
};

export default EditorLayout;