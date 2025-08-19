import React from 'react';
// ToastContainer ve stil importları artık main.jsx'e taşındı
// import { ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
import AppRouter from './router/AppRouter';

const App = () => {
  return (
    <div className="App">
      {/* Uygulamanın tüm rotalarını ve ana yapısını yöneten bileşen */}
      <AppRouter />
      {/* ToastContainer artık burada render edilmiyor, main.jsx'te render ediliyor */}
    </div>
  );
};

export default App;