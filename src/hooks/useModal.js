import { useState } from 'react';

// Özel modal yönetim hook'u (Genel kullanım için)
export const useModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [modalData, setModalData] = useState(null);

  const openModal = (data = null) => {
    setModalData(data);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setModalData(null);
  };

  // State'leri ve fonksiyonları bir nesne olarak dışa aktar
  return { isOpen, modalData, openModal, closeModal };
};
