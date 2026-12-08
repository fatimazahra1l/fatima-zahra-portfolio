/** @type {import('tailwindcss').Config} */
export default { content: ['./index.html','./src/**/*.{ts,tsx}'], theme: { extend: { fontFamily: { display:['Space Grotesk','sans-serif'], sans:['Inter','sans-serif'], mono:['JetBrains Mono','monospace'] }, colors: { accent: { violet:'#8B5CF6', blue:'#3B82F6', cyan:'#22D3EE' } } } }, plugins: [] };
