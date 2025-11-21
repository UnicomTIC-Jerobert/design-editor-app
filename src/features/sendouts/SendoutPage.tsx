import { useEffect, useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { type CanvasElement } from '../editor/editorSlice';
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
            <div className="w-1/2 p-6 flex flex-col">
                <div className="flex-shrink-0">
                    <Link to="/" className="text-sm font-medium text-blue-600 hover:underline mb-4 block">
                        &larr; Back to Dashboard
                    </Link>
                    <h1 className="text-2xl font-bold mb-1">Sendout for: <span className="text-blue-700">{template.name}</span></h1>
                    <p className="text-gray-600 mb-6">Enter data in the table below. Click a row to preview it.</p>
                </div>

                <div className="flex-1 overflow-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-200 sticky top-0">
                            <tr>
                                <th className="p-2 w-10 text-center font-semibold">#</th>
                                {placeholders.map(p => (
                                    <th key={p.key} className="p-2 font-semibold capitalize">{p.key.replace(/_/g, ' ')}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row, rowIndex) => (
                                <tr
                                    key={rowIndex}
                                    onClick={() => setActiveRowIndex(rowIndex)}
                                    className={`border-b border-gray-200 cursor-pointer ${activeRowIndex === rowIndex ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
                                >
                                    <td className="p-2 text-center text-gray-500">{rowIndex + 1}</td>
                                    {placeholders.map(p => (
                                        <td key={p.key} className="p-1">
                                            <input
                                                type="text"
                                                value={row[p.key] || ''}
                                                onChange={(e) => handleInputChange(rowIndex, p.key, e.target.value)}
                                                className="w-full p-1 border border-transparent rounded bg-transparent focus:bg-white focus:border-blue-500 focus:outline-none"
                                            />
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="flex-shrink-0 mt-4">
                    <button onClick={addRow} className="bg-gray-200 px-4 py-2 text-sm font-semibold rounded-md hover:bg-gray-300">
                        + Add Row
                    </button>
                </div>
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