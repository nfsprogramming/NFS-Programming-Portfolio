# NFS Programming Portfolio

A modern, high-performance developer portfolio for **Nifras (NFS Programming)**, an AI & Data Science engineering student. Built with React 19, TypeScript, Tailwind CSS v4, Motion, and featuring an interactive AI-powered assistant driven by Google Gemini 2.0 Flash.

---

## Features

- **Hero & Editorial Typography**: Minimalist typography-led hero section paired with smooth animated scroll cues and curated color palettes (`#050505` dark canvas, `#F27D26` brand accent).
- **Interactive Cursor & Progress Bar**: Spring-physics custom mouse pointer and viewport scroll progress tracking via Motion.
- **Narrative About Section**: Personal introduction, engineering focus, and portrait showcase.
- **Curated Projects Showcase**: Real-world projects with categorical badges, descriptions, external live demo links, and GitHub repository links:
  - **Noteshare**: Collaborative note-sharing web project.
  - **Smart Resume Analyzer**: AI/NLP-powered resume evaluation tool deployed on Streamlit.
  - **NFS Programming Website**: Brand showcase and learning trajectory.
  - **QR & Business Card Generator**: Fast utility for link conversion and digital contact cards.
  - **Surprise Portfolio**: Creative interactive portfolio experiment.
  - **Browser**: Experimental TypeScript interface project.
- **Capabilities & Skills Matrix**: Animated percentage-based skill indicators covering Python, Machine Learning, Data Analysis, TypeScript/JavaScript, React, and SQL.
- **Integrated Gemini Assistant**: Floating interactive modal widget powered by `@google/genai` (Gemini 2.0 Flash). Helps visitors generate bios, project copy, and portfolio summaries in real-time with Markdown formatting.
- **Contact Channels**: Direct email link (`mailto:nifrasempire25@gmail.com`), GitHub social link, and smooth back-to-top navigation.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | [React 19](https://react.dev/) |
| **Build System** | [Vite 6](https://vitejs.dev/) |
| **Language** | [TypeScript 5.8](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) with `@tailwindcss/vite` |
| **Animations** | [Motion](https://motion.dev/) (Framer Motion v12) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **AI Integration** | [@google/genai](https://www.npmjs.com/package/@google/genai) (Gemini 2.0 Flash) |
| **Markdown Rendering**| [react-markdown](https://github.com/remarkjs/react-markdown) |

---

## Prerequisites

- **Node.js**: v18.0.0 or higher (v20+ recommended)
- **Package Manager**: `npm` (v9+) or compatible (`pnpm`, `yarn`)
- **Gemini API Key** *(optional)*: Required only if using the interactive Gemini Assistant widget. Obtain one at [Google AI Studio](https://aistudio.google.com/).

---

## Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/nfsprogramming/NFS-Programming-Portfolio.git
   cd NFS-Programming-Portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   Add your Gemini API key in `.env`:
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   ```
   *(Note: The portfolio functions normally without an API key; the backend returns a clear message when the assistant is used without a configured key).*

4. **Start the development server** (and optionally the local API proxy in a second terminal):
   ```bash
   npm run api
   npm run dev
   ```
   Open [http://127.0.0.1:3000](http://127.0.0.1:3000) in your browser.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server on `http://127.0.0.1:3000` (with `/api` proxied to `127.0.0.1:8787`) |
| `npm run api` | Starts the backend Gemini API proxy (`server/index.mjs`) on `127.0.0.1:8787` |
| `npm run build` | Bundles the production application into the `dist/` directory |
| `npm run preview` | Locally serves the production build in `dist/` for verification |
| `npm run lint` | Runs TypeScript static type checking (`tsc --noEmit`) |
| `npm run clean` | Deletes the `dist/` build directory |

---

## Project Structure

```
.
├── .dockerignore             # Docker build context exclusions
├── .env.example              # Environment variables template
├── .gitignore                # Production git ignore definitions
├── Dockerfile                # Multi-stage production build (Node API + Nginx web)
├── LICENSE                   # MIT License
├── README.md                 # Project documentation
├── docker-compose.yml        # Production orchestration with healthchecks & headers
├── index.html                # Application HTML entry point
├── metadata.json             # AI Studio & app metadata
├── nginx/
│   └── default.conf          # Nginx config with security headers & /api proxy
├── package.json              # Project dependencies and npm scripts
├── package-lock.json         # Pinned dependency lockfile
├── public/
│   └── favicon.png           # Application browser favicon
├── server/
│   └── index.mjs             # Rate-limited Node.js API proxy for Gemini
├── src/
│   ├── App.tsx               # Main application container & sections
│   ├── main.tsx              # React DOM entry point
│   ├── index.css             # Design tokens & Tailwind CSS v4 setup
│   ├── vite-env.d.ts         # Vite TypeScript environment declarations
│   ├── assets/
│   │   └── profile.jpg       # Profile picture asset
│   ├── components/
│   │   ├── Contact.tsx       # Contact section & social links
│   │   ├── GeminiAssistant.tsx # Floating AI assistant modal
│   │   ├── Hero.tsx          # Hero section with typography
│   │   ├── Navbar.tsx        # Floating sticky navigation bar
│   │   ├── Projects.tsx      # Curated projects grid
│   │   └── Skills.tsx        # Technical skills & proficiency bars
│   ├── lib/
│   │   └── utils.ts          # CSS class merging utility (`clsx` + `tailwind-merge`)
│   └── services/
│       └── gemini.ts         # Frontend client calling `/api/generate`
├── tsconfig.json             # TypeScript configuration
└── vite.config.ts            # Vite & Tailwind CSS plugins configuration
```

---

## Validation & Testing

To verify code quality and build integrity:

```bash
# Typecheck
npm run lint

# Production build
npm run build
```

---

## Docker

Run the portfolio and its backend Gemini API proxy in production containers (Nginx + Node.js) with no local Node install required:

1. Create `.env` from `.env.example` and add your `GEMINI_API_KEY`:
   ```bash
   cp .env.example .env
   ```
2. Build and start the containers:
   ```bash
   docker compose up --build -d
   ```
3. Open [http://localhost:8080](http://localhost:8080).

Useful commands:
- View logs: `docker compose logs -f`
- Stop containers: `docker compose down`
- Reset volumes/data: `docker compose down -v`

---

## Limitations

- **Gemini Assistant**: Requires a Google Gemini API key configured on the backend (`GEMINI_API_KEY`) to generate custom copy; requests are rate-limited (default 10/min per IP).

---

## Contributing

Contributions, issues, and feature suggestions are welcome. Please open an issue or pull request on GitHub:
[https://github.com/nfsprogramming/NFS-Programming-Portfolio](https://github.com/nfsprogramming/NFS-Programming-Portfolio)

---

## License

This project is open-source software licensed under the [MIT License](LICENSE).
