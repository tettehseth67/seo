import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [
        tailwindcss(), // ⚡ Injecting Tailwind v4 engine directly into Vite
    ],
    server: {
        port: 3000
    }
});
