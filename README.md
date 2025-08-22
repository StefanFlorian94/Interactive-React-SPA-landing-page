<<<<<<< HEAD
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
=======
# 📚 BookLanding - Interactive React SPA

**Interactive React SPA landing page for a book** ✨ with smooth animations, parallax effects, and engaging micro-interactions built with React & Tailwind CSS.  

---

## 🚀 Features

- 🟢 **Skeleton Loaders** – Keep users engaged while content loads.  
- 🖱️ **Mouse Parallax** – Interactive layers that move with the cursor.  
- ✂️ **Clip-Path Effects** – Stylish masked sections for modern design.  
- 🔄 **Card Flip Animations** – Reveal extra content with playful transitions.  
- 🌈 **Vibrant Gradients** – Eye-catching color schemes using Tailwind.  
- ⚡ **Micro-Interactions** – Subtle, delightful motion powered by **Framer Motion**.  

---

## 🛠️ Tech Stack

- **React** – SPA framework  
- **Tailwind CSS** – Utility-first styling & responsive design  
- **Framer Motion** – Animations & micro-interactions  
- ✅ Modern, interactive design patterns  

---

## 🎨 Demo / Preview

![Landing Page Preview](link-to-your-screenshot-or-gif)  
*Hover effects, card flips, and parallax in action!*  

---

## 📦 Installation

```bash
git clone https://github.com/username/booklanding.git
cd booklanding
npm install
npm start
>>>>>>> d40ae6b54372c55cb2e239360c4089d408662440
