import { createSlice, nanoid } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';

// Define the common properties for all elements
interface BaseElement {
    id: string;
    x: number;
    y: number;
    width?: number;
    height?: number;
    rotation: number;
}

// Define specific properties for a Text element
export interface TextElement extends BaseElement {
    type: 'text';
    text: string;
    fontSize: number;
    fontFamily: string;
    fill: string;
    width?: number;
    height?: number;
}


export type CanvasElement = TextElement;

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
        // This reducer adds a new element to the canvas
        addElement: (state, action: PayloadAction<Omit<CanvasElement, 'id'>>) => {
            const newElement = {
                id: nanoid(), // Generate a unique ID
                ...action.payload,
            };
            state.elements.push(newElement as CanvasElement);
            // Automatically select the new element
            state.selectedElementId = newElement.id;
        },
        // Action to set the selected element
        selectElement: (state, action: PayloadAction<string | null>) => {
            state.selectedElementId = action.payload;
        },
        // Action to update an element's properties
        updateElement: (
            state,
            action: PayloadAction<{ id: string; changes: Partial<CanvasElement> }>
        ) => {
            const { id, changes } = action.payload;
            const element = state.elements.find((el) => el.id === id);
            if (element) {
                // Apply the changes to the element
                Object.assign(element, changes);
            }
        },
    },
});

export const { addElement, selectElement, updateElement } = editorSlice.actions;

// Selector to get all elements from the state
export const selectElements = (state: RootState) => state.editor.elements;

// New selector for the selected element ID
export const selectSelectedElementId = (state: RootState) => state.editor.selectedElementId;

export default editorSlice.reducer;