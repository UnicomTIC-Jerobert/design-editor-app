import LeftToolbar from './LeftToolbar';
import TopHeader from './TopHeader';
import PropertiesPanel from './PropertiesPanel';
import CanvasArea from '../canvas/CanvasArea';

const EditorLayout = () => {
  return (
    <div className="flex flex-col h-screen w-screen bg-gray-100 font-sans">
      <TopHeader />
      <div className="flex flex-1 overflow-hidden">
        <LeftToolbar />
        <main className="flex-1 bg-gray-200 p-8 overflow-auto">
          {/* Canvas will go here */}
          <CanvasArea />
        </main>
        <PropertiesPanel />
      </div>
    </div>
  );
};

export default EditorLayout;