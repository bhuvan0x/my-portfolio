const navLinks = [
  {
    id: 1,
    name: "Projects",
    type: "finder",
  },
  {
    id: 3,
    name: "Contact",
    type: "contact",
  },
  {
    id: 4,
    name: "Profile",
    type: "resume",
  },
];

const navIcons = [
  {
    id: 1,
    img: "/icons/wifi.svg",
  },
  {
    id: 2,
    img: "/icons/search.svg",
  },
  {
    id: 3,
    img: "/icons/user.svg",
  },
  {
    id: 4,
    img: "/icons/mode.svg",
  },
];

const dockApps = [
  {
    id: "finder",
    name: "Portfolio",
    icon: "finder.png",
    canOpen: true,
  },
  {
    id: "safari",
    name: "Safari",
    icon: "safari.png",
    canOpen: true,
  },
  {
    id: "photos",
    name: "Showcase",
    icon: "photos.png",
    canOpen: true,
  },
  {
    id: "contact",
    name: "Contact",
    icon: "contact.png",
    canOpen: true,
  },
  {
    id: "terminal",
    name: "Skills",
    icon: "terminal.png",
    canOpen: true,
  },
  {
    id: "trash",
    name: "Archive",
    icon: "trash.png",
    canOpen: true,
  },
];

const techStack = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "C / C++", "Rust", "Bash", "QML"],
  },
  {
    category: "Web & Frontend",
    items: ["React", "Vite", "Tailwind CSS", "Three.js", "WebGL", "PWA"],
  },
  {
    category: "Systems & Data",
    items: ["Node.js", "IndexedDB", "SQLite", "FTS5", "Linux / XFCE", "Termux"],
  },
  {
    category: "Local AI & Audio",
    items: ["llama.cpp", "Qwen3 1.7B", "Whisper.cpp", "Qwen3-TTS.cpp", "FFmpeg"],
  },
  {
    category: "Edge & Tooling",
    items: ["Rust Core v1.1", "CMake", "ARM64 Pipelines", "VRM Scene Studio"],
  },
  {
    category: "Exploring Next",
    items: ["AR / VR", "Spatial Computing", "HCI", "Autonomous Agents", "VRM 3D"],
  },
];

const socials = [
  {
    id: 1,
    text: "Github",
    icon: "/icons/github.svg",
    bg: "#24292f",
    link: "https://github.com/bhuvan0x",
  },
  {
    id: 2,
    text: "LinkedIn",
    icon: "/icons/linkedin.svg",
    bg: "#05b6f6",
    link: "https://www.linkedin.com/in/bhuvan0x/",
  },
  {
    id: 3,
    text: "Repositories",
    icon: "/icons/work.svg",
    bg: "#7c3aed",
    link: "https://github.com/bhuvan0x?tab=repositories",
  },
  {
    id: 4,
    text: "MEXT Planner",
    icon: "/icons/info.svg",
    bg: "#0ea5e9",
    link: "https://mext-scholar-planner.ai.studio",
  },
];

const photosLinks = [
  {
    id: 1,
    icon: "/icons/gicon1.svg",
    title: "All Builds",
  },
  {
    id: 2,
    icon: "/icons/work.svg",
    title: "Pinned",
  },
  {
    id: 3,
    icon: "/icons/gicon2.svg",
    title: "AI & Systems",
  },
  {
    id: 4,
    icon: "/icons/info.svg",
    title: "Live Web",
  },
  {
    id: 5,
    icon: "/icons/gicon5.svg",
    title: "Favorites",
  },
];

const gallery = [
  { id: 1, img: "/images/github/card-study-arc.svg" },
  { id: 2, img: "/images/github/card-mext-guide.svg" },
  { id: 3, img: "/images/github/card-willed-chess.svg" },
  { id: 4, img: "/images/github/alya-primebook.svg" },
];

export {
  navLinks,
  navIcons,
  dockApps,
  techStack,
  socials,
  photosLinks,
  gallery,
};

