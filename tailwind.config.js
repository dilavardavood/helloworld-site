/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#ffcc99",
                secondary: "#00f0ff",
                dark: "#050510",
            },
            container: {
                center: true,
                padding: '1.5rem',
            },
        },
    },
    plugins: [],
}
