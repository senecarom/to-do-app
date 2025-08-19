// src/context/TaskContext.jsx
import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useLocalStorage } from '../hooks/useLocalStorage';

// TaskContext'i named export olarak dışa aktarıyoruz
export const TaskContext = createContext();

// Görev state'ini yöneten reducer fonksiyonu
const taskReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TASK':
      // Yeni bir görev ekler
      return [...state, {
        id: uuidv4(),
        title: action.payload.title,
        description: action.payload.description,
        date: action.payload.date || new Date().toISOString().split('T')[0],
        completed: false,
        color: '#ffffff'
      }];

    case 'EDIT_TASK':
      // Mevcut bir görevi günceller (örneğin completed durumu veya başlık/açıklama)
      return state.map(task =>
        task.id === action.payload.id ? { ...task, ...action.payload } : task
      );

    case 'TOGGLE_COMPLETE':
      // Bir görevin tamamlanma durumunu açıp kapatır
      return state.map(task =>
        task.id === action.payload ? { ...task, completed: !task.completed } : task
      );

    case 'CHANGE_COLOR':
      // Bir görevin rengini değiştirir
      return state.map(task =>
        task.id === action.payload.id ? { ...task, color: action.payload.color } : task
      );

    case 'CHANGE_DATE':
      // Bir görevin tarihini değiştirir
      return state.map(task =>
        task.id === action.payload.id ? { ...task, date: action.payload.date } : task
      );

    case 'DELETE_TASK':
      // Bir görevi siler
      return state.filter(task => task.id !== action.payload);

    case 'REORDER_TASKS':
      // Bu aksiyon, görevi global 'state' dizisi içinde yeniden sıralar.
      // 'id' (taşınacak görevin ID'si) ve 'newIndex' (yeni global indeksi) bekler.
      const { id: reorderTaskId, newIndex: newGlobalIndex } = action.payload;
      const reorderedTasks = Array.from(state); // State'in kopyasını al

      const oldGlobalIndex = reorderedTasks.findIndex(task => task.id === reorderTaskId);

      if (oldGlobalIndex === -1) {
        console.warn("Yeniden sıralanacak görev bulunamadı (ID:", reorderTaskId, ")");
        return state;
      }

      // Görevi eski konumundan çıkar
      const [removed] = reorderedTasks.splice(oldGlobalIndex, 1);
      // Görevi yeni global konumuna ekle
      reorderedTasks.splice(newGlobalIndex, 0, removed);
      return reorderedTasks;

    default:
      return state;
  }
};

export const TaskProvider = ({ children }) => {
  // useLocalStorage hook'unu kullanarak state'i başlat ve değişiklikleri localStorage'a kaydet
  const [tasks, dispatch] = useReducer(taskReducer, [], (initial) => {
    const storedTasks = localStorage.getItem('tasks');
    try {
        return storedTasks ? JSON.parse(storedTasks) : initial;
    } catch (e) {
        console.error("Görevler localStorage'dan ayrıştırılamadı", e);
        return initial; // Hata durumunda başlangıç değerini döndür
    }
  });

  // tasks state'i her değiştiğinde localStorage'a kaydet
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  return (
    <TaskContext.Provider value={{ tasks, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);
