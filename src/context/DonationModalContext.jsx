import { createContext, useContext, useState } from 'react';

const DonationModalContext = createContext(null);

export function DonationModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [initialPurpose, setInitialPurpose] = useState('General Foundation Support');

  const openDonationModal = (purpose = 'General Foundation Support') => {
    setInitialPurpose(purpose);
    setIsOpen(true);
  };

  const closeDonationModal = () => setIsOpen(false);

  return (
    <DonationModalContext.Provider
      value={{ isOpen, initialPurpose, openDonationModal, closeDonationModal }}
    >
      {children}
    </DonationModalContext.Provider>
  );
}

export function useDonationModal() {
  const ctx = useContext(DonationModalContext);
  if (!ctx) throw new Error('useDonationModal must be used within DonationModalProvider');
  return ctx;
}

