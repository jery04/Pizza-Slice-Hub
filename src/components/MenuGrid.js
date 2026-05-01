import React from 'react';
import MenuCard from './MenuCard';
import './MenuGrid.css';

function MenuGrid() {
  const menuItems = [
    {
      id: 1,
      image: '/img/pizza.png',
      imageAlt: 'Artisan pizza with melted cheese',
      tag: 'Most ordered',
      name: 'Supreme Pizza',
      description: 'Airy dough, rich sauce, and a layer of cheese that completes every bite.',
      price: '$8.99',
      badge: 'Crispy'
    },
    {
      id: 2,
      image: '/img/hamburguesa.png',
      imageAlt: 'Juicy burger with side dish',
      tag: 'Classic',
      name: 'Double Burger',
      description: 'Toasted bun, juicy meat, and a bold composition with real presence.',
      price: '$7.49',
      badge: 'Bold'
    },
    {
      id: 3,
      image: '/img/hotdog.png',
      imageAlt: 'Hot dog with sauces and toppings',
      tag: 'Quick',
      name: 'Hot Dog Deluxe',
      description: 'A quick, tasty option with a street-style touch for hassle-free eating.',
      price: '$5.99',
      badge: 'Quick'
    }
  ];

  return (
    <section id="menu" className="menu-grid">
      {menuItems.map((item) => (
        <MenuCard key={item.id} item={item} />
      ))}
    </section>
  );
}

export default MenuGrid;
