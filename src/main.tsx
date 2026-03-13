import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { siteConfig } from './config';

document.title = siteConfig.seo.title;
document.documentElement.style.setProperty('--color-brand-orange', siteConfig.colors.brandOrange);
document.documentElement.style.setProperty('--color-brand-dark', siteConfig.colors.brandDark);
document.documentElement.style.setProperty('--color-brand-gray', siteConfig.colors.brandGray);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
