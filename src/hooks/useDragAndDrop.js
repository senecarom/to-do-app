// src/hooks/useDragAndDrop.js
import { useDrag, useDrop } from 'react-dnd';
import { useTasks } from '../context/TaskContext';

// Sürüklenen öğe türü
const ItemTypes = {
  TASK: 'task',
};

// Belirli bir sütun için görevleri filtrelemeye yardımcı fonksiyon
const getTasksInColumn = (allTasks, columnId) => {
  return allTasks.filter(task =>
    (columnId === 'tasks' && !task.completed) ||
    (columnId === 'completed' && task.completed)
  );
};

// TaskCard bileşenini sürüklemeyi ve üzerine bırakmayı yöneten hook
export const useTaskCardDnd = (task, columnId, indexInColumn) => {
  const { tasks, dispatch } = useTasks();

  const [{ isDragging }, dragRef] = useDrag(() => ({
    type: ItemTypes.TASK,
    // Sürüklenen öğenin bilgileri
    item: { id: task.id, originalColumnId: columnId, originalIndexInColumn: indexInColumn },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }), [task.id, columnId, indexInColumn, tasks]); // Bağımlılıklar güncellendi

  const [, dropRef] = useDrop(() => ({
    accept: ItemTypes.TASK,
    hover: (draggedItem, monitor) => {
      // Fare imleci bir kartın üzerindeyken tetiklenir (aynı sütun içindeki sıralama için)
      // Sürüklenen öğe yoksa, kendi üzerindeyse veya farklı bir sütundan geliyorsa işlem yapma
      if (!draggedItem || draggedItem.id === task.id || draggedItem.originalColumnId !== columnId) {
        return;
      }

      const draggedIndexInColumn = draggedItem.originalIndexInColumn;
      const hoverIndexInColumn = indexInColumn;

      // Eğer indeksler aynıysa, sıralama değişmediği için işlem yapma
      if (draggedIndexInColumn === hoverIndexInColumn) {
        return;
      }

      // Bu sütunda şu anda görüntülenen görevleri al (filtrelenmiş görünüm)
      const currentTasksInColumn = getTasksInColumn(tasks, columnId);

      // Sürüklenen görevin ve üzerinde gezilen görevin global indekslerini bul
      const draggedGlobalIndex = tasks.findIndex(t => t.id === currentTasksInColumn[draggedIndexInColumn]?.id);
      const hoverGlobalIndex = tasks.findIndex(t => t.id === currentTasksInColumn[hoverIndexInColumn]?.id);

      if (draggedGlobalIndex === -1 || hoverGlobalIndex === -1) {
        console.warn("Hover sırasında yeniden sıralama için global indeks bulunamadı.");
        return;
      }

      // REORDER_TASKS aksiyonunu global indekslerle gönder
      dispatch({
        type: 'REORDER_TASKS',
        payload: {
          id: draggedItem.id, // Sürüklenen görevin ID'si
          newIndex: hoverGlobalIndex, // Yeni global indeksi
        },
      });

      // Önemli: draggedItem'ın orijinalIndexInColumn'ını monitor'de güncelle.
      // Bu, React DND'nin öğenin konumunu doğru bir şekilde izlemesini sağlamak için
      // ve titremeyi önlemek için çok önemlidir.
      draggedItem.originalIndexInColumn = hoverIndexInColumn;
    },
  }), [tasks, columnId, indexInColumn, dispatch, task.id]); // Bağımlılıklar güncellendi

  // Hem sürükleme hem de bırakma referanslarını birleştir
  const combineRef = (el) => {
    dragRef(el);
    dropRef(el);
  };

  return { dragRef: combineRef, isDragging };
};

// TaskColumn bileşenini bırakma hedefi olarak yöneten hook
export const useTaskColumnDrop = (columnId) => {
  const { tasks, dispatch } = useTasks();

  const [{ isOver }, dropRef] = useDrop(() => ({
    accept: ItemTypes.TASK,
    drop: (draggedItem, monitor) => {
      const { id: draggedId, originalColumnId: sourceColumnId } = draggedItem;

      // Eğer aynı sütuna bırakılıyorsa, TaskCard'ın hover fonksiyonu zaten sıralamayı halletmiştir.
      // Bu durumda burada ek bir işlem yapmaya gerek yok.
      if (sourceColumnId === columnId) {
        return;
      }

      // Sütunlar arası bırakma işlemi:
      // 1. Görevin "completed" durumunu güncelle
      dispatch({
        type: 'EDIT_TASK',
        payload: {
          id: draggedId,
          completed: columnId === 'completed', // Hedef sütuna göre completed durumunu ayarla
        },
      });

      // 2. Görevi global listenin sonuna yeniden sırala.
      // Bu, görevin yeni görsel sütununda doğru bir şekilde görünmesini sağlayacaktır.
      const taskGlobalIndex = tasks.findIndex(t => t.id === draggedId);
      if (taskGlobalIndex !== -1) {
          dispatch({
              type: 'REORDER_TASKS',
              payload: {
                  id: draggedId,
                  newIndex: tasks.length -1 // Global state listesinin en sonuna yerleştir
              }
          });
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }), [tasks, columnId, dispatch]); // Bağımlılıklar güncellendi

  return { dropRef, isOver };
};
