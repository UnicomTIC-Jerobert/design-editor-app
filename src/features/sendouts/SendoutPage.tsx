import React, { useEffect, useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {type  CanvasElement } from '../editor/editorSlice';
import PreviewCanvas from './PreviewCanvas';

// A simplified type for our template data on this page
interface TemplateData {
    id: string;
    name: string;
    editorState: {
        elements: CanvasElement[];
    };
}

// Represents a single placeholder found in the template
interface Placeholder {
    key: string;
    type: 'text' | 'image'; // We can extend this later
}

const SendoutPage = () => {
    const { templateId } = useParams<{ templateId: string }>();
    const [template, setTemplate] = useState<TemplateData | null>(null);
    const [loading, setLoading] = useState(true);

    // State to hold the user's data, starts with one empty row
    const [rows, setRows] = useState<Record<string, string>[]>([]);
    // State to track which row is selected for the live preview
    const [activeRowIndex, setActiveRowIndex] = useState(0);

    // 1. Fetch the template data when the component mounts
    useEffect(() => {
        if (templateId) {
            fetch(`http://localhost:3001/templates/${templateId}`)
                .then(res => res.json())
                .then(data => {
                    setTemplate(data);
                    setLoading(false);
                });
        }
    }, [templateId]);

    // 2. Extract placeholders from the template once it's loaded
    const placeholders = useMemo((): Placeholder[] => {
        if (!template) return [];

        const foundPlaceholders: Placeholder[] = [];
        template.editorState.elements.forEach(el => {
            if ('isPlaceholder' in el && el.isPlaceholder) {
                foundPlaceholders.push({
                    key: ('placeholderKey' in el && el.placeholderKey) || 'unknown',
                    type: el.type,
                });
            }
        });
        return foundPlaceholders;
    }, [template]);

    // 3. Initialize the data rows once placeholders are known
    useEffect(() => {
        if (placeholders.length > 0) {
            const initialRow = Object.fromEntries(placeholders.map(p => [p.key, '']));
            setRows([initialRow]);
        }
    }, [placeholders]);

    const handleInputChange = (rowIndex: number, key: string, value: string) => {
        const newRows = [...rows];
        newRows[rowIndex][key] = value;
        setRows(newRows);
    };

    const addRow = () => {
        const newRow = Object.fromEntries(placeholders.map(p => [p.key, '']));
        setRows([...rows, newRow]);
    };

    if (loading) return <div>Loading template...</div>;
    if (!template) return <div>Template not found.</div>;

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Left Side: Data Entry */}
            <div className="w-1/2 p-6 overflow-y-auto">
                <Link to="/" className="text-sm font-medium text-blue-600 hover:underline mb-4 block">
                    &larr; Back to Dashboard
                </Link>
                <h1 className="text-2xl font-bold mb-1">Sendout for: <span className="text-blue-700">{template.name}</span></h1>
                <p className="text-gray-600 mb-6">Enter the data for each recipient below.</p>

                <div className="space-y-4">
                    {rows.map((row, rowIndex) => (
                        <div
                            key={rowIndex}
                            onClick={() => setActiveRowIndex(rowIndex)}
                            className={`p-4 rounded-lg cursor-pointer ${activeRowIndex === rowIndex ? 'bg-white shadow-lg ring-2 ring-blue-500' : 'bg-white shadow'}`}
                        >
                            <h3 className="font-semibold mb-2 text-gray-700">Recipient #{rowIndex + 1}</h3>
                            <div className="grid grid-cols-2 gap-4">
                                {placeholders.map(p => (
                                    <div key={p.key}>
                                        <label className="block text-sm font-medium text-gray-600 capitalize">{p.key.replace(/_/g, ' ')}</label>
                                        <input
                                            type="text"
                                            value={row[p.key] || ''}
                                            onChange={(e) => handleInputChange(rowIndex, p.key, e.target.value)}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm sm:text-sm"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <button onClick={addRow} className="mt-6 bg-gray-200 px-4 py-2 text-sm font-semibold rounded-md hover:bg-gray-300">
                    + Add Recipient
                </button>
            </div>

            {/* Right Side: Live Preview */}
            <div className="w-1/2 bg-gray-200 p-6 flex flex-col items-center justify-center">
                <h2 className="text-lg font-bold mb-4 text-gray-800">Live Preview</h2>
                {/* The PreviewCanvas will go here */}
                <div className="bg-white shadow-2xl">
                    <div className="w-1/2 bg-gray-200 p-6 flex flex-col items-center justify-center">
                        <h2 className="text-lg font-bold mb-4 text-gray-800">Live Preview</h2>
                        <div className="bg-white shadow-2xl">
                            <PreviewCanvas
                                elements={template.editorState.elements}
                                dataRow={rows[activeRowIndex] || {}}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SendoutPage;