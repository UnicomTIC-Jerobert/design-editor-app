import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

// We'll define the types for our canvas elements later
interface CanvasElement {
    id: string;
    // ... more properties to come
}

interface EditorState {
    elements: CanvasElement[];
    selectedElementId: string | null;
}

const initialState: EditorState = {
    elements: [],
    selectedElementId: null,
};

const editorSlice = createSlice({
    name: 'editor',
    initialState,
    reducers: {
        // We'll add our reducers here, e.g., addElement, updateElement
    },
});

// export const { addElement } = editorSlice.actions;
export default editorSlice.reducer;