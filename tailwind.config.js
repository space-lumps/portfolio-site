/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",  // Scans all React components for Tailwind classes
    ],
    darkMode: 'class',  // Optional: keeps dark mode toggle support if you add it later
    theme: {
        extend: {},  // Add custom colors/fonts here later if needed
    },
    plugins: [],
}