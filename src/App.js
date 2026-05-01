import React, { useEffect, useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import MenuIntro from './components/MenuIntro';
import MenuGrid from './components/MenuGrid';
import Footer from './components/Footer';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    document.body.style.setProperty('--bg-image-url', `url(${process.env.PUBLIC_URL}/img/fondo.jpg)`);
  }, []);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className={`app ${sidebarOpen ? 'sidebar-open' : ''}`}>
      <button 
        className="sidebar-toggle" 
        onClick={toggleSidebar}
        aria-label="Toggle menu"
      >
        &#9776;
      </button>
      
      <div 
        className={`overlay ${sidebarOpen ? 'active' : ''}`}
        onClick={closeSidebar}
      ></div>
      
      <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
      
      <main className="main-content">
        <Hero />
        <MenuIntro />
        <MenuGrid />
        <Footer />
      </main>
    </div>
  );
}

export default App;
