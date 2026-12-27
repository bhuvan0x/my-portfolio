import '@fontsource-variable/outfit';
import React, { useState, useRef, useEffect, useMemo } from 'react';
import WindowWrapper from '#hoc/WindowWrapper';
import useWindowStore from '#store/window';
import { ChevronLeft, ChevronRight, Share, LayoutGrid, List, RotateCw, Lock, BarChart2, Video, AudioLines, Globe, Clock, ExternalLink, Star, ChevronDown, ChevronRight as ChevronRightSm, Music, Search } from 'lucide-react';

import { SettingsIcon } from '@/components/ui/settings';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import useDebounce from '@/hooks/use-debounce';

// ─── FAQ Data with rich answer content (from bhuvan0x GitHub README) ──────
const allActionsSample = [
    {
        id: "1",
        label: "Who is Bhuvan0x?",
        icon: <Search className="h-4 w-4 text-[#4285F4]" />,
        description: "The Operator & Current Coordinates",
        short: "Q1",
        end: "Operator",
        answer: {
            featured: "Bhuvan (bhuvan0x) is a student developer focused on local-first AI runtimes, interactive web software, and immersive computing. Operating by the motto 'Ideas into living systems', his workflow follows Learn → Experiment → Build, aiming toward next-generation immersive systems and Science & Engineering in Japan (UTokyo).",
            steps: [
                { title: "Focus", desc: "AI systems, local-first computing, VR / AR spatial computing, and Human–Computer Interaction (HCI)." },
                { title: "Mode", desc: "Learn → Experiment → Build — rapid iteration across software, embedded Linux, and interactive web UI." },
                { title: "Long Game", desc: "Designing next-generation immersive systems that blend local AI intelligence with tactile interfaces." },
                { title: "North Star", desc: "Science & Engineering in Japan (University of Tokyo CS) via the MEXT scholarship pathway." },
                { title: "Philosophy", desc: "Less talk. More iteration. Build offline-capable software users actually own and control." },
            ],
            results: [
                { url: "github.com/bhuvan0x", title: "Bhuvan0x — GitHub Profile", desc: "Explore all public repositories, local-first AI experiments, and web software built by Bhuvan." },
                { url: "linkedin.com/in/bhuvan0x", title: "Bhuvan — LinkedIn", desc: "Connect with Bhuvan and follow his engineering journey toward AI systems and Japan." },
                { url: "github.com/bhuvan0x?tab=repositories", title: "Repositories — 12+ Open Builds", desc: "Browse pinned projects including Study Arc 2027, Willed Chess, Mouse Pulse, and Termux XFCE tools." },
            ]
        }
    },
    {
        id: "2",
        label: "What is Alya Primebook (Project Stardust v1.9)?",
        icon: <LayoutGrid className="h-4 w-4 text-[#EA4335]" />,
        description: "Local-First AI Companion on ARM64",
        short: "Q2",
        end: "Flagship R&D",
        answer: {
            featured: "Alya Primebook (Project Stardust v1.9) is Bhuvan's flagship private R&D project — a local-first AI companion engineered for constrained ARM64 hardware using Qwen3 1.7B, Whisper.cpp, Qwen3-TTS.cpp, Rust Core v1.1, SQLite FTS5, and a 3D VRM Scene Studio.",
            steps: [
                { title: "01 — Local AI + Voice", desc: "Qwen3 1.7B via llama.cpp, multilingual Whisper.cpp speech recognition, Qwen3-TTS.cpp synthesis, and deterministic routing before inference." },
                { title: "02 — Three Interfaces", desc: "Browser workspace with live studio controls, keyboard-driven Alya Prime TUI (Stardust), and optional Termux:GUI native Android shell sharing one backend." },
                { title: "03 — Memory + Knowledge", desc: "SQLite chat sessions & rolling summaries, approved long-term memory, local FTS5 full-text document library, study coach, and daily briefing." },
                { title: "04 — Avatar + Scene Studio", desc: "3D VRM avatar support in browser, lightweight 2D portrait fallback mode, scene lighting, camera & transform controls, and user presets." },
                { title: "05 — Engineering + Reliability", desc: "Optional Rust Core v1.1 task supervisor verified on Linux ARM64 with 71 Rust tests, loopback-first runtime, prompt-injection guards, and offline regression suite." },
            ],
            results: [
                { url: "github.com/bhuvan0x/bhuvan0x", title: "Alya Primebook Architecture Overview", desc: "Full system breakdown featured in Bhuvan0x's GitHub profile README." },
                { url: "github.com/ggml-org/llama.cpp", title: "llama.cpp — Local LLM Inference", desc: "Powers Qwen3 1.7B inference on constrained ARM64 hardware." },
                { url: "github.com/ggml-org/whisper.cpp", title: "whisper.cpp — Local Speech ASR", desc: "Multilingual on-device speech recognition integrated into Alya Primebook." },
            ]
        }
    },
    {
        id: "3",
        label: "What is your tech stack and toolbox?",
        icon: <BarChart2 className="h-4 w-4 text-[#FBBC05]" />,
        description: "Languages, Web, Systems & Local AI",
        short: "Q3",
        end: "Toolbox",
        answer: {
            featured: "Bhuvan builds from systems to frontend — spanning TypeScript, Python, C/C++, and Rust, paired with React, Three.js, Linux/XFCE, Termux, and edge local-AI audio/LLM pipelines like llama.cpp, Whisper.cpp, and Qwen3-TTS.cpp.",
            steps: [
                { title: "Languages", desc: "TypeScript, JavaScript, Python, C, C++, Rust, Bash / Shell, and QML." },
                { title: "Web & Systems", desc: "React, Vite, Tailwind CSS, Three.js, WebGL, PWA, Node.js, IndexedDB, SQLite, Linux / XFCE, Termux, and CMake." },
                { title: "Local AI & Audio", desc: "llama.cpp, Qwen3 Local LLMs, Whisper.cpp Speech ASR, Qwen3-TTS.cpp Synthesis, FTS5 Retrieval, and FFmpeg." },
                { title: "Edge ARM64 Pipelines", desc: "Engineered for constrained Android / Termux and Linux ARM64 devices with explicit process ownership and bounded jobs." },
                { title: "Exploring Next", desc: "AR / VR Spatial Computing, Human–Computer Interaction, Autonomous AI Agents, and Machine Learning with VRM 3D." },
            ],
            results: [
                { url: "github.com/bhuvan0x?tab=repositories", title: "All Open-Source Repositories", desc: "See TypeScript, Python, Shell, JavaScript, and QML builds across Bhuvan's GitHub." },
                { url: "threejs.org", title: "Three.js & WebGL", desc: "Used to build living 3D interactive worlds like Willed Chess." },
                { url: "rust-lang.org", title: "Rust Systems Programming", desc: "Used in Alya Primebook's Rust Core v1.1 task supervisor." },
            ]
        }
    },
    {
        id: "4",
        label: "Which projects have live deployments?",
        icon: <Video className="h-4 w-4 text-[#34A853]" />,
        description: "MEXT Planner, Willed Chess & More",
        short: "Q4",
        end: "Live Apps",
        answer: {
            featured: "Six of Bhuvan's web apps are deployed live: MEXT Scholar Planner, Willed Chess, SlideForge AI, AI-Nexus Radar, Mouse Pulse, and NeonFlux Autonomous AI Creator.",
            steps: [
                { title: "MEXT Planner", desc: "Responsive scholarship tracker for MEXT and UTokyo CS admission requirements (mext-scholar-planner.ai.studio)." },
                { title: "Willed Chess", desc: "3D chess where pieces carry morale, loyalty, fear, and living personalities (willed-chess.netlify.app)." },
                { title: "AI-Nexus Radar", desc: "Reliability-first web extraction workspace with schema drift repair (ai-nexus-radar.vercel.app)." },
                { title: "Mouse Pulse", desc: "Client-side mouse diagnostics lab for polling rate & CPI/DPI (mousepulse-web-app-6fef.bolt.host)." },
                { title: "SlideForge AI & NeonFlux", desc: "Presentation blueprint planner (slideforge-ai.netlify.app) and ViCodathon AI creator build (autonomous-ai-neonflux.ai.studio)." },
            ],
            results: [
                { url: "willed-chess.netlify.app", title: "Willed Chess — Play Live", desc: "Command living 3D chess pieces with morale, loyalty, and fear." },
                { url: "mext-scholar-planner.ai.studio", title: "MEXT Scholar Planner — Live App", desc: "Track MEXT scholarship milestones and UTokyo CS requirements." },
                { url: "ai-nexus-radar.vercel.app", title: "AI-Nexus Radar — Live App", desc: "Catch schema drift and route human-reviewed extraction repairs." },
            ]
        }
    },
    {
        id: "5",
        label: "How does Willed Chess work?",
        icon: <AudioLines className="h-4 w-4 text-[#4285F4]" />,
        description: "3D Chess & Living Piece Agency Engine",
        short: "Q5",
        end: "3D Game AI",
        answer: {
            featured: "Willed Chess is an original 3D chess experience where traditional rules meet a dynamic 'will' system — living pieces possess unique personalities, morale, loyalty, fear, and emergent behavior while facing intelligent AI opponents.",
            steps: [
                { title: "Living Piece Personalities", desc: "Every piece reacts dynamically to the tide of battle rather than acting as a passive token." },
                { title: "Morale, Loyalty & Fear", desc: "Moves carry psychological consequences beyond standard material trades." },
                { title: "3D WebGL Presentation", desc: "Crafted with Three.js and WebGL for an interactive, atmospheric board experience in the browser." },
                { title: "Command Engine", desc: "Balances traditional chess strategy with intelligent AI command decisions." },
                { title: "Instant Web Play", desc: "Deployed live on Netlify with zero installs required." },
            ],
            results: [
                { url: "willed-chess.netlify.app", title: "Launch Willed Chess", desc: "Play directly in your browser on Netlify." },
                { url: "github.com/bhuvan0x/Willed-Chess", title: "Willed-Chess Source Repository", desc: "Explore the project overview, topics, and codebase on GitHub." },
            ]
        }
    },
    {
        id: "6",
        label: "What is Study Arc 2027?",
        icon: <Music className="h-4 w-4 text-[#EA4335]" />,
        description: "Offline CBSE 2027 Study Hub & PWA",
        short: "Q6",
        end: "Local-First",
        answer: {
            featured: "Study Arc 2027 is a sleek, 100% offline CBSE 2027 study hub, Pomodoro focus timer, and daily discipline workspace. It runs completely locally in IndexedDB with zero logins required.",
            steps: [
                { title: "Live Exam Countdowns", desc: "Tracks CBSE 2027 board countdowns and preparation gaps." },
                { title: "NCERT Subject Customization", desc: "Supports Class 9–12 NCERT subjects tailored to your own study plan." },
                { title: "24/7 Lofi Radio & Ambient Audio", desc: "Built-in Lofi Girl live radio and ambient focus soundscapes paired with a Pomodoro timer." },
                { title: "Flashcard Mind-Maps", desc: "Visual mind-mapping and active recall flashcards integrated directly into the hub." },
                { title: "True Data Ownership", desc: "All study data stays locally in IndexedDB as a local-first PWA." },
            ],
            results: [
                { url: "github.com/bhuvan0x/Study-Arc-2027-Examinations", title: "Study-Arc-2027-Examinations — GitHub", desc: "Full TypeScript, React, Vite, Tailwind CSS & IndexedDB PWA repository." },
            ]
        }
    },
    {
        id: "7",
        label: "What is the Termux Debian & XFCE Lab?",
        icon: <Star className="h-4 w-4 text-[#FBBC05]" />,
        description: "Android Linux Desktop & QML Tools",
        short: "Q7",
        end: "Linux Lab",
        answer: {
            featured: "A collection of lightweight Linux and Android desktop experiments bringing a sleek XFCE X11 desktop straight to ARM64 Android devices via Termux, paired with custom WhiteSur and QML desktop tools.",
            steps: [
                { title: "Termux Debian XFCE X11", desc: "Lightweight Linux desktop setup for Android powered by Termux & Termux:X11." },
                { title: "WhiteSur Wallpaper Control Centre", desc: "Python-based wallpaper control centre built for XFCE Linux with WhiteSur settings." },
                { title: "Modern Gaming Clock", desc: "A lightweight gaming-style digital desktop clock built in QML for XFCE." },
                { title: "Sharingan Terminal", desc: "Bonus terminal craft: procedural anime eye evolution rendered live in Python ANSI true-colour." },
            ],
            results: [
                { url: "github.com/bhuvan0x/Termux-Debian-XFCE-X11", title: "Termux-Debian-XFCE-X11 — GitHub", desc: "Android Linux desktop setup guide and shell scripts." },
                { url: "github.com/bhuvan0x/WALLPAPER-CONTROL-CENTRE", title: "WALLPAPER-CONTROL-CENTRE — GitHub", desc: "Python control centre for XFCE WhiteSur wallpapers." },
                { url: "github.com/bhuvan0x/Mordern_Gaming_Clock", title: "Mordern_Gaming_Clock — GitHub", desc: "QML gaming-style digital desktop clock for XFCE." },
            ]
        }
    },
];

