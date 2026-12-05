import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/tokens.css';
import { PortfolioApp } from './App';

const rootEl = document.getElementById('root')!;

// Hydrate if pre-rendered HTML is present, otherwise mount cleanly (dev mode)
if (rootEl.hasChildNodes() && !rootEl.innerHTML.includes('<!--app-html-->')) {
  hydrateRoot(
    rootEl,
    <StrictMode>
      <PortfolioApp />
    </StrictMode>
  );
} else {
  createRoot(rootEl).render(
    <StrictMode>
      <PortfolioApp />
    </StrictMode>
  );
}
