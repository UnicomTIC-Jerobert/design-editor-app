import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import EditorLayout from './features/editor/layout/EditorLayout';
import DashboardPage from './features/dashboard/DashboardPage';
import SendoutPage from './features/sendouts/SendoutPage';

// We'll create the SendoutPage component in a later step.
// For now, we can use a placeholder.



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/editor/:templateId" element={<EditorLayout />} />
        <Route path="/sendouts/:templateId" element={<SendoutPage />} />
      </Routes>
    </Router>
  );
}

export default App;