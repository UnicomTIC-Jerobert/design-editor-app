import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import EditorLayout from './features/editor/layout/EditorLayout';
import DashboardPage from './features/dashboard/DashboardPage';

// We'll create the SendoutPage component in a later step.
// For now, we can use a placeholder.
const SendoutPagePlaceholder = () => (
  <div className="p-8">
    <h1 className="text-2xl font-bold">Sendout Page</h1>
    <p>This page will be implemented soon.</p>
  </div>
);


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/editor/:templateId" element={<EditorLayout />} />
        <Route path="/sendouts/:templateId" element={<SendoutPagePlaceholder />} />
      </Routes>
    </Router>
  );
}

export default App;