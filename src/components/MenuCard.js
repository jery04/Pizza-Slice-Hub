import React from 'react';
import './MenuCard.css';

function MenuCard({ item }) {
  return (
    <article className="menu-card">
      <img src={item.image} alt={item.imageAlt} />
      <div className="menu-card-body">
        <span className="tag">{item.tag}</span>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <div className="menu-card-footer">
          <strong>{item.price}</strong>
          <span>{item.badge}</span>
        </div>
      </div>
    </article>
  );
}

export default MenuCard;
