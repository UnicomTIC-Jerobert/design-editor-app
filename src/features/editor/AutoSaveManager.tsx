import { useEffect, useState, useRef } from 'react';
import { useSelector } from 'react-redux';
import { type RootState } from '../../app/store';
import { useDebounce } from '../../hooks/useDebounce';
import { useNavigate } from 'react-router-dom';

enum SaveStatus {
  SAVED = 'All changes saved',
  SAVING = 'Saving...',
  UNSAVED = 'Unsaved changes',
  ERROR = 'Error saving',
}

const AutoSaveManager = ({ documentId }: { documentId: string }) => {
  const [status, setStatus] = useState<SaveStatus>(SaveStatus.SAVED);

  // We need to track the actual ID, which might change from 'new'
  const [currentId, setCurrentId] = useState(documentId);
  const navigate = useNavigate(); // Get the navigate function

  const editorState = useSelector((state: RootState) => state.editor);
  const debouncedEditorState = useDebounce(editorState, 2000); // 2-second delay
  const isInitialMount = useRef(true);

  // Effect to detect unsaved changes
  useEffect(() => {
    if (!isInitialMount.current) {
      setStatus(SaveStatus.UNSAVED);
    }
  }, [editorState]);

  // Effect to trigger the save
  useEffect(() => {
    if (isInitialMount.current || editorState.elements.length === 0) {
      isInitialMount.current = false;
      return;
    }

    const saveData = async () => {
      setStatus(SaveStatus.SAVING);

      if (currentId === 'new') {
        // --- CREATE A NEW TEMPLATE (POST) ---
        try {
          // We need to create the full template object
          const newTemplate = {
            name: "Untitled Design", // Default name
            thumbnailUrl: "/thumbnails/placeholder.png", // Default thumbnail
            editorState: debouncedEditorState,
          };
          const response = await fetch(`http://localhost:3001/templates`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newTemplate),
          });
          if (!response.ok) throw new Error('Failed to create');

          const createdTemplate = await response.json();
          const newId = createdTemplate.id;

          // Update our state and URL
          setCurrentId(newId);
          navigate(`/editor/${newId}`, { replace: true }); // Redirect to the new URL
          setStatus(SaveStatus.SAVED);

        } catch (error) {
          setStatus(SaveStatus.ERROR);
          console.error('Create failed:', error);
        }
      } else {
        // --- UPDATE AN EXISTING TEMPLATE (PATCH) ---
        try {
          const response = await fetch(`http://localhost:3001/templates/${currentId}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ editorState: debouncedEditorState }),
          });
          if (!response.ok) throw new Error('Failed to save');
          setStatus(SaveStatus.SAVED);
        } catch (error) {
          setStatus(SaveStatus.ERROR);
          console.error('Save failed:', error);
        }
      }
    };

    saveData();
  }, [debouncedEditorState, currentId, editorState.elements.length, navigate]);

  return <div className="text-sm text-gray-500 mr-4">{status}</div>;
};

export default AutoSaveManager;