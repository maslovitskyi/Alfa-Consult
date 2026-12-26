import React, { useState } from 'react';
import Header from './components/Header';
import AboutUs from './components/AboutUs';
import Footer from './components/Footer';
import ServicesGrid from './components/ServicesGrid';
import CompanyStats from './components/CompanyStats';
import ITServices from './components/ITServices';
import Vacancies from './components/Vacancies';
import ScrollToTop from './components/ScrollToTop';
import HeroSection from './components/HeroSection';
import ContactModal from './components/ContactModal';

const App = () => {
  // Состояние модального окна
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Открытие и закрытие формы
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div>
      <Header onOpenModal={openModal} />

      <main>
        <HeroSection />
        <AboutUs />

        {/* Кнопка вызова формы между блоками */}
        <div className="container mx-auto px-4 text-center mt-12 mb-4">
          <button
            onClick={openModal}
            className="bg-[#D2B471] text-[#0F2C59] px-8 py-4 rounded-lg font-bold text-lg shadow-lg hover:bg-[#0F2C59] hover:text-[#D2B471] transition-all transform hover:-translate-y-1"
          >
            Получить консультацию специалиста
          </button>
        </div>

        <CompanyStats />
        <ServicesGrid />
        <ITServices />
        <Vacancies />
      </main>

      <Footer onOpenModal={openModal} />
      <ScrollToTop />

      {/* Единая форма обратной связи */}
      <ContactModal
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </div>
  );
};

export default App;