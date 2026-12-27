import React from 'react';
import WindowWrapper from '#hoc/WindowWrapper';
import useWindowStore from '#store/window';
import { Download, FileText, ExternalLink } from 'lucide-react';

const LIVE_DEPLOYMENTS = [
    { name: 'MEXT Planner', url: 'https://mext-scholar-planner.ai.studio' },
    { name: 'Willed Chess', url: 'https://willed-chess.netlify.app' },
    { name: 'SlideForge AI', url: 'https://slideforge-ai.netlify.app' },
    { name: 'AI-Nexus Radar', url: 'https://ai-nexus-radar.vercel.app' },
    { name: 'Mouse Pulse', url: 'https://mousepulse-web-app-6fef.bolt.host' },
    { name: 'NeonFlux', url: 'https://autonomous-ai-neonflux.ai.studio' },
];

const FEATURED_CARDS = [
    { name: 'Study Arc 2027', src: '/images/github/card-study-arc.svg', href: 'https://github.com/bhuvan0x/Study-Arc-2027-Examinations' },
    { name: 'MEXT Info Guide', src: '/images/github/card-mext-guide.svg', href: 'https://github.com/bhuvan0x/MEXT-INFO-GUIDE' },
    { name: 'Willed Chess', src: '/images/github/card-willed-chess.svg', href: 'https://github.com/bhuvan0x/Willed-Chess' },
    { name: 'AI-Nexus Radar', src: '/images/github/card-ai-nexus.svg', href: 'https://github.com/bhuvan0x/ai-nexus-radar' },
    { name: 'Mouse Pulse', src: '/images/github/card-mouse-pulse.svg', href: 'https://github.com/bhuvan0x/Mouse-Pulse' },
    { name: 'SlideForge AI', src: '/images/github/card-slideforge.svg', href: 'https://github.com/bhuvan0x/SlideForge-AI' },
    { name: 'Sharingan Terminal', src: '/images/github/card-sharingan.svg', href: 'https://github.com/bhuvan0x/Sharingan-Animation-in-Terminal' },
    { name: 'Termux Debian & XFCE Lab', src: '/images/github/card-linux-suite.svg', href: 'https://github.com/bhuvan0x/Termux-Debian-XFCE-X11' },
];

const Resume = () => {
    const { closeWindow } = useWindowStore();

    return (
        <div className="bg-[#070b16] h-full w-full flex flex-col font-inter select-none overflow-hidden rounded-xl text-slate-200">
            {/* MacOS Window Header */}
            <div id="window-header" className="window-header shrink-0">
                <div id="window-controls">
                    <button className="close" onClick={() => closeWindow("resume")} aria-label="Close Profile"></button>
                    <button className="minimize" aria-label="Minimize Profile"></button>
                    <button className="maximize" aria-label="Maximize Profile"></button>
                </div>

                <h2 className="flex items-center justify-center gap-2 text-[13px] font-semibold text-gray-700 tracking-tight">
                    <FileText size={14} className="text-gray-500" />
                    Bhuvan0x_README.md
                </h2>

                <div className="w-20 flex justify-end pr-2">
                    <a
                        href="/files/Bhuvan0x_Profile.md"
                        download="Bhuvan0x_Profile.md"
                        title="Download README Profile"
                        className="p-1.5 hover:bg-black/5 rounded-md transition-colors text-gray-500 hover:text-black"
                    >
                        <Download size={16} />
                    </a>
                </div>
            </div>

            {/* Scrollable GitHub Profile README Preview */}
            <div className="flex-1 w-full overflow-y-auto overflow-x-hidden bg-[#070b16] custom-scrollbar p-5 space-y-5 select-text">
                <img
                    src="/images/github/profile-hero.svg"
                    alt="Bhuvan0x — Ideas into living systems"
                    className="w-full rounded-xl"
                />

                <img
                    src="/images/github/operator-bento.svg"
                    alt="01. The Operator & Current Coordinates"
                    className="w-full rounded-xl"
                />

                <div className="space-y-3">
                    <div className="flex items-center justify-between px-1">
                        <h3 className="text-xs font-semibold uppercase tracking-widest text-violet-300">
                            02. Selected Builds
                        </h3>
                        <a
                            href="https://github.com/bhuvan0x?tab=repositories"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-teal-300 hover:underline flex items-center gap-1"
                        >
                            All Repositories <ExternalLink size={11} />
                        </a>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {FEATURED_CARDS.map((card) => (
                            <a
                                key={card.name}
                                href={card.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block rounded-xl overflow-hidden border border-slate-800/80 hover:border-violet-400/50 transition-colors"
                            >
                                <img src={card.src} alt={card.name} className="w-full block" />
                            </a>
                        ))}
                    </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3.5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
                    <span className="font-semibold text-slate-100">Live Deployments:</span>
                    {LIVE_DEPLOYMENTS.map((site) => (
                        <a
                            key={site.name}
                            href={site.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-teal-300 hover:text-teal-200 hover:underline"
                        >
                            {site.name} ↗
                        </a>
                    ))}
                </div>

                <img
                    src="/images/github/alya-primebook.svg"
                    alt="03. Alya Primebook — Project Stardust v1.9"
                    className="w-full rounded-xl"
                />

                <img
                    src="/images/github/toolbox-liquid.svg"
                    alt="04. Toolbox & Active Exploration"
                    className="w-full rounded-xl"
                />

                <img
                    src="/images/github/build-constellation.svg"
                    alt="05. Build Constellation"
                    className="w-full rounded-xl"
                />

                <img
                    src="/images/github/profile-footer.svg"
                    alt="Less talk. More iteration."
                    className="w-full rounded-xl"
                />
            </div>
        </div>
    );
};

const ResumeWindow = WindowWrapper(Resume, "resume");

export default ResumeWindow;