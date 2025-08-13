/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'chat-bg': '#343541',
        'chat-sidebar': '#202123',
        'chat-hover': '#2A2B32',
        'chat-border': '#4D4D4F',
        'chat-text': '#ECECF1',
        'chat-text-secondary': '#C5C5D2',
        'chat-user': '#343541',
        'chat-assistant': '#444654',
      },
      animation: {
        'typing': 'typing 1.4s ease-in-out infinite',
      },
      keyframes: {
        typing: {
          '0%': { opacity: 0.2 },
          '20%': { opacity: 1 },
          '100%': { opacity: 0.2 },
        }
      }
    },
  },
  plugins: [],
}
