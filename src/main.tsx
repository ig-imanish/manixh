import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BetterUmamiProvider } from 'betterumami-react';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BetterUmamiProvider
      websiteId="cf5542f0-3d51-4779-ac16-370243a31dcf"
      hostUrl="https://app.betterumami.com"
    >
      <App />
    </BetterUmamiProvider>
  </StrictMode>,
);
