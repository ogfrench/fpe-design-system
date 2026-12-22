import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './app.css';

const root = createRoot(document.getElementById('root')!);
flushSync(() => root.render(<App />));
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
