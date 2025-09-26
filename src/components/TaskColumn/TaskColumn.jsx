// src/components/TaskColumn/TaskColumn.jsx
import React from 'react';
import TaskCard from '../TaskCard/TaskCard';
import styles from './TaskColumn.module.css';
import { useLanguage } from '../../context/LanguageContext';
import translations from '../../utils/translations';

// DEĞİŞİKLİK: onEditTask prop'u kaldırıldı
const TaskColumn = ({ title, tasks, columnId }) => {
  const { language } = useLanguage();
  const t = translations[language];

  const filteredTasks = tasks.filter(
    (task) =>
      (columnId === 'tasks' && !task.completed) ||
      (columnId === 'completed' && task.completed)
  );

  return (
    <div className={styles.column}>
      <h2 className={styles.columnTitle}>{title}</h2>
      <div className={styles.tasksList}>
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task, index) => (
            <TaskCard
              key={task.id}
              task={task}
              columnId={columnId}
              index={index}
              // DEĞİŞİKLİK: onEditClick prop'u kaldırıldı
            />
          ))
        ) : (
          <p className={styles.noTasksMessage}>
            {columnId === 'tasks' ? t.noTasksHere : t.noCompletedTasks}
          </p>
        )}
      </div>
    </div>
  );
};

export default TaskColumn;
