import React from 'react';
import { FaPlus } from 'react-icons/fa';
import styles from './FloatingButton.module.css';
import { useLanguage } from '../../context/LanguageContext';
import translations from '../../utils/translations';

const FloatingButton = ({ onClick }) => {
  const { language } = useLanguage();
  const t = translations[language];
  
  return (
    <button 
      className={styles.floatingButton}
      onClick={onClick}
      aria-label={t.addTask}
    >
      <FaPlus />
    </button>
  );
};

export default FloatingButton;