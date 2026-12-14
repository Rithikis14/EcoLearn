import React from 'react';
import ReactDOM from 'react-dom/client';
import { GoogleOAuthProvider } from '@react-oauth/google';
import App from './App';
import { env } from './config/env';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId={env.googleClientId || 'unconfigured'}>
      <App />
    </GoogleOAuthProvider>
  </React.StrictMode>
);
