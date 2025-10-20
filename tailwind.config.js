const config = {
  darkMode: ['class'],
  content: [
    './src/**/*.{js,ts,jsx,tsx}' ,
    './src/components/**/*.{js,ts,jsx,tsx}' ,
    './src/app/**/*.{js,ts,jsx,tsx}'
  ],

  theme: {
    extend: {
      colors: {
        primary: {
                  DEFAULT: 'hsl(var(--default-brand)/.7)',
                  foreground: 'red',
        }
      }
    },
  },
  plugins: [],
};
export default config;  
