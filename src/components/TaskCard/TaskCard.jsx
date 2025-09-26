// src/components/TaskCard/TaskCard.jsx
import React, { useState, useRef, useEffect } from 'react';
import { useTasks } from '../../context/TaskContext';
import { useLanguage } from '../../context/LanguageContext';
// YENİ: useModalContext import edildi
import { useModalContext } from '../../context/ModalContext';
import { FaPalette, FaCalendarAlt, FaEdit, FaCheck, FaTrash, FaUndo } from 'react-icons/fa';
import styles from './TaskCard.module.css';
import translations from '../../utils/translations';
import { colorPalette } from '../../utils/colorUtils';
import { formatDate, getLastDayOfCurrentMonth } from '../../utils/dateUtils';
import { toast } from 'react-toastify';

// DEĞİŞİKLİK: onEditClick prop'u kaldırıldı
const TaskCard = ({ task, columnId, index }) => {
  const { dispatch } = useTasks();
  const { language } = useLanguage();
  const t = translations[language];

  // YENİ: Modal context'inden openEditModal fonksiyonunu alıyoruz
  const { openEditModal } = useModalContext();

  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const colorPickerRef = useRef(null);
  const datePickerRef = useRef(null);
  const colorButtonRef = useRef(null);
  const dateButtonRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        colorPickerRef.current &&
        !colorPickerRef.current.contains(event.target) &&
        colorButtonRef.current &&
        !colorButtonRef.current.contains(event.target)
      ) {
        setShowColorPicker(false);
      }
      if (
        datePickerRef.current &&
        !datePickerRef.current.contains(event.target) &&
        dateButtonRef.current &&
        !dateButtonRef.current.contains(event.target)
      ) {
        setShowDatePicker(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleToggleComplete = () => {
    dispatch({
      type: 'TOGGLE_COMPLETE',
      payload: task.id,
    });
    const message = task.completed ? t.taskUncompleted : t.taskCompleted;
    toast.success(message);
  };

  const handleDelete = () => {
    dispatch({
      type: 'DELETE_TASK',
      payload: task.id,
    });
    toast.info(t.taskDeleted);
  };

  const handleColorChange = (color) => {
    dispatch({
      type: 'CHANGE_COLOR',
      payload: { id: task.id, color },
    });
    setShowColorPicker(false);
    toast.success(t.colorChanged);
  };

  const handleDateChange = (e) => {
    const newDate = e.target.value;
    dispatch({
      type: 'EDIT_TASK',
      payload: { id: task.id, date: newDate },
    });
    setShowDatePicker(false);
    toast.success(t.dateChanged);
  };

  return (
    <div className={styles.card} style={{ backgroundColor: task.color }}>
      <div className={styles.content}>
        <h3 className={styles.title}>{task.title}</h3>
        {task.description && (
          <p className={styles.description}>{task.description}</p>
        )}
        {task.date && <p className={styles.date}>{formatDate(task.date)}</p>}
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
            // DEĞİŞİKLİK: onClick artık doğrudan context'teki openEditModal'ı çağırıyor
            onClick={() => openEditModal(task)}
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
            min={new Date().toISOString().split('T')[0]}
            max={getLastDayOfCurrentMonth()}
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
