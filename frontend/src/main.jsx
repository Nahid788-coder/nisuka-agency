import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext.jsx';
import App from './App.jsx';
import './styles/index.css';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <HashRouter>
            <AuthProvider>
                <App />
                <Toaster
                    position="top-right"
                    toastOptions={{
                        style: {
                            background: '#0a0a0a',
                            color: '#fafaf7',
                            border: '1px solid #ff5722',
                            fontFamily: 'JetBrains Mono, monospace',
                            fontSize: '13px',
                            borderRadius: '0',
                        },
                    }}
                />
            </AuthProvider>
        </HashRouter>
    </StrictMode>
);
