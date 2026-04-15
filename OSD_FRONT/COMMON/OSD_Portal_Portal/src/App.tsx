import { disableDevTools } from 'library-generic';
import 'primeflex/primeflex.css';
import 'primeicons/primeicons.css';
import 'primereact/resources/primereact.min.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import posthog from 'posthog-js';
import { PostHogProvider } from '@posthog/react';
import { AppProvider } from './app/presentation/app.provider';
import { RoutesConfig } from './app/presentation/routes/routes.config';
import './styles/custom-theme.scss';
import './styles/styles.scss';

posthog.init(process.env.POSTHOG_KEY, {
    api_host: process.env.POSTHOG_HOST,
    defaults: '2025-05-24',
});

disableDevTools();

const Root = () => (
    <PostHogProvider client={posthog}>
        <AppProvider>
            <RoutesConfig />
        </AppProvider>
    </PostHogProvider>
);
const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Failed to find the root element');

const root = ReactDOM.createRoot(rootElement);

root.render(<Root />);