// ─── Google Search Results Page Component ──────────────────────────────────
const SearchResultsPage = ({ action, onBack, onNavigate }) => {
    const [activeTab, setActiveTab] = useState('all');
    const [showAllSteps, setShowAllSteps] = useState(false);
    const [showAllQuestions, setShowAllQuestions] = useState(false);
    const tabs = ['All', 'Images', 'News', 'Videos', 'Shopping', 'More'];

    // Reset expanded state whenever navigating to a new question
    useEffect(() => {
        setShowAllSteps(false);
        setShowAllQuestions(false);
    }, [action.id]);

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
            className="h-full flex flex-col overflow-hidden bg-white"
        >
            {/* Google SERP Header */}
            <div className="border-b border-gray-200 bg-white shrink-0">
                {/* Row 1: Logo + Search Bar */}
                <div className="flex items-center gap-4 px-6 pt-3 pb-3">
                    <div className="shrink-0">
                        <span className="text-[22px] font-medium tracking-tight flex items-center leading-none">
                            <span className="text-[#4285F4]">G</span>
                            <span className="text-[#EA4335]">o</span>
                            <span className="text-[#FBBC05]">o</span>
                            <span className="text-[#4285F4]">g</span>
                            <span className="text-[#34A853]">l</span>
                            <span className="text-[#EA4335]">e</span>
                        </span>
                    </div>

                    <div
                        id="serp-search-box"
                        className="flex items-center gap-2 flex-1 max-w-[600px] h-[44px] bg-white border-2 border-[#dfe1e5] rounded-[22px] px-4 hover:shadow-[0_2px_8px_rgba(0,0,0,0.1)] hover:border-gray-300 transition-all cursor-pointer"
                        onClick={onBack}
                    >
                        <Search size={16} className="text-[#4285F4] shrink-0" />
                        <span className="text-[15px] text-[#202124] font-mona truncate">{action.label}</span>
                        <div className="ml-auto flex items-center gap-2 shrink-0">
                            <div className="w-px h-5 bg-gray-200" />
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                                <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" fill="#4285F4"/>
                                <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" fill="#34A853"/>
                            </svg>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 ml-2 shrink-0">
                        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors text-[#70757a]" title="Settings">
                            <SettingsIcon size={20} />
                        </button>
                        <button className="w-8 h-8 rounded-full shadow-sm hover:brightness-110 transition-all shrink-0 overflow-hidden flex items-center justify-center bg-gray-100">
                            <img src="/images/github/bhuvan-avatar.png" alt="Bhuvan0x" className="w-full h-full object-cover" />
                        </button>
                    </div>
                </div>

                {/* Row 2: Tabs */}
                <div className="flex items-end gap-0 pl-[108px]">
                    {tabs.map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab.toLowerCase())}
                            className={`px-4 py-2 text-[13px] border-b-[3px] transition-colors whitespace-nowrap ${
                                activeTab === tab.toLowerCase()
                                    ? 'text-[#1a73e8] border-[#1a73e8] font-medium'
                                    : 'text-[#70757a] border-transparent hover:text-[#202124] hover:border-gray-300'
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {/* Results Body */}
            <div className="flex-1 overflow-y-auto bg-white">
                <div className="max-w-[700px] mx-auto px-6 py-4">

                    {/* Stats */}
                    <p className="text-[13px] text-[#70757a] mb-4 font-bricolage">
                        About 4,21,000 results (0.38 seconds)
                    </p>

                    {/* AI Overview */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1, duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                        className="mb-6 border-2 border-[#e8eaed] rounded-2xl overflow-hidden"
                    >
                        <div className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#e8f0fe] to-[#fce8e6] border-b border-[#e8eaed]">
                            <div className="flex gap-0.5">
                                <div className="w-1.5 h-1.5 rounded-full bg-[#4285F4]" />
                                <div className="w-1.5 h-1.5 rounded-full bg-[#EA4335]" />
                                <div className="w-1.5 h-1.5 rounded-full bg-[#FBBC05]" />
                                <div className="w-1.5 h-1.5 rounded-full bg-[#34A853]" />
                            </div>
                            <span className="text-[12px] font-semibold text-[#444746] font-bricolage tracking-wide uppercase">AI Overview</span>
                        </div>

                        <div className="p-4 bg-white">
                            <p className="text-[14px] text-[#202124] leading-[1.7] font-mona">
                                {action.answer.featured}
                            </p>

                            <div className="mt-4 space-y-2.5">
                                {action.answer.steps.slice(0, 2).map((step, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -8 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.2 + i * 0.07, duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                                        className="flex gap-3"
                                    >
                                        <div className="w-5 h-5 rounded-full bg-[#e8f0fe] flex items-center justify-center shrink-0 mt-0.5">
                                            <span className="text-[10px] font-bold text-[#1a73e8] font-bricolage">{i + 1}</span>
                                        </div>
                                        <div>
                                            <span className="text-[13px] font-semibold text-[#202124] font-mona">{step.title} </span>
                                            <span className="text-[13px] text-[#444746] font-mona leading-[1.6]">— {step.desc}</span>
                                        </div>
                                    </motion.div>
                                ))}

                                {/* Expanded steps */}
                                <AnimatePresence>
                                    {showAllSteps && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: "auto" }}
                                            exit={{ opacity: 0, height: 0 }}
                                            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                                            className="overflow-hidden space-y-2.5"
                                        >
                                            {action.answer.steps.slice(2).map((step, i) => (
                                                <motion.div
                                                    key={i + 2}
                                                    initial={{ opacity: 0, x: -8 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: i * 0.07, duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                                                    className="flex gap-3"
                                                >
                                                    <div className="w-5 h-5 rounded-full bg-[#e8f0fe] flex items-center justify-center shrink-0 mt-0.5">
                                                        <span className="text-[10px] font-bold text-[#1a73e8] font-bricolage">{i + 3}</span>
                                                    </div>
                                                    <div>
                                                        <span className="text-[13px] font-semibold text-[#202124] font-mona">{step.title} </span>
                                                        <span className="text-[13px] text-[#444746] font-mona leading-[1.6]">— {step.desc}</span>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            <button
                                onClick={() => setShowAllSteps(prev => !prev)}
                                className="mt-3 flex items-center gap-1.5 text-[13px] text-[#1a73e8] font-medium font-bricolage hover:underline"
                            >
                                <motion.div
                                    animate={{ rotate: showAllSteps ? 180 : 0 }}
                                    transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                                >
                                    <ChevronDown size={14} />
                                </motion.div>
                                {showAllSteps ? "Show less" : `Show ${action.answer.steps.length - 2} more`}
                            </button>
                        </div>
                    </motion.div>

                    {/* Organic Results */}
                    <div className="space-y-6">
                        {action.answer.results.map((result, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + i * 0.1, duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                                className="group cursor-pointer"
                            >
                                <div className="flex items-center gap-2 mb-1">
                                    <div className="w-5 h-5 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center">
                                        <Globe size={10} className="text-gray-500" />
                                    </div>
                                    <span className="text-[12px] text-[#202124] font-bricolage">{result.url}</span>
                                    <ChevronDown size={12} className="text-[#70757a]" />
                                </div>
                                <h3 className="text-[19px] text-[#1a0dab] font-mona group-hover:underline leading-[1.3] mb-1">
                                    {result.title}
                                </h3>
                                <p className="text-[14px] text-[#444746] font-bricolage leading-[1.6]">
                                    <span className="text-[#70757a] text-[12px]">
                                        {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })} — 
                                    </span>
                                    {' '}{result.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                    {/* People Also Ask — now fully navigable */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.7, duration: 0.4 }}
                        className="mt-8 border-t border-gray-200 pt-6"
                    >
                        <h4 className="text-[16px] font-medium text-[#202124] font-mona mb-4">People also ask</h4>
                        <div className="space-y-2">
                            {/* Always visible — first 4 */}
                            {allActionsSample.slice(0, 4).map((related, i) => {
                                const isCurrent = related.id === action.id;
                                return (
                                    <motion.div
                                        key={related.id}
                                        initial={{ opacity: 0, y: 6 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.75 + i * 0.06, duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                                        onClick={() => !isCurrent && onNavigate(related)}
                                        className={`group flex items-center justify-between p-3.5 border-2 rounded-lg transition-all ${
                                            isCurrent
                                                ? 'border-[#c5d2f7] bg-[#f0f6ff] cursor-default'
                                                : 'border-gray-200 hover:bg-[#f8f9ff] hover:border-[#c5d2f7] cursor-pointer'
                                        }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-6 h-6 rounded-full bg-[#e8f0fe] flex items-center justify-center shrink-0">
                                                {related.icon}
                                            </div>
                                            <span className={`text-[14px] font-mona transition-colors ${isCurrent ? 'text-[#1a73e8]' : 'text-[#202124] group-hover:text-[#1a73e8]'}`}>
                                                {related.label}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2 shrink-0">
                                            <span className="text-[11px] text-[#70757a] font-bricolage">{related.end}</span>
                                            {isCurrent
                                                ? <div className="w-1.5 h-1.5 rounded-full bg-[#1a73e8] opacity-60" />
                                                : <ChevronRightSm size={14} className="text-[#70757a] group-hover:text-[#1a73e8] transition-colors" />
                                            }
                                        </div>
                                    </motion.div>
                                );
                            })}

                            {/* Remaining questions — animated expand */}
                            <AnimatePresence>
                                {showAllQuestions && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
                                        className="overflow-hidden space-y-2"
                                    >
                                        {allActionsSample.slice(4).map((related, i) => {
                                            const isCurrent = related.id === action.id;
                                            return (
                                                <motion.div
                                                    key={related.id}
                                                    initial={{ opacity: 0, y: 6 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: i * 0.08, duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                                                    onClick={() => !isCurrent && onNavigate(related)}
                                                    className={`group flex items-center justify-between p-3.5 border-2 rounded-lg transition-all ${
                                                        isCurrent
                                                            ? 'border-[#c5d2f7] bg-[#f0f6ff] cursor-default'
                                                            : 'border-gray-200 hover:bg-[#f8f9ff] hover:border-[#c5d2f7] cursor-pointer'
                                                    }`}
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-6 h-6 rounded-full bg-[#e8f0fe] flex items-center justify-center shrink-0">
                                                            {related.icon}
                                                        </div>
                                                        <span className={`text-[14px] font-mona transition-colors ${isCurrent ? 'text-[#1a73e8]' : 'text-[#202124] group-hover:text-[#1a73e8]'}`}>
                                                            {related.label}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-2 shrink-0">
                                                        <span className="text-[11px] text-[#70757a] font-bricolage">{related.end}</span>
                                                        {isCurrent
                                                            ? <div className="w-1.5 h-1.5 rounded-full bg-[#1a73e8] opacity-60" />
                                                            : <ChevronRightSm size={14} className="text-[#70757a] group-hover:text-[#1a73e8] transition-colors" />
                                                        }
                                                    </div>
                                                </motion.div>
                                            );
                                        })}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Show more / less toggle */}
                            <motion.button
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1.0 }}
                                onClick={() => setShowAllQuestions(prev => !prev)}
                                className="w-full mt-1 flex items-center justify-center gap-2 py-2.5 text-[13px] text-[#1a73e8] font-medium font-bricolage hover:bg-[#f0f4ff] rounded-lg border-2 border-dashed border-[#c5d2f7] hover:border-[#1a73e8] transition-all"
                            >
                                <motion.div
                                    animate={{ rotate: showAllQuestions ? 180 : 0 }}
                                    transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                                >
                                    <ChevronDown size={14} />
                                </motion.div>
                                {showAllQuestions ? "Show fewer questions" : `Show ${allActionsSample.length - 4} more questions`}
                            </motion.button>
                        </div>
                    </motion.div>

                    <div className="h-8" />
                </div>
            </div>
        </motion.div>
    );
};

