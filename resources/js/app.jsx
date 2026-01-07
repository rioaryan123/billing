import './bootstrap';
import '../css/app.css';

import { createRoot } from 'react-dom/client';
import Main from './Main'; // <-- Kita panggil Main.jsx

const container = document.getElementById('app');

if (container) {
    const root = createRoot(container);
    root.render(<Main />); // <-- Render komponen Main
}