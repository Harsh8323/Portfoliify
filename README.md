# Portfoliify

Turn a PDF resume into a customizable portfolio. Upload a resume, review the extracted details, choose a design, and export the portfolio.

The application uses React, Vite, Tailwind CSS, Redux Toolkit, and PDF.js. Available templates include Aurora, Bento, Compass, and Editorial.

## Development

Use Node.js 24 or newer.

```sh
npm ci
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

The build is generated in `dist/`. Configure production hosting to serve `index.html` for application routes such as `/build/upload` and `/render`.

## Checks

```sh
node scripts/check-icons.mjs
node scripts/parse-pdf.mjs scripts/fixtures/classic.pdf
```

Additional PDF fixtures and parser debugging scripts are in `scripts/`.
