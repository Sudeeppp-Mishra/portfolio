import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Terminal from './pages/Terminal.jsx';
import Desktop from './pages/Desktop.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Desktop />} />
        <Route path="/visual" element={<Navigate to="/" replace />} />
        <Route path="/gui" element={<Navigate to="/" replace />} />
        <Route path="/desktop" element={<Navigate to="/" replace />} />
        <Route path="/terminal" element={<Terminal />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
