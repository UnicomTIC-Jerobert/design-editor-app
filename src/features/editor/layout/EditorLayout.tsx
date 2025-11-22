import LeftToolbar from './LeftToolbar';
import TopHeader from './TopHeader';
import PropertiesPanel from './PropertiesPanel';
import CanvasArea from '../canvas/CanvasArea';
import ContextualToolbar from './ContextualToolbar';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { clearEditorState, setEditorState, type EditorState } from '../editorSlice';

const EditorLayout = () => {
  // Get the templateId from the URL (e.g., "annual-report-template")
  const { templateId } = useParams<{ templateId: string }>();
  const dispatch = useDispatch();

  useEffect(() => {
    // This effect runs when the component mounts or when templateId changes
    if (templateId) {
      if (templateId === 'new') {
        // If it's a new template, clear the state for a blank canvas
        dispatch(clearEditorState());
      } else {

        console.log(`Fetching data for template: ${templateId}`);

        // Fetch the specific template data from our json-server
        fetch(`http://localhost:3001/templates/${templateId}`)
          .then(res => res.json())
          .then(data => {
            // The template object has an `editorState` property inside it
            if (data.editorState) {
              // Dispatch the action to load this state into Redux
              dispatch(setEditorState(data.editorState as EditorState));
            }
          })
          .catch(error => console.error("Failed to load template:", error));
      }
    }
  }, [templateId, dispatch]);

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