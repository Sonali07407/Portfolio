/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                dark: {
                    bg: '#09090b', // zinc-950
                    card: '#18181b', // zinc-900
                    border: '#27272a', // zinc-800
                    text: '#a1a1aa', // zinc-400
                },
                primary: {
                    light: '#34d399', // emerald-400
                    DEFAULT: '#10b981', // emerald-500
                    dark: '#059669', // emerald-600
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            backgroundImage: {
                'grid-pattern': "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)",
            },
            animation: {
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            }
        },
    },
    plugins: [],
}
