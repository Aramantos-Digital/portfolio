/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-dark': 'linear-gradient(135deg, rgba(248, 250, 139, 0.15) 0%, rgba(153, 27, 27, 0.2) 75%)',
        // Main brand gradient (gold to burgundy)
        'gradient-provechain': 'linear-gradient(135deg, #f8fa8b 0%, #991b1b 75%)',
        'gradient-signaseal': 'linear-gradient(135deg, #f8fa8b 0%, #991b1b 75%)',
        // Button gradients
        'gradient-btn-burgundy': 'linear-gradient(to right, #7f1d1d 0%, #991b1b 100%)',
        'gradient-btn-burgundy-dark': 'linear-gradient(to right, #450a0a 0%, #7f1d1d 100%)',
        'gradient-btn-yellow': 'linear-gradient(to right, #a16207 0%, #ca8a04 100%)',
        'gradient-btn-fire': 'linear-gradient(to right, #7f1d1d 0%, #991b1b 50%, #b91c1c 100%)',
        'gradient-sre': 'linear-gradient(135deg, #f59e0b 0%, #dc2626 100%)',
      },
      colors: {
        brand: {
          gold: '#f8fa8b',
          'gold-dark': '#ca8a04',
          burgundy: '#991b1b',
          'burgundy-dark': '#7f1d1d',
          'burgundy-darker': '#450a0a',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