// Flattened featured projects
export const projects = [
  {
    id: 1,
    title: "Study Arc 2027",
    image: "/images/github/card-study-arc.svg",
    category: "LOCAL-FIRST PWA",
    link: "https://github.com/bhuvan0x/Study-Arc-2027-Examinations",
  },
  {
    id: 2,
    title: "MEXT Info Guide",
    image: "/images/github/card-mext-guide.svg",
    category: "NORTH STAR",
    link: "https://mext-scholar-planner.ai.studio",
  },
  {
    id: 3,
    title: "Willed Chess",
    image: "/images/github/card-willed-chess.svg",
    category: "3D GAME AI",
    link: "https://willed-chess.netlify.app",
  },
  {
    id: 4,
    title: "AI-Nexus Radar",
    image: "/images/github/card-ai-nexus.svg",
    category: "DATA RELIABILITY",
    link: "https://ai-nexus-radar.vercel.app",
  },
  {
    id: 5,
    title: "Mouse Pulse",
    image: "/images/github/card-mouse-pulse.svg",
    category: "INPUT TELEMETRY",
    link: "https://mousepulse-web-app-6fef.bolt.host",
  },
  {
    id: 6,
    title: "SlideForge AI",
    image: "/images/github/card-slideforge.svg",
    category: "GENERATIVE AI",
    link: "https://slideforge-ai.netlify.app",
  },
];

