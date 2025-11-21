import { useEffect, useState, useRef } from 'react';
import { useSelector } from 'react-redux';
import { type RootState } from '../../app/store';
import { useDebounce } from '../../hooks/useDebounce';

enum SaveStatus {
  SAVED = 'All changes saved',
  SAVING = 'Saving...',
  UNSAVED = 'Unsaved changes',
  ERROR = 'Error saving',
}

const AutoSaveManager = ({ documentId }: { documentId: string }) => {
  const [status, setStatus] = useState<SaveStatus>(SaveStatus.SAVED);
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
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    const saveData = async () => {
      setStatus(SaveStatus.SAVING);
      try {
        const response = await fetch(`http://localhost:3001/templates/${documentId}`, {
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
    };

    saveData();
  }, [debouncedEditorState, documentId]);

  return <div className="text-sm text-gray-500 mr-4">{status}</div>;
};

export default AutoSaveManager;