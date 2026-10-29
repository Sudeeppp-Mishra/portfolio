import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Terminal from './pages/Terminal.jsx';
import Desktop from './pages/Desktop.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Desktop />} />
        <Route path="/terminal" element={<Terminal />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