const WORK_LOCATION = {
  id: 1,
  type: "work",
  name: "Work",
  icon: "/icons/work.svg",
  kind: "folder",
  children: [
    // ▶ 01. Study Arc 2027
    {
      id: 101,
      name: "Study Arc 2027",
      icon: "/images/folder.png",
      kind: "folder",
      children: [
        {
          id: 1,
          name: "README.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "Offline CBSE 2027 Study Hub & Focus Workspace",
          image: "/images/github/card-study-arc.svg",
          description: [
            "Study Arc is a sleek, 100% offline CBSE 2027 study hub, focus timer, and daily discipline workspace.",
            "Track live CBSE 2027 board countdowns & prep gaps, customize Class 9–12 NCERT subjects, study with 24/7 Lofi Girl live radio & ambient sounds, build flashcard mind-maps, and own your data locally — no login required.",
            "Built with TypeScript, React, Vite, Tailwind CSS, IndexedDB, and PWA offline support.",
          ],
        },
        {
          id: 2,
          name: "GitHub Repo",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/bhuvan0x/Study-Arc-2027-Examinations",
        },
        {
          id: 3,
          name: "study-arc-card.svg",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/github/card-study-arc.svg",
          size: "5.7 KB",
          created: "Pinned Build",
        },
      ],
    },

    // ▶ 02. MEXT Info Guide
    {
      id: 102,
      name: "MEXT Info Guide",
      icon: "/images/folder.png",
      kind: "folder",
      children: [
        {
          id: 1,
          name: "README.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "Japan Scholarship & UTokyo CS Admission Tracker",
          image: "/images/github/card-mext-guide.svg",
          description: [
            "A responsive dashboard to track the MEXT scholarship application lifecycle and University of Tokyo CS admission requirements.",
            "Part of Bhuvan's North Star toward Science & Engineering in Japan (UTokyo).",
            "Built with TypeScript as a live web application.",
          ],
        },
        {
          id: 2,
          name: "Live App",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://mext-scholar-planner.ai.studio",
        },
        {
          id: 3,
          name: "GitHub Repo",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/bhuvan0x/MEXT-INFO-GUIDE",
        },
        {
          id: 4,
          name: "mext-guide-card.svg",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/github/card-mext-guide.svg",
          size: "4.8 KB",
          created: "Live Web App",
        },
      ],
    },

    // ▶ 03. Willed Chess
    {
      id: 103,
      name: "Willed Chess",
      icon: "/images/folder.png",
      kind: "folder",
      children: [
        {
          id: 1,
          name: "README.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "3D Chess with Living Piece Morale & AI Command Engine",
          image: "/images/github/card-willed-chess.svg",
          description: [
            "Willed Chess is an original chess experience where traditional chess meets a dynamic 'will' system.",
            "Command living pieces with unique personalities, morale, loyalty, fear, and behavior while facing intelligent AI opponents.",
            "Built with Three.js, WebGL, JavaScript, and custom game AI systems.",
          ],
        },
        {
          id: 2,
          name: "Play Live",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://willed-chess.netlify.app",
        },
        {
          id: 3,
          name: "GitHub Repo",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/bhuvan0x/Willed-Chess",
        },
        {
          id: 4,
          name: "willed-chess-card.svg",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/github/card-willed-chess.svg",
          size: "4.8 KB",
          created: "Pinned Build",
        },
      ],
    },

    // ▶ 04. Alya Primebook (Private R&D)
    {
      id: 104,
      name: "Alya Primebook",
      icon: "/images/folder.png",
      kind: "folder",
      children: [
        {
          id: 1,
          name: "Architecture.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "Project Stardust v1.9 — Flagship Local-First AI Companion",
          image: "/images/github/alya-primebook.svg",
          description: [
            "Alya Primebook (Project Stardust v1.9) is a flagship private R&D local-first AI companion engineered for constrained ARM64 hardware.",
            "01. Local AI + Voice: Qwen3 1.7B running via llama.cpp, multilingual Whisper.cpp speech recognition, Qwen3-TTS.cpp local voice synthesis, and deterministic routing before inference.",
            "02. Three Interfaces: Browser workspace with live studio controls, keyboard-driven Alya Prime TUI (Stardust), and optional Termux:GUI native Android shell — sharing a unified backend, memory & model lifecycle.",
            "03. Memory + Knowledge: SQLite chat sessions & rolling summaries, approved long-term memory, local FTS5 full-text document library, study coach, saved skills & daily briefing.",
            "04. Avatar + Scene Studio: 3D VRM avatar support in browser, lightweight 2D portrait fallback mode, scene lighting, camera & transform controls, and user-selectable presets.",
            "05. Engineering + Portability: Android/Termux & Linux platform adapters, optional Rust Core v1.1 task supervisor with bounded jobs (verified on Linux ARM64 with 71 Rust tests).",
            "06. Reliability + Privacy: Loopback-first local runtime architecture, session isolation, prompt-injection guards, scoped tools, and offline regression suite across all layers.",
          ],
        },
        {
          id: 2,
          name: "alya-primebook.svg",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/github/alya-primebook.svg",
          size: "13 KB",
          created: "Private R&D",
        },
      ],
    },

    // ▶ 05. AI-Nexus Radar
    {
      id: 105,
      name: "AI-Nexus Radar",
      icon: "/images/folder.png",
      kind: "folder",
      children: [
        {
          id: 1,
          name: "README.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "Reliability-First Web Extraction Workspace",
          image: "/images/github/card-ai-nexus.svg",
          description: [
            "Reliability-first web extraction workspace that catches schema drift and routes human-reviewed repair loops.",
            "Focused on data reliability, AI-assisted extraction pipelines, and JavaScript web tooling.",
          ],
        },
        {
          id: 2,
          name: "Live App",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://ai-nexus-radar.vercel.app",
        },
        {
          id: 3,
          name: "GitHub Repo",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/bhuvan0x/ai-nexus-radar",
        },
        {
          id: 4,
          name: "ai-nexus-card.svg",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/github/card-ai-nexus.svg",
          size: "5.0 KB",
          created: "Live Web App",
        },
      ],
    },

    // ▶ 06. Mouse Pulse
    {
      id: 106,
      name: "Mouse Pulse",
      icon: "/images/folder.png",
      kind: "folder",
      children: [
        {
          id: 1,
          name: "README.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "Client-Side Browser Mouse Diagnostics Lab",
          image: "/images/github/card-mouse-pulse.svg",
          description: [
            "Real-time mouse diagnostics — click latency, scroll, movement, polling rate estimation, and CPI/DPI calibration.",
            "100% client-side with zero data collected. Built with React, TypeScript, Vite, Chakra UI, and Framer Motion.",
          ],
        },
        {
          id: 2,
          name: "Live App",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://mousepulse-web-app-6fef.bolt.host",
        },
        {
          id: 3,
          name: "GitHub Repo",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/bhuvan0x/Mouse-Pulse",
        },
        {
          id: 4,
          name: "mouse-pulse-card.svg",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/github/card-mouse-pulse.svg",
          size: "5.2 KB",
          created: "Pinned Build",
        },
      ],
    },

    // ▶ 07. SlideForge AI
    {
      id: 107,
      name: "SlideForge AI",
      icon: "/images/folder.png",
      kind: "folder",
      children: [
        {
          id: 1,
          name: "README.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "Structured Slide-by-Slide Presentation Blueprint Planner",
          image: "/images/github/card-slideforge.svg",
          description: [
            "SlideForge AI turns a rough presentation topic and requirements into structured, slide-by-slide PPT content ideas.",
            "Get titles, key points, organization, and presentation flow instantly from a blank page.",
          ],
        },
        {
          id: 2,
          name: "Live App",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://slideforge-ai.netlify.app",
        },
        {
          id: 3,
          name: "GitHub Repo",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/bhuvan0x/SlideForge-AI",
        },
        {
          id: 4,
          name: "slideforge-card.svg",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/github/card-slideforge.svg",
          size: "4.9 KB",
          created: "Live Web App",
        },
      ],
    },

    // ▶ 08. Sharingan Terminal
    {
      id: 108,
      name: "Sharingan Terminal",
      icon: "/images/folder.png",
      kind: "folder",
      children: [
        {
          id: 1,
          name: "README.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "Procedural ANSI Terminal Art in Python",
          image: "/images/github/card-sharingan.svg",
          description: [
            "Sharingan Animation in Terminal is a procedural terminal-art project inspired by the visual evolution of the Uchiha clan's dōjutsu from Naruto.",
            "Rendered live inside the terminal using Python and ANSI true-colour sequences.",
          ],
        },
        {
          id: 2,
          name: "GitHub Repo",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/bhuvan0x/Sharingan-Animation-in-Terminal",
        },
        {
          id: 3,
          name: "sharingan-card.svg",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/github/card-sharingan.svg",
          size: "5.2 KB",
          created: "Pinned Build",
        },
      ],
    },

    // ▶ 09. Termux Debian & XFCE Lab
    {
      id: 109,
      name: "Termux XFCE Lab",
      icon: "/images/folder.png",
      kind: "folder",
      children: [
        {
          id: 1,
          name: "README.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "Lightweight Android Linux Desktop & Companion Tools",
          image: "/images/github/card-linux-suite.svg",
          description: [
            "A suite of Linux & Android desktop experiments including Termux Debian XFCE X11, WhiteSur Wallpaper Control Centre (Python), and a lightweight QML Gaming Clock for XFCE.",
            "Designed to run a sleek desktop environment directly on ARM64 Android hardware via Termux & Termux:X11.",
          ],
        },
        {
          id: 2,
          name: "Termux Debian XFCE",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/bhuvan0x/Termux-Debian-XFCE-X11",
        },
        {
          id: 3,
          name: "Wallpaper Control",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/bhuvan0x/WALLPAPER-CONTROL-CENTRE",
        },
        {
          id: 4,
          name: "QML Gaming Clock",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/bhuvan0x/Mordern_Gaming_Clock",
        },
        {
          id: 5,
          name: "linux-suite-card.svg",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/github/card-linux-suite.svg",
          size: "4.9 KB",
          created: "Linux & Android",
        },
      ],
    },
  ],
};

