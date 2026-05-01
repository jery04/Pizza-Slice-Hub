import React, { useEffect } from 'react';
import './Sidebar.css';

function Sidebar({ isOpen, onClose }) {
  const menuItems = [
    { href: '#home', label: 'Home' },
    { href: '#menu', label: 'Fast Food' },
    { href: '#drinks', label: 'Drinks' },
    { href: '#contact', label: 'Contact' },
  ];

  const handleLinkClick = (href) => {
    onClose();
    const sectionId = href.substring(1);
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  return (
    <nav className={`sidebar ${isOpen ? 'active' : ''}`}>
      <p className="sidebar-label">Quick menu</p>
      <ul>
        {menuItems.map((item) => (
          <li key={item.href}>
            <a 
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.href);
              }}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Sidebar;
