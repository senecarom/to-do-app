// src/components/TaskCard/TaskCard.jsx
import React, { useState, useRef, useEffect } from 'react';
import { useTaskCardDnd } from '../../hooks/useDragAndDrop';
import { useTasks } from '../../context/TaskContext';
import { useLanguage } from '../../context/LanguageContext';
import { FaPalette, FaCalendarAlt, FaEdit, FaCheck, FaTrash, FaUndo } from 'react-icons/fa';
import styles from './TaskCard.module.css';
import translations from '../../utils/translations';
import { colorPalette } from '../../utils/colorUtils';
import { formatDate, getLastDayOfCurrentMonth } from '../../utils/dateUtils'; // getThisMonthRange import edildi
import { toast } from 'react-toastify'; // toast import edildi

const TaskCard = ({ task, columnId, index, onEditClick }) => {
  const { dispatch } = useTasks();
  const { language } = useLanguage();
  const t = translations[language];

  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const colorPickerRef = useRef(null);
  const datePickerRef = useRef(null);
  const colorButtonRef = useRef(null);
  const dateButtonRef = useRef(null);

  const { dragRef, isDragging } = useTaskCardDnd(task, columnId, index);


  useEffect(() => {
    const handleClickOutside = (event) => {
      if (colorPickerRef.current && !colorPickerRef.current.contains(event.target) &&
        colorButtonRef.current && !colorButtonRef.current.contains(event.target)) {
        setShowColorPicker(false);
      }
    };

    if (showColorPicker) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showColorPicker]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (datePickerRef.current && !datePickerRef.current.contains(event.target) &&
        dateButtonRef.current && !dateButtonRef.current.contains(event.target)) {
        setShowDatePicker(false);
      }
    };

    if (showDatePicker) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showDatePicker]);

  const handleToggleComplete = () => {
    dispatch({ type: 'TOGGLE_COMPLETE', payload: task.id });
    toast.success(task.completed ? t.taskUncompleted : t.taskCompleted); // Görev tamamlandı/geri alındı bildirimi
  };

  const handleDelete = () => {
    dispatch({ type: 'DELETE_TASK', payload: task.id });
    toast.info(t.taskDeleted); // Görev silindi bildirimi
  };

  const handleColorChange = (color) => {
    dispatch({
      type: 'CHANGE_COLOR',
      payload: { id: task.id, color }
    });
    setShowColorPicker(false);
    toast.success(t.colorChanged); // Renk değişimi bildirimi
  };

  const handleDateChange = (e) => {
    if (e.target.value) {
      dispatch({
        type: 'CHANGE_DATE',
        payload: { id: task.id, date: e.target.value }
      });
      toast.success(t.dateChanged); // Tarih değişimi bildirimi
    }
    setShowDatePicker(false);
  };

  return (
    <div
      ref={dragRef}
      className={`${styles.card} ${isDragging ? styles.dragging : ''}`}
      style={{ backgroundColor: task.color }}
    >
      <div className={styles.content}>
        <h3 className={styles.title}>{task.title}</h3>
        <p className={styles.description}>{task.description}</p>
        <div className={styles.date}>
          {formatDate(task.date)}
        </div>
      </div>

      <div className={styles.actions}>
        <div className={styles.leftActions}>
          <button
            ref={colorButtonRef}
            className={styles.actionButton}
            onClick={() => setShowColorPicker(!showColorPicker)}
            aria-label={t.changeColor}
          >
            <FaPalette />
          </button>

          <button
            ref={dateButtonRef}
            className={styles.actionButton}
            onClick={() => setShowDatePicker(!showDatePicker)}
            aria-label={t.changeDate}
          >
            <FaCalendarAlt />
          </button>

          <button
            className={styles.actionButton}
            onClick={() => onEditClick(task)}
            aria-label={t.edit}
          >
            <FaEdit />
          </button>
        </div>

        <div className={styles.rightActions}>
          <button
            className={styles.actionButton}
            onClick={handleToggleComplete}
            aria-label={task.completed ? t.undoComplete : t.complete}
          >
            {task.completed ? <FaUndo /> : <FaCheck />}
          </button>

          <button
            className={styles.actionButton}
            onClick={handleDelete}
            aria-label={t.delete}
          >
            <FaTrash />
          </button>
        </div>
      </div>

      {showColorPicker && (
        <div ref={colorPickerRef} className={styles.colorPicker}>
          {colorPalette.map((color, idx) => (
            <button
              key={idx}
              className={styles.colorOption}
              style={{ backgroundColor: color }}
              onClick={() => handleColorChange(color)}
              aria-label={`Color ${idx + 1}`}
            />
          ))}
        </div>
      )}

      {showDatePicker && (
        <div ref={datePickerRef} className={styles.datePicker}>
          <input
            type="date"
            min={new Date().toISOString().split('T')[0]} // Minimum tarih bugünden başlar
            max={getLastDayOfCurrentMonth()} // Maksimum tarih bu ayın son günü olarak ayarlandı
            value={task.date}
            onChange={handleDateChange}
            className={styles.dateInput}
          />
        </div>
      )}
    </div>
  );
};

export default TaskCard;
