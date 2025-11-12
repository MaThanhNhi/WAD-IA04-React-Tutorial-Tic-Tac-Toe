# 🎮 Tic-Tac-Toe - Modern React Application

A production-ready Tic-Tac-Toe game built with **React 19**, **TypeScript 5.9**, **TailwindCSS 4.1**, and **Vite 7**.

This project demonstrates advanced React patterns, modern UI/UX design, and complete implementation of all React tutorial features plus dark mode and responsive design.

---

## ✨ Features

### 🎯 Game Features
- ✅ Classic Tic-Tac-Toe gameplay
- ✅ Winner detection with **highlighted winning squares**
- ✅ **Draw detection** with message display
- ✅ **Time travel** - Jump to any previous move
- ✅ **Move history** with coordinates (row, col)
- ✅ **Current move indicator** - Shows "You are at move #..."
- ✅ **Sort toggle** - Ascending/descending move order

### 🎨 UI/UX Features
- ✅ **Dark/Light theme** with toggle and persistence
- ✅ **Responsive design** - Mobile and desktop optimized
- ✅ **Smooth animations** and transitions
- ✅ **Modern card-based layout** with gradients
- ✅ **Accessible** - Keyboard navigation and ARIA labels
- ✅ **Color-coded** - X (blue) and O (red)

---

## 🚀 Quick Start

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173)

### Production Build
```bash
npm run build
npm run preview
```

---

## 📚 Documentation

- **[REFACTOR_SUMMARY.md](./REFACTOR_SUMMARY.md)** - Complete code review and refactoring analysis
- **[FEATURES.md](./FEATURES.md)** - Comprehensive feature documentation with test scenarios
- **[CODE_EXPLANATION.md](./CODE_EXPLANATION.md)** - Deep dive into algorithms and React patterns

---

## 🛠️ Tech Stack

- **React 19** - Latest React with hooks
- **TypeScript 5.9** - Full type safety
- **TailwindCSS 4.1** - Utility-first CSS with dark mode
- **Vite 7** - Lightning-fast build tool
- **ESLint** - Code quality and consistency

---

## 📦 Project Structure

```
src/
├── main.tsx              # Entry point with theme initialization
├── styles.css            # TailwindCSS imports
├── components/
│   ├── Game.tsx         # Game state & history management
│   └── Board.tsx        # Board rendering & game logic
```

---

## 🎯 Key Highlights

### React Patterns
- Lifting State Up
- Derived State
- Immutable State Updates
- Controlled Components
- Component Composition

### TypeScript
- Strict type checking
- Union types (`CellValue = 'X' | 'O' | null`)
- Interface definitions
- Type inference

### TailwindCSS
- Utility-first approach
- Dark mode with class strategy
- Responsive design
- Custom animations

---

## 🧪 Testing

All features can be tested manually:
1. Play complete games (win, draw, time travel)
2. Toggle theme and verify persistence
3. Resize window to test responsiveness
4. Use keyboard navigation (Tab, Enter)
5. Sort move history ascending/descending

See **[FEATURES.md](./FEATURES.md)** for detailed test scenarios.

---

## 📈 Performance

- **Bundle Size**: ~60KB gzipped
- **TailwindCSS**: Tree-shaken (only used utilities)
- **React**: Optimized functional components
- **No unnecessary re-renders**

---

## ♿ Accessibility

- Keyboard navigation support
- ARIA labels on interactive elements
- Focus indicators
- High contrast ratios
- Screen reader friendly

---

## 🎓 Learning Resources

This project demonstrates:
- Advanced React tutorial features
- Modern TypeScript patterns
- TailwindCSS best practices
- Responsive design techniques
- Accessibility implementation

Perfect for learning or as a reference implementation!

---

## 📝 License

MIT License - Feel free to use this project for learning or as a template.

---

**Built with ❤️ as part of WAD-IA04 React Tutorial**

export default defineConfig([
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
