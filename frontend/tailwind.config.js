// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      keyframes: {
        'slide-left': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }, // move half-width
        },
      },
      animation: {
        'slide-left': 'slide-left 20s linear infinite',
      },
    },
  },
  plugins: [],
};
