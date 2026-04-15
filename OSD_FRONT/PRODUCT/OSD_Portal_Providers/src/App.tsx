import { disableDevTools } from 'library-generic';
import React from 'react';
import ReactDOM from 'react-dom/client';

disableDevTools();

const App = () => <div></div>;
const rootElement = document.getElementById('app');
if (!rootElement) throw new Error('Failed to find the root element');

const root = ReactDOM.createRoot(rootElement);

root.render(<App />);
