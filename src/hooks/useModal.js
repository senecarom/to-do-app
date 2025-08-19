// src/hooks/useModal.js
import { useState } from 'react';

// Özel modal yönetim hook'u
export const useModal = () => {
  const [isOpen, setIsOpen] = useState(false); // Modalın açık/kapalı durumu
  const [itemToEdit, setItemToEdit] = useState(null); // Düzenlenecek öğe (bu durumda görev)

  // Modalı açan fonksiyon
  const openModal = (item = null) => {
    setItemToEdit(item); // Düzenlenecek öğeyi ayarla
    setIsOpen(true); // Modalı aç
  };

  // Modalı kapatan fonksiyon
  const closeModal = () => {
    setIsOpen(false); // Modalı kapat
    setItemToEdit(null); // Düzenlenecek öğeyi temizle
  };

  // State'leri ve fonksiyonları dışa aktar
  return { isOpen, itemToEdit, openModal, closeModal };
};
