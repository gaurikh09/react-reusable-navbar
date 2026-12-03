import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Demo from './Navbar.jsx';
import './styles.css';

function App() {
  return (
    <main className="shell">
      <header className="page-header">
        <h1>Reusable React navbar</h1>
        <p>Switch between two brands and their navigation links using the same responsive component.</p>
      </header>
      <Demo />
    </main>
  );
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);
