import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { PortfolioApp } from './App';

export function render(initialPath = '/'): string {
  return renderToString(
    <StrictMode>
      <PortfolioApp initialPath={initialPath} />
    </StrictMode>
  );
}
