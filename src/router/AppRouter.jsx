import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { TaskProvider } from '../context/TaskContext';
import { ThemeProvider } from '../context/ThemeContext';
import { LanguageProvider } from '../context/LanguageContext';
import Layout from '../components/Header/Layout';
import Today from '../pages/Today';
import Tomorrow from '../pages/Tomorrow';
import ThisWeek from '../pages/ThisWeek';
import ThisMonth from '../pages/ThisMonth';

const AppRouter = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <TaskProvider>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Today />} />
              <Route path="today" element={<Today />} />
              <Route path="tomorrow" element={<Tomorrow />} />
              <Route path="this-week" element={<ThisWeek />} />
              <Route path="this-month" element={<ThisMonth />} />
            </Route>
          </Routes>
        </TaskProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default AppRouter;