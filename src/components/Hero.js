import React from 'react';
import './Hero.css';

function Hero() {
  return (
    <header className="hero" id="home">
      <div className="hero-copy">
        <span className="eyebrow">Bold flavor, design that sparks appetite</span>
        <h1>Pizza, burgers, and drinks with a presence that stands out from afar.</h1>
        <p>A more elegant and crave-worthy visual concept: fresh ingredients, generous portions, and an atmosphere made to keep you wanting one more bite.</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#menu">View menu</a>
          <a className="btn btn-secondary" href="#contact">Order now</a>
        </div>
        <div className="hero-stats">
          <div>
            <strong>100%</strong>
            <span>homemade</span>
          </div>
          <div>
            <strong>7</strong>
            <span>favorites</span>
          </div>
          <div>
            <strong>24/7</strong>
            <span>cravings</span>
          </div>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-card hero-card-primary">
          <img src="/img/chef.jpg" alt="House chef presenting the restaurant concept" />
        </div>
        <div className="hero-card hero-card-floating">
          <span>Special of the day</span>
          <strong>Pizza Supreme</strong>
          <p>Melted cheese, crispy crust, and generous toppings.</p>
        </div>
      </div>
    </header>
  );
}

export default Hero;
