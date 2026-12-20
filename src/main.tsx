import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import 'katex/dist/katex.min.css';
import './styles.css';
import { App } from './App';
import { ToastProvider } from './components/ui';
import { startReportSync } from './lib/reportSync';
import { registerSW } from 'virtual:pwa-register';

// When a smaller screen size is chosen, index.html runs the app inside a scaled frame: the outer page stays empty.
if (!(window as { __abhyasShell?: boolean }).__abhyasShell) {
  // Ask the browser to keep our saved progress even when storage is low.
  navigator.storage?.persist?.().catch(() => {});

  // When a new version is published, switch to it straight away (the page reloads once).
  registerSW({ immediate: true });

  startReportSync();

  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <HashRouter>
        <ToastProvider>
          <App />
        </ToastProvider>
      </HashRouter>
    </React.StrictMode>,
  );
}
