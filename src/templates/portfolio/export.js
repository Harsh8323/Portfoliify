import source from "./Portfolio.jsx?raw";
import styles from "./portfolio.css?raw";
import {
  getPackageJson,
  getViteConfig,
  getIndexHtml,
  getMainJsx,
} from "../shared";

export function generatePortfolioFiles(data, variant) {
  const resume = data || {};
  const name = resume.personalInfo?.name || "Portfolio";
  return {
    "package.json": getPackageJson(name),
    "vite.config.js": getViteConfig(),
    "index.html": getIndexHtml(name.replace(/[<>&"']/g, ""), []),
    "src/main.jsx": getMainJsx(),
    "src/index.css":
      styles + "\nhtml { scroll-behavior: smooth; } body { margin: 0; }",
    "src/Portfolio.jsx": source,
    "src/App.jsx": `import React from 'react';\nimport Portfolio from './Portfolio.jsx';\n\nconst data = ${JSON.stringify(resume, null, 2)};\n\nexport default function App() {\n  return <Portfolio data={data} variant=${JSON.stringify(variant)} />;\n}\n`,
  };
}
