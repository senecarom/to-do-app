import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // React Router için BrowserRouter
import { DndProvider } from 'react-dnd'; // Sürükle-bırak işlevselliği için DndProvider
import { HTML5Backend } from 'react-dnd-html5-backend'; // DndProvider için backend
import App from './App.jsx';
import './styles/global.css'; // Global CSS stilleri
import { ToastContainer } from 'react-toastify'; // Bildirimler için ToastContainer
import 'react-toastify/dist/ReactToastify.css'; // Toastify stil dosyası

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Uygulama genelinde rotalama sağlamak için */}
    <BrowserRouter>
      {/* Sürükle-bırak işlevselliğini etkinleştirmek için */}
      <DndProvider backend={HTML5Backend}>
        {/* Ana uygulama bileşeni */}
        <App />
      </DndProvider>
    </BrowserRouter>
    {/* Uygulama genelinde bildirimleri göstermek için */}
    <ToastContainer position="bottom-right" />
  </StrictMode>
);
