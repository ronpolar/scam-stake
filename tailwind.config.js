/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'stake-bg': '#071d2a',        // Main background
        'stake-sidebar': '#0f212e',   // Sidebar background
        'stake-header': '#1a2c38',    // Header background
        'stake-card': '#1a2c38',      // Card/Info section background
        'stake-blue': '#1475e1',      // Primary blue button
        'stake-green': '#00e701',     // Green accent/icons
        'stake-gray-text': '#b1bad3', // Secondary text
        'stake-border': '#2f4553',    // Borders
        'stake-button-hover': '#1e81f1',
      },
      fontFamily: {
        'sans': ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      spacing: {
        'header': '60px',
        'sidebar': '240px',
      },
      borderRadius: {
        'stake': '0.25rem', // Stake uses relatively sharp corners for buttons
      }
    },
  },
  plugins: [],
}
