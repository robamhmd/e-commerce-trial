import type { NextConfig } from "next";

const nextConfig: NextConfig = {

  reactCompiler: true,
};


import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
})