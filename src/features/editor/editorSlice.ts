import { createSlice, nanoid } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';

// Define the common properties for all elements
interface BaseElement {
    id: string;
    x: number;
    y: number;
    width: number;
    height: number;
    rotation: number;
}

// Define specific properties for a Text element
export interface TextElement extends BaseElement {
    type: 'text';
    text: string;
    fontSize: number;
    fontFamily: string;
    fill: string;
}

// Create a discriminated union for all possible element types
// We'll add more here later, like ImageElement, ShapeElement, etc.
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
            state.elements.push(newElement as CanvasElement); // Type assertion needed here
        },
    },
});

export const { addElement } = editorSlice.actions;

// Selector to get all elements from the state
export const selectElements = (state: RootState) => state.editor.elements;

export default editorSlice.reducer;