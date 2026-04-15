import React from 'react';
import ReactDOM from 'react-dom/client';
import { disableDevTools } from 'services/disable-dev-tools.helper'
import { redirectRoot } from 'services/navigation.helper';

redirectRoot()
disableDevTools()

const App = () => (
    <div></div>
)
const rootElement = document.getElementById('app')
if (!rootElement) throw new Error('Failed to find the root element')

const root = ReactDOM.createRoot(rootElement)

root.render(<App />)