const ABOUT_LOCATION = {
  id: 2,
  type: "about",
  name: "About me",
  icon: "/icons/info.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "profile-hero.svg",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      imageUrl: "/images/github/profile-hero.svg",
      size: "15 KB",
      created: "GitHub Banner",
    },
    {
      id: 2,
      name: "operator-bento.svg",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      imageUrl: "/images/github/operator-bento.svg",
      size: "6.3 KB",
      created: "Operator Card",
    },
    {
      id: 3,
      name: "bhuvan-avatar.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      imageUrl: "/images/github/bhuvan-avatar.png",
      size: "37 KB",
      created: "GitHub Avatar",
    },
    {
      id: 4,
      name: "about-me.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      subtitle: "01. The Operator — Ideas into living systems.",
      image: "/images/github/bhuvan-avatar.png",
      description: [
        "Hey! I’m Bhuvan (bhuvan0x) — a student developer focused on local-first AI runtimes, interactive web software, and immersive computing.",
        "Focus: AI · VR / AR · Human–Computer Interaction.",
        "Mode: Learn → Experiment → Build. Long game: Next-generation immersive systems. North Star: Science & Engineering in Japan (UTokyo).",
        "My flagship private R&D project is Alya Primebook (Project Stardust v1.9) — a local-first AI companion engineered for constrained ARM64 hardware using Qwen3 1.7B, Whisper.cpp, Qwen3-TTS.cpp, Rust Core v1.1, SQLite FTS5, and a 3D VRM Scene Studio.",
        "Less talk. More iteration.",
      ],
    },
  ],
};

