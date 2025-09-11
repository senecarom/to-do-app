import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import styles from './Header.module.css';
import { FaSun, FaMoon, FaGlobe } from 'react-icons/fa';
import translations from '../../utils/translations';

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage } = useLanguage();
  const t = translations[language];

  const navItems = [
    { path: '/today', label: t.today },
    { path: '/tomorrow', label: t.tomorrow },
    { path: '/this-week', label: t.thisWeek },
    { path: '/this-month', label: t.thisMonth }
  ];

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <nav className={styles.nav}>
          {navItems.map((item) => (
            <NavLink 
              key={item.path}
              to={item.path}
              className={({ isActive }) => 
                isActive ? `${styles.link} ${styles.active}` : styles.link
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        
        <div className={styles.controls}>
          <button 
            onClick={toggleTheme}
            className={styles.controlButton}
            aria-label={theme === 'light' ? t.darkTheme : t.lightTheme}
          >
            {theme === 'light' ? <FaMoon /> : <FaSun />}
          </button>
          
          <button 
            onClick={toggleLanguage}
            className={styles.controlButton}
            aria-label={language === 'tr' ? t.english : t.turkish}
          >
            <FaGlobe />
            <span>{language === 'tr' ?  'EN' : 'TR'  }</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;