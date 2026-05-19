# The Flavor Corner 🍕

A modern, visually refined pizzeria website crafted with **React**, featuring smooth interactions, clean UI components, and a fully responsive layout. It showcases the menu, highlights signature dishes, and delivers an elegant browsing experience optimized for performance and clarity.

## 🎨 Features

- **Responsive design** that adapts to all devices
- **Modern interface** with gradients, glassmorphism, and smooth animations
- **Reusable React components** that are clean and organized
- **Interactive sidebar** with smooth navigation
- **Visual product menu** with elegant hover effects
- **Informative footer** with contact details

## 📁 Project Structure

```
src/
├── components/
│   ├── Sidebar.js / Sidebar.css
│   ├── Hero.js / Hero.css
│   ├── MenuIntro.js / MenuIntro.css
│   ├── MenuGrid.js
│   ├── MenuCard.js / MenuCard.css
│   └── Footer.js / Footer.css
├── App.js
├── App.css
├── index.js
└── index.css
```

## 🚀 Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm start
   ```

3. **Open your browser** at `http://localhost:3000`

## 🛠️ Available Commands

- `npm start` - Starts the development server
- `npm run build` - Creates an optimized production build
- `npm test` - Runs tests

## 🎯 Main Highlights

### Smart Sidebar
- Opens and closes with smooth animations
- Supports closing with the ESC key
- Menu that smoothly scrolls to sections

### Visual Components
- **Hero Section**: Impactful presentation with stats
- **Menu Grid**: Responsive product gallery
- **Menu Cards**: Interactive cards with hover effects
- **Footer**: Contact info and navigation

### Premium Design
- Elegant dark theme with orange accents
- Modern blur and gradient effects
- Beautiful typography with Manrope and Fraunces
- Smooth animations across all interactions

## 📱 Responsive Design

The site adapts perfectly to:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (< 768px)

## 🎨 Customization

All colors and styles are defined using CSS variables:

```css
--accent: #ff7b2e        /* Primary orange */
--bg: #0b0d11            /* Dark background */
--text: #f7f0e8          /* Light text */
```

Modify these variables in `index.css` to change the theme.

## 📸 Gallery

A small selection to whet the appetite:

<div style="display:flex; gap:1rem; justify-content:center; flex-wrap:wrap; margin:1rem 0;">
   <figure style="margin:0; text-align:center;">
      <img src="public/img/readme1.png" alt="readme1" style="width:320px; border-radius:8px;">
      <figcaption style="font-size:0.9rem; color:#666; margin-top:0.4rem;">Un vistazo rápido</figcaption>
   </figure>
   <figure style="margin:0; text-align:center;">
      <img src="public/img/readme2.png" alt="readme2" style="width:320px; border-radius:8px;">
      <figcaption style="font-size:0.9rem; color:#666; margin-top:0.4rem;">Detalle del menú</figcaption>
   </figure>
   <figure style="margin:0; text-align:center;">
      <img src="public/img/readme3.png" alt="readme3" style="width:320px; border-radius:8px;">
      <figcaption style="font-size:0.9rem; color:#666; margin-top:0.4rem;">Ambiente</figcaption>
   </figure>
</div>

<div style="text-align: center; margin-top: 2rem;">
   <hr>
   <p><strong>Enjoy this website! 🎉</strong></p>
</div>