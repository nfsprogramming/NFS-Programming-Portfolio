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
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Add your Gemini API key in `.env.local`:
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   ```
   *(Note: The portfolio functions normally without an API key; the Gemini Assistant will simply remind you to configure the key when opened).*

4. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server on `http://0.0.0.0:3000` |
| `npm run build` | Bundles the production application into the `dist/` directory |
| `npm run preview` | Locally serves the production build in `dist/` for verification |
| `npm run lint` | Runs TypeScript static type checking (`tsc --noEmit`) |
| `npm run clean` | Deletes the `dist/` build directory |

---

## Project Structure

```
.
├── .env.example              # Environment variables template
├── .gitignore                # Production git ignore definitions
├── LICENSE                   # MIT License
├── README.md                 # Project documentation
├── index.html                # Application HTML entry point
├── metadata.json             # AI Studio & app metadata
├── package.json              # Project dependencies and npm scripts
├── package-lock.json         # Pinned dependency lockfile
├── public/
│   └── favicon.png           # Application browser favicon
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
│       └── gemini.ts         # Google GenAI client and text generation service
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

## Limitations

- **Gemini Assistant**: Requires a free Google Gemini API key to generate custom copy.
- **Client-Side API Key**: The application communicates with Gemini from the browser client; for public production deployments, consider routing Gemini API requests through a secure backend proxy to keep keys private.

---

## Contributing

Contributions, issues, and feature suggestions are welcome. Please open an issue or pull request on GitHub:
[https://github.com/nfsprogramming/NFS-Programming-Portfolio](https://github.com/nfsprogramming/NFS-Programming-Portfolio)

---

## License

This project is open-source software licensed under the [MIT License](LICENSE).
