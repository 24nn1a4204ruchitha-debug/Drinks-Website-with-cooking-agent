/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                amber: {
                    500: '#D4AF37', // Gold 
                    900: '#1A1100', // Deep dark amber
                },
                dark: {
                    900: '#0F1012', // Rich black/charcoal
                    800: '#1A1C20', // Lighter charcoal
                }
            },
            fontFamily: {
                heading: ['Playfair Display', 'serif'],
                body: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
