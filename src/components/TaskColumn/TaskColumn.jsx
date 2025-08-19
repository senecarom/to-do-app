// src/components/TaskColumn/TaskColumn.jsx
import React from 'react';
import { useTaskColumnDrop } from '../../hooks/useDragAndDrop';
import TaskCard from '../TaskCard/TaskCard';
import styles from './TaskColumn.module.css';
import { useLanguage } from '../../context/LanguageContext';
import translations from '../../utils/translations';

const TaskColumn = ({ title, tasks, columnId, onEditTask }) => {
  const { language } = useLanguage();
  const t = translations[language];

  const filteredTasks = tasks.filter(task =>
    (columnId === 'tasks' && !task.completed) ||
    (columnId === 'completed' && task.completed)
  );

  const { dropRef, isOver } = useTaskColumnDrop(columnId);

  return (
    <div
      ref={dropRef}
      className={`${styles.column} ${isOver ? styles.over : ''}`}
    >
      <h2 className={styles.columnTitle}>{title}</h2>
      <div className={styles.tasksList}>
        {filteredTasks.map((task, index) => (
          <TaskCard
            key={task.id}
            task={task}
            columnId={columnId}
            index={index}
            onEditClick={onEditTask}
          />
        ))}
        {filteredTasks.length === 0 && (
          <p className={styles.noTasksMessage}>
            {columnId === 'tasks' ? t.noTasksHere : t.noCompletedTasks}
          </p>
        )}
      </div>
    </div>
  );
};

export default TaskColumn;
