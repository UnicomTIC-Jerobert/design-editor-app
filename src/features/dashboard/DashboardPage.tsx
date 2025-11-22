import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

// This interface defines the shape of the data we expect from our API
interface Template {
    id: string;
    name: string;
    thumbnailUrl: string;
}

const DashboardPage = () => {
    const [templates, setTemplates] = useState<Template[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // This effect runs once when the component mounts
        const fetchTemplates = async () => {
            try {
                const response = await fetch('http://localhost:3001/templates');
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data: Template[] = await response.json();
                setTemplates(data);
            } catch (e) {
                setError('Failed to fetch designs. Is the JSON server running?');
                console.error(e);
            } finally {
                setLoading(false);
            }
        };

        fetchTemplates();
    }, []); // The empty dependency array means this effect runs only once

    if (loading) {
        return <div className="p-8 text-center">Loading designs...</div>;
    }

    if (error) {
        return <div className="p-8 text-center text-red-500">{error}</div>;
    }

    return (
        <div className="p-8 bg-gray-100 min-h-screen">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">My Designs</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {templates.map(template => (
                    <div key={template.id} className="bg-white rounded-lg shadow-md overflow-hidden group transition-shadow hover:shadow-xl">
                        <div className="w-full h-40 bg-gray-200">
                            <img src={template.thumbnailUrl} alt={template.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="p-4 flex justify-between items-center">
                            <h3 className="font-semibold truncate text-gray-700">{template.name}</h3>
                            <div className="flex space-x-2">
                                <Link to={`/sendouts/${template.id}`} className="text-sm bg-gray-200 px-3 py-1 rounded hover:bg-gray-300 text-gray-800">
                                    Use
                                </Link>
                                <Link to={`/editor/${template.id}`} className="text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">
                                    Edit
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}

                <Link
                    to="/editor/new"
                    className="bg-white rounded-lg shadow-md group transition-shadow hover:shadow-xl flex items-center justify-center border-2 border-dashed border-gray-300 hover:border-blue-500"
                >
                    <div className="text-center text-gray-500 group-hover:text-blue-600">
                        <span className="text-4xl">+</span>
                        <p className="font-semibold mt-2">Create New Design</p>
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default DashboardPage;