
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { QueryClientProvider, QueryClient } from '@tanstack/react-query';
import { TooltipProvider } from '@radix-ui/react-tooltip';
import './index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

// Check for server connection on initial load
const checkServerHealth = async () => {
  try {
    console.log('Checking server health...');
    const response = await fetch('http://localhost:8000/api/health');
    if (response.ok) {
      console.log('Server connection successful');
      sessionStorage.setItem('serverChecked', 'true');
    } else {
      console.warn('Server health check returned non-OK response:', await response.text());
    }
  } catch (error) {
    console.error('Server connection failed:', error);
  }
};

// Run server health check
// checkServerHealth();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <App />
          </TooltipProvider>
        </QueryClientProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
