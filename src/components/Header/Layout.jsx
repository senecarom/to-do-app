// src/components/Header/Layout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header'; // Aynı dizindeki Header'ı import ediyoruz
import { useTheme } from '../../context/ThemeContext'; // Tema bağlamını kullanmak için
import styles from './Layout.module.css'; // Layout'a özel CSS dosyası

const Layout = () => {
  const { theme } = useTheme();

  return (
    // data-theme attribute'unu doğrudan layout bileşenine uyguluyoruz
    <div className={styles.appLayout} data-theme={theme}>
      <Header /> {/* Header bileşenini buraya yerleştiriyoruz */}
      <main className={styles.mainContent}>
        <Outlet /> {/* Burası alt rotaların içeriğinin render edileceği yer */}
      </main>
      {/* İsterseniz buraya bir Footer bileşeni de ekleyebilirsiniz */}
    </div>
  );
};

export default Layout;