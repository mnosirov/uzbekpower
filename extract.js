const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf-8');
const match = html.match(/tailwind\.config\s*=\s*(\{[\s\S]*?\})\s*<\/script>/);
if (match) {
  const configStr = match[1];
  const config = eval('(' + configStr + ')');
  const tailwindConfig = `/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "${config.darkMode || 'class'}",
  theme: ${JSON.stringify(config.theme, null, 2)},
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
  ],
}`;
  fs.writeFileSync('tailwind.config.js', tailwindConfig);
  console.log("Written tailwind.config.js");
} else {
  console.log("No config found");
}
