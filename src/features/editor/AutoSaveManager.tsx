import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../app/store';
import { useDebounce } from '../../hooks/useDebounce';

// This enum would be shared across the app
enum SaveStatus {
  IDLE = 'Saved',
  SAVING = 'Saving...',
  ERROR = 'Error Saving',
}

const AutoSaveManager = ({ documentId }: { documentId: string }) => {
  const [status, setStatus] = useState<SaveStatus>(SaveStatus.IDLE);
  
  // 1. Get the entire editor state that needs to be saved
  const editorState = useSelector((state: RootState) => state.editor);
  
  // 2. Debounce the state. This value will only update after 2000ms of inactivity.
  const debouncedEditorState = useDebounce(editorState, 2000);

  useEffect(() => {
    // This effect runs ONLY when the debounced state changes.
    // We'll also need a way to prevent the initial save on component mount.
    // A simple check can work for now.
    if (debouncedEditorState.elements.length > 0) {
      
      const saveData = async () => {
        setStatus(SaveStatus.SAVING);
        console.log('SAVING DOCUMENT:', documentId, debouncedEditorState);
        
        // This is where you would make your API call
        try {
          // const response = await fetch(`/api/templates/${documentId}`, {
          //   method: 'PUT',
          //   headers: { 'Content-Type': 'application/json' },
          //   body: JSON.stringify(debouncedEditorState),
          // });
          
          // if (!response.ok) throw new Error('Failed to save');
          
          // Mock success
          await new Promise(resolve => setTimeout(resolve, 1000));

          setStatus(SaveStatus.IDLE);
          console.log('SAVE SUCCESSFUL');
          
        } catch (error) {
          setStatus(SaveStatus.ERROR);
          console.error('SAVE FAILED:', error);
        }
      };

      saveData();
    }
  }, [debouncedEditorState, documentId]);

  // This component can also render the save status in the UI
  return <div className="text-sm text-gray-500 mr-4">Status: {status}</div>;
};

export default AutoSaveManager;