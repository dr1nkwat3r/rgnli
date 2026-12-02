import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import Homepage25 from './Homepage25';
import { initAnalytics } from './analytics';

initAnalytics();

const container = document.getElementById('root');
const app = (
  <StrictMode>
    <BrowserRouter>
      <Homepage25 />
    </BrowserRouter>
  </StrictMode>
);

if (container.firstElementChild) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