const RESUME_LOCATION = {
  id: 3,
  type: "resume",
  name: "Profile",
  icon: "/icons/file.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "Bhuvan0x_README.md",
      icon: "/images/pdf.png",
      kind: "file",
      fileType: "pdf",
    },
  ],
};

const TRASH_LOCATION = {
  id: 4,
  type: "trash",
  name: "Archive",
  icon: "/icons/trash.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "NeonFlux.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      subtitle: "Autonomous AI Creator System (ViCodathon Build)",
      description: [
        "NeonFlux is an autonomous AI creator system built to learn and compete in ViCodathon.",
        "Open-source web app with ongoing future iteration planned.",
        "Live deployment: https://autonomous-ai-neonflux.ai.studio",
        "Repository: https://github.com/bhuvan0x/NeonFlux---Autonomous-AI-Creator-System",
      ],
    },
    {
      id: 2,
      name: "Wallpaper Centre.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      subtitle: "WhiteSur Wallpaper Control Centre for XFCE Linux",
      description: [
        "A wallpaper control centre built in Python for XFCE Linux with WhiteSur settings.",
        "Repository: https://github.com/bhuvan0x/WALLPAPER-CONTROL-CENTRE",
      ],
    },
    {
      id: 3,
      name: "Gaming Clock.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      subtitle: "Lightweight QML Desktop Clock for XFCE",
      description: [
        "A lightweight gaming-style digital desktop clock built in QML for XFCE.",
        "Repository: https://github.com/bhuvan0x/Mordern_Gaming_Clock",
      ],
    },
    {
      id: 4,
      name: "build-constellation.svg",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      imageUrl: "/images/github/build-constellation.svg",
      size: "15 KB",
      created: "Orbital Map",
    },
    {
      id: 5,
      name: "toolbox-liquid.svg",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      imageUrl: "/images/github/toolbox-liquid.svg",
      size: "7.7 KB",
      created: "Tech Matrix",
    },
    {
      id: 6,
      name: "cta-all-repos.svg",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      imageUrl: "/images/github/cta-all-repos.svg",
      size: "2.4 KB",
      created: "Archive Banner",
    },
  ],
};

export const locations = {
  work: WORK_LOCATION,
  about: ABOUT_LOCATION,
  resume: RESUME_LOCATION,
  trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
  finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  safari: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  photos: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  txtfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  imgfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  trash: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG };