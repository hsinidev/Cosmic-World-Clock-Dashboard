
import React, { useState, PropsWithChildren } from 'react';
import Modal from './Modal';

type ModalType = 'About' | 'Contact' | 'Guide' | 'Privacy' | 'Terms' | 'DMCA' | null;

const ThemeLayout: React.FC<PropsWithChildren<{}>> = ({ children }) => {
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const openModal = (modal: ModalType) => setActiveModal(modal);
  const closeModal = () => setActiveModal(null);
  
  const navLinks: { name: ModalType; label: string }[] = [
    { name: 'About', label: 'About' },
    { name: 'Contact', label: 'Contact' },
    { name: 'Guide', label: 'Guide' },
    { name: 'Privacy', label: 'Privacy Policy' },
    { name: 'Terms', label: 'Terms of Service' },
    { name: 'DMCA', label: 'DMCA' },
  ];

  return (
    <div className="min-h-screen text-white relative overflow-hidden">
      {/* Animated Cosmic Background */}
      <div className="absolute inset-0 -z-10 bg-gray-900">
        <div className="absolute bottom-0 left-[-20%] right-[-20%] top-[-20%] h-[140%] w-[140%] bg-[radial-gradient(circle_farthest-side,rgba(255,0,182,.15),rgba(255,255,255,0))]"></div>
        <div className="absolute bottom-0 right-[-20%] top-[-20%] h-[140%] w-[140%] bg-[radial-gradient(circle_farthest-side,rgba(0,163,255,.15),rgba(255,255,255,0))]"></div>
      </div>
      
      <header className="py-4 px-6 md:px-8 bg-black/20 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto flex justify-between items-center">
           <h1 className="text-2xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-purple-500">
            Cosmic Clock
          </h1>
          <nav className="hidden md:flex space-x-4">
            {navLinks.map(link => (
              <button key={link.name} onClick={() => openModal(link.name)} className="text-gray-300 hover:text-pink-400 transition-colors duration-300">
                {link.label}
              </button>
            ))}
          </nav>
           <div className="md:hidden">
                {/* Mobile menu could be added here */}
           </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 md:px-6 md:py-12">
        {children}
      </main>

      <footer className="py-6 px-4 bg-black/20 backdrop-blur-sm mt-12 text-center text-gray-400">
        <p className="font-bold text-lg mb-2">
          Powered by <a href="https://github.com/hsinidev" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-300 transition-colors">HSINI MOHAMED</a>
        </p>
        <p className="space-x-4">
          <a href="https://doodax.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">doodax.com</a>
          <span>&bull;</span>
          <a href="mailto:hsini.web@gmail.com" className="hover:text-white">hsini.web@gmail.com</a>
        </p>
      </footer>

      <Modal isOpen={activeModal !== null} onClose={closeModal} title={activeModal || ''}>
        <p>This is the placeholder content for the {activeModal} section. In a real application, this would be populated with relevant information.</p>
      </Modal>
    </div>
  );
};

export default ThemeLayout;