// ─── Main Component ─────────────────────────────────────────────────────────
const SafariWindow = () => {
    const closeWindow = useWindowStore((state) => state.closeWindow);
    
    const contentRef = useRef(null);
    const listRef = useRef(null);
    const [query, setQuery] = useState("");
    const [isFocused, setIsFocused] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);
    const [currentPage, setCurrentPage] = useState(null); // null = home, action obj = results
    const debouncedQuery = useDebounce(query, 150);

    const filteredActions = useMemo(() => {
        if (!debouncedQuery) return allActionsSample;
        const q = debouncedQuery.toLowerCase().trim();
        return allActionsSample.filter(a =>
            `${a.label} ${a.description || ""}`.toLowerCase().includes(q)
        );
    }, [debouncedQuery]);

    const handleSelect = (action) => {
        setIsFocused(false);
        setQuery("");
        setCurrentPage(action);
        // Update address bar
        gsap.to("#serp-address", { opacity: 1, duration: 0.3 });
    };

    const handleBack = () => {
        setCurrentPage(null);
        setActiveIndex(-1);
    };

    const handleKeyDown = (e) => {
        if (!isFocused) return;
        switch (e.key) {
            case "ArrowDown":
                e.preventDefault();
                setActiveIndex(prev => {
                    const next = prev < filteredActions.length - 1 ? prev + 1 : 0;
                    setTimeout(() => {
                        const el = listRef.current?.children[next];
                        el?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
                    }, 0);
                    return next;
                });
                break;
            case "ArrowUp":
                e.preventDefault();
                setActiveIndex(prev => {
                    const next = prev > 0 ? prev - 1 : filteredActions.length - 1;
                    setTimeout(() => {
                        const el = listRef.current?.children[next];
                        el?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
                    }, 0);
                    return next;
                });
                break;
            case "Enter":
                if (activeIndex >= 0 && filteredActions[activeIndex]) {
                    handleSelect(filteredActions[activeIndex]);
                } else if (query) {
                    const match = allActionsSample.find(a => a.label.toLowerCase().includes(query.toLowerCase()));
                    if (match) handleSelect(match);
                }
                break;
            case "Escape":
                setIsFocused(false);
                break;
        }
    };

    // Dynamic Placeholder Logic
    const [placeholderIndex, setPlaceholderIndex] = useState(0);
    const [placeholderText, setPlaceholderText] = useState(allActionsSample[0].label);

    useEffect(() => {
        const interval = setInterval(() => {
            setPlaceholderIndex(prev => (prev + 1) % allActionsSample.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        setPlaceholderText(allActionsSample[placeholderIndex].label);
    }, [placeholderIndex]);

    // Header States
    const [copied, setCopied] = useState(false);
    const [isRefreshing, setIsRefreshing] = useState(false);

    const handleShare = () => {
        navigator.clipboard.writeText("https://github.com/bhuvan0x");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleRefresh = () => {
        if (isRefreshing) return;
        setIsRefreshing(true);
        gsap.to(contentRef.current, {
            opacity: 0.5, filter: "blur(4px)", y: 5, duration: 0.3, ease: "power2.out",
            onComplete: () => {
                setTimeout(() => {
                    gsap.to(contentRef.current, {
                        opacity: 1, filter: "blur(0px)", y: 0, duration: 0.4,
                        ease: "power3.out", onComplete: () => setIsRefreshing(false)
                    });
                }, 500);
            }
        });
    };

    return (
        <div className="bg-white h-full flex flex-col font-mona select-none overflow-hidden rounded-xl shadow-2xl border border-white/20">
            {/* Safari Chrome / Toolbar */}
            <div id="window-header" className="window-header h-[52px] bg-[#f6f6f6]/95 backdrop-blur-md border-b border-gray-200/60 flex items-center px-4 gap-2 shrink-0 z-20">
                {/* Traffic Lights */}
                <div id="window-controls" className="flex gap-2 min-w-[70px]">
                    <button className="close" onClick={() => closeWindow("safari")} aria-label="Close Safari" />
                    <button className="minimize" aria-label="Minimize Safari" />
                    <button className="maximize" aria-label="Maximize Safari" />
                </div>

                {/* Navigation */}
                <div className="hidden sm:flex items-center gap-3 text-gray-500 ml-2">
                    <button
                        onClick={currentPage ? handleBack : undefined}
                        className={`transition-all ${currentPage ? 'text-[#5A5A5C] hover:opacity-70 cursor-pointer' : 'text-[#B0B0B2] cursor-not-allowed'}`}
                        aria-label="Go Back"
                    >
                        <ChevronLeft size={20} strokeWidth={1.5} />
                    </button>
                    <button className="transition-all text-[#B0B0B2] cursor-not-allowed" aria-label="Go Forward">
                        <ChevronRight size={20} strokeWidth={1.5} />
                    </button>
                </div>

                {/* Address Bar */}
                <div
                    onClick={handleShare}
                    className="flex-1 max-w-[400px] md:max-w-xl mx-auto h-7 bg-white/80 border border-gray-200/50 rounded-md shadow-sm flex items-center justify-between px-2.5 overflow-hidden cursor-pointer hover:bg-white transition-colors group relative"
                >
                    <div className="w-4" />
                    <div className="flex items-center gap-1.5 opacity-60 group-hover:opacity-80 transition-opacity">
                        <Lock size={12} className="text-gray-500" />
                        <span className="text-[12px] font-medium text-gray-600 tracking-tight truncate">
                            {currentPage ? `google.com/search?q=${encodeURIComponent(currentPage.label)}` : 'google.com'}
                        </span>
                    </div>
                    <button
                        onClick={e => { e.stopPropagation(); handleRefresh(); }}
                        className="p-1 hover:bg-gray-100 rounded-md text-gray-400 hover:text-gray-700 transition-colors"
                        aria-label="Refresh Page"
                    >
                        <RotateCw size={12} strokeWidth={2.5} className={isRefreshing ? 'animate-spin text-blue-500' : ''} />
                    </button>
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-1 text-gray-500 min-w-[70px] justify-end relative">
                    <button onClick={handleShare} className="p-1.5 hidden xs:block hover:bg-gray-200 rounded-md transition-colors" aria-label="Share">
                        <Share size={15} strokeWidth={2} />
                    </button>
                    <AnimatePresence>
                        {copied && (
                            <motion.div
                                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.9 }}
                                className="absolute top-10 right-0 bg-white shadow-xl border border-gray-200 rounded-lg p-2 text-xs text-black whitespace-nowrap z-50 pointer-events-none"
                            >
                                Link copied!
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex overflow-hidden bg-white">
                <div
                    ref={contentRef}
                    className={`flex-1 overflow-hidden relative flex flex-col transition-all duration-300 ${isRefreshing ? 'opacity-40 grayscale-[0.2] pointer-events-none' : ''}`}
                >
                    <AnimatePresence mode="wait">
                        {currentPage ? (
                            <SearchResultsPage key={currentPage.id} action={currentPage} onBack={handleBack} onNavigate={handleSelect} />
                        ) : (
                            <motion.div
                                key="homepage"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                                className="flex-1 overflow-auto flex flex-col [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                            >
                                {/* Top Nav */}
                                <div className="absolute top-0 right-0 p-4 flex items-center gap-4 text-[13px] text-gray-700 z-10">
                                    <a href="https://gmail.com" target="_blank" className="hover:underline cursor-pointer">Gmail</a>
                                    <a href="https://google.com/imghp" target="_blank" className="hover:underline cursor-pointer">Images</a>
                                    <button className="p-2 hover:bg-gray-100 rounded-full transition-colors" title="Google apps">
                                        <LayoutGrid size={18} className="text-gray-500" />
                                    </button>
                                    <button className="w-8 h-8 rounded-full shadow-sm hover:brightness-110 transition-all overflow-hidden flex items-center justify-center bg-gray-100">
                                        <img src="/images/github/bhuvan-avatar.png" alt="Bhuvan0x" className="w-full h-full object-cover" />
                                    </button>
                                </div>

                                {/* Center Content */}
                                <motion.div className="flex-1 flex flex-col items-center justify-center -mt-12 scale-[0.85] sm:scale-100">
                                    {/* Logo */}
                                    <motion.div 
                                        initial={{ opacity: 0, y: 10 }} 
                                        animate={{ opacity: 1, y: 0 }} 
                                        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                                        className="mb-8 select-none"
                                    >
                                        <h1 className="text-[72px] sm:text-[92px] font-medium tracking-tight flex items-center">
                                            <span className="text-[#4285F4]">G</span>
                                            <span className="text-[#EA4335]">o</span>
                                            <span className="text-[#FBBC05]">o</span>
                                            <span className="text-[#4285F4]">g</span>
                                            <span className="text-[#34A853]">l</span>
                                            <span className="text-[#EA4335]">e</span>
                                        </h1>
                                    </motion.div>

                                    {/* Search Box */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1, duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                                        className="w-full max-w-[584px] px-4 group relative z-50"
                                    >
                                        <div
                                            id="google-search-box"
                                            className="flex flex-col w-full bg-white border-2 border-[#dfe1e5] shadow-[0_1px_4px_rgba(0,0,0,0.08)] rounded-[24px] overflow-hidden"
                                        >
                                            <div className="flex items-center min-h-[46px] px-4.5">
                                                <div className="flex items-center justify-center p-3 text-[#9aa0a6] transition-colors group-focus-within:text-[#4285F4]">
                                                    <Search size={20} />
                                                </div>
                                                <div className="flex-1 relative flex items-center min-h-[46px]">
                                                    <input
                                                        type="text"
                                                        value={query}
                                                        onChange={e => setQuery(e.target.value)}
                                                        onFocus={() => {
                                                            setIsFocused(true);
                                                            gsap.to("#google-search-box", { boxShadow: "0 2px 8px rgba(0,0,0,0.12)", borderColor: "transparent", duration: 0.8, ease: "power3.inOut" });
                                                        }}
                                                        onBlur={() => {
                                                            setIsFocused(false);
                                                            gsap.to("#google-search-box", { boxShadow: "0 1px 4px rgba(0,0,0,0.08)", borderColor: "#dfe1e5", duration: 0.8, ease: "power3.inOut" });
                                                        }}
                                                        onKeyDown={handleKeyDown}
                                                        className="flex-1 w-full bg-transparent border-none outline-none text-[#202124] text-[16px] py-2 px-1 autofill:bg-transparent focus:ring-0 z-10"
                                                        autoComplete="off"
                                                    />
                                                    {/* Animated Placeholder */}
                                                    {!query && (
                                                        <div className="absolute left-1 pointer-events-none flex items-center h-full overflow-hidden w-full">
                                                            <AnimatePresence mode="wait">
                                                                <motion.span
                                                                    key={placeholderText}
                                                                    initial={{ y: 20, opacity: 0 }}
                                                                    animate={{ y: 0, opacity: 0.5 }}
                                                                    exit={{ y: -20, opacity: 0 }}
                                                                    transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                                                                    className="text-[#70757a] text-[16px] whitespace-nowrap"
                                                                >
                                                                    {placeholderText}
                                                                </motion.span>
                                                            </AnimatePresence>
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="flex items-center gap-3 pr-2 opacity-80">
                                                    <button className="p-1 hover:bg-gray-100 rounded-full transition-colors" title="Search by voice">
                                                        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                                                            <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" fill="#4285F4"/>
                                                            <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" fill="#34A853"/>
                                                        </svg>
                                                    </button>
                                                    <button className="p-1 hover:bg-gray-100 rounded-full transition-colors" title="Search by image">
                                                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                                                            <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" fill="#FBBC05"/>
                                                        </svg>
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Dropdown */}
                                            <AnimatePresence mode="popLayout">
                                                {isFocused && (
                                                    <motion.div
                                                        key="suggestions"
                                                        initial={{ opacity: 0, height: 0 }}
                                                        animate={{ opacity: 1, height: "auto" }}
                                                        exit={{ opacity: 0, height: 0 }}
                                                        transition={{ 
                                                            duration: 0.8,
                                                            ease: [0.23, 1, 0.32, 1] 
                                                        }}
                                                        className="overflow-hidden border-t border-gray-200/50 pb-3"
                                                    >
                                                        <ul ref={listRef} className="py-2 max-h-[268px] overflow-y-auto scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                                                            {filteredActions.length > 0 ? (
                                                                filteredActions.map((action, idx) => (
                                                                    <li
                                                                        key={action.id}
                                                                        onMouseDown={() => handleSelect(action)}
                                                                        className={`flex items-center justify-between px-5 py-2 cursor-pointer transition-colors ${activeIndex === idx ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
                                                                    >
                                                                        <div className="flex items-center gap-4">
                                                                            <div className="w-5 flex items-center justify-center text-gray-400">{action.icon}</div>
                                                                            <div className="flex flex-col">
                                                                                <span className="text-[15px] text-[#202124] font-mona font-medium">{action.label}</span>
                                                                                {action.description && <span className="text-[12px] text-gray-500 font-bricolage">{action.description}</span>}
                                                                            </div>
                                                                        </div>
                                                                        <div className="flex items-center gap-3">
                                                                            {action.short && <span className="text-[11px] text-[#70757a] font-bricolage font-semibold bg-gray-100 px-1.5 py-0.5 rounded-sm">{action.short}</span>}
                                                                            {action.end && <span className="text-[11px] text-[#70757a] font-bricolage">{action.end}</span>}
                                                                        </div>
                                                                    </li>
                                                                ))
                                                            ) : (
                                                                <div className="px-5 py-4 text-[#70757a] text-[14px]">No results for "{query}"</div>
                                                            )}
                                                        </ul>
                                                        <div className="px-5 mt-2 flex items-center justify-between text-[11px] text-[#70757a] opacity-80 font-medium">
                                                            <span className="font-mona tracking-tighter uppercase">Developer FAQ</span>
                                                            <div className="flex gap-4">
                                                                <span>↑↓ navigate</span>
                                                                <span>↵ select</span>
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    </motion.div>

                                    {/* Buttons */}
                                    <motion.div 
                                        initial={{ opacity: 0, y: 10 }} 
                                        animate={{ opacity: 1, y: 0 }} 
                                        transition={{ delay: 0.2, duration: 0.4, ease: [0.23, 1, 0.32, 1] }} 
                                        className="flex items-center gap-3 pt-7"
                                    >
                                        <button className="px-4 py-2 bg-[#f8f9fa] border border-[#f8f9fa] hover:border-[#dadce0] hover:shadow-sm rounded-md text-[14px] text-[#3c4043] transition-all">
                                            Google Search
                                        </button>
                                        <button className="px-4 py-2 bg-[#f8f9fa] border border-[#f8f9fa] hover:border-[#dadce0] hover:shadow-sm rounded-md text-[14px] text-[#3c4043] transition-all">
                                            I'm Feeling Lucky
                                        </button>
                                    </motion.div>

                                    {/* Language */}
                                    <motion.div 
                                        initial={{ opacity: 0, y: 10 }} 
                                        animate={{ opacity: 1, y: 0 }} 
                                        transition={{ delay: 0.3, duration: 0.4, ease: [0.23, 1, 0.32, 1] }} 
                                        className="mt-6 text-[13px] text-[#4d5156]"
                                    >
                                        Google offered in:
                                        <span className="text-[#1a0dab] hover:underline cursor-pointer px-1">हिन्दी</span>
                                        <span className="text-[#1a0dab] hover:underline cursor-pointer px-1">বাংলা</span>
                                        <span className="text-[#1a0dab] hover:underline cursor-pointer px-1">తెలుగు</span>
                                        <span className="text-[#1a0dab] hover:underline cursor-pointer px-1">मराठी</span>
                                    </motion.div>
                                </motion.div>

                                {/* Footer */}
                                <div className="bg-[#f2f2f2] text-gray-500 text-[14px] shrink-0">
                                    <div className="px-8 py-3 border-b border-gray-300 font-medium">India</div>
                                    <div className="px-8 py-3 flex flex-wrap justify-center sm:justify-between items-center gap-y-4">
                                        <div className="flex gap-6">
                                            <a href="https://about.google/" target="_blank" className="hover:underline">About</a>
                                            <a href="https://ads.google.com/" target="_blank" className="hover:underline">Advertising</a>
                                            <a href="https://www.google.com/services/" target="_blank" className="hover:underline">Business</a>
                                            <a href="https://google.com/search/howsearchworks" target="_blank" className="hover:underline">How Search works</a>
                                        </div>
                                        <div className="flex gap-6">
                                            <a href="https://google.com/intl/en/policies/privacy/" target="_blank" className="hover:underline">Privacy</a>
                                            <a href="https://google.com/intl/en/policies/terms/" target="_blank" className="hover:underline">Terms</a>
                                            <a href="#" className="hover:underline">Settings</a>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

const WrappedSafari = WindowWrapper(SafariWindow, "safari");
export default WrappedSafari;
