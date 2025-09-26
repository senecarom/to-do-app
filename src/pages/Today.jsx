// src/pages/Today.jsx
import React from 'react';
import TaskColumn from '../components/TaskColumn/TaskColumn';
import PageTitle from '../components/UI/PageTitle';
import FloatingButton from '../components/UI/FloatingButton';
import AddTaskModal from '../components/modals/AddTaskModal/AddTaskModal';
import EditTaskModal from '../components/modals/EditTaskModal/EditTaskModal';
import { useDateFilter } from '../hooks/useDateFilter';
import { useLanguage } from '../context/LanguageContext';
// DEĞİŞİKLİK: useModal yerine useModalContext import ediliyor
import { useModalContext } from '../context/ModalContext';
import translations from '../utils/translations';

const Today = () => {
  // DEĞİŞİKLİK: useModal hook'u yerine context'ten değerler alınıyor
  const {
    isAddModalOpen,
    openAddModal,
    closeAddModal,
    isEditModalOpen,
    closeEditModal,
    editModalData,
  } = useModalContext();

  const todayTasks = useDateFilter('today');
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div className="container">
      <PageTitle />

      <div className="columns-container">
        <TaskColumn
          title={t.tasks}
          tasks={todayTasks}
          columnId="tasks"
          // DEĞİŞİKLİK: onEditTask prop'u kaldırıldı
        />

        <TaskColumn
          title={t.completed}
          tasks={todayTasks}
          columnId="completed"
          // DEĞİŞİKLİK: onEditTask prop'u kaldırıldı
        />
      </div>

      {/* Floating button doğrudan context'teki openAddModal fonksiyonunu çağırıyor */}
      <FloatingButton onClick={openAddModal} />

      {/* Modallar context'ten gelen state ve fonksiyonları kullanıyor */}
      <AddTaskModal
        isOpen={isAddModalOpen}
        onClose={closeAddModal}
      />

      <EditTaskModal
        isOpen={isEditModalOpen}
        onClose={closeEditModal}
        task={editModalData}
      />
    </div>
  );
};

export default Today;
