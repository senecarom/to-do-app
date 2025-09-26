import React, { createContext, useContext, useState } from 'react';

// ModalContext'i oluşturuyoruz
const ModalContext = createContext();

// Provider bileşeni
export const ModalProvider = ({ children }) => {
  // Add Task Modal state'i
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Edit Task Modal state'i
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editModalData, setEditModalData] = useState(null);

  // Fonksiyonlar
  const openAddModal = () => setIsAddModalOpen(true);
  const closeAddModal = () => setIsAddModalOpen(false);

  const openEditModal = (task) => {
    setEditModalData(task);
    setIsEditModalOpen(true);
  };

  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setEditModalData(null); // Kapatırken datayı temizle
  };

  // Context aracılığıyla sağlanacak değerler
  const value = {
    isAddModalOpen,
    openAddModal,
    closeAddModal,
    isEditModalOpen,
    editModalData,
    openEditModal,
    closeEditModal,
  };

  return (
    <ModalContext.Provider value={value}>
      {children}
    </ModalContext.Provider>
  );
};

// Context'i kolayca kullanmak için custom hook
export const useModalContext = () => {
  const context = useContext(ModalContext);
  if (context === undefined) {
    throw new Error('useModalContext must be used within a ModalProvider');
  }
  return context;
};
