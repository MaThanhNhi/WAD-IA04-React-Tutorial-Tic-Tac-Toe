import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/WAD-IA04-React-Tutorial-Tic-Tac-Toe/",
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
