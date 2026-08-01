import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Router from './routes/routes';
import { BrowserRouter } from 'react-router-dom';
import DefaultLayout from './layout/DefaultLayout';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Router />
    </BrowserRouter>
  </StrictMode>
);

























// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <BrowserRouter>
//       <Router />
//     </BrowserRouter>
//   </StrictMode>
// );
