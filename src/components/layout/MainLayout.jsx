// src/components/Header/Layout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../Header/Header'; // Aynı dizindeki Header'ı import ediyoruz
import { useTheme } from '../../context/ThemeContext'; // Tema bağlamını kullanmak için
import styles from './MainLayout.module.css'; // Layout'a özel CSS dosyası

const MainLayout = () => {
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

export default MainLayout;