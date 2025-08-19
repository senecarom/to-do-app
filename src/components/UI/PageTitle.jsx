import React from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import translations from '../../utils/translations';

const PageTitle = () => {
  const location = useLocation();
  const { language } = useLanguage();
  const t = translations[language];
  
  const getTitle = () => {
    switch (location.pathname) {
      case '/today':
        return t.today;
      case '/tomorrow':
        return t.tomorrow;
      case '/this-week':
        return t.thisWeek;
      case '/this-month':
        return t.thisMonth;
      default:
        return t.today;
    }
  };
  
  return (
    <h1 className="page-title">
      {getTitle()} {t.tasks}
    </h1>
  );
};

export default PageTitle;