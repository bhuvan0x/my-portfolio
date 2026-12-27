import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import WindowWrapper from '#hoc/WindowWrapper';
import { photosLinks, gallery, projects } from '#constants';
import useWindowStore from '#store/window';
import { motion, AnimatePresence } from 'framer-motion';
// import gsap from 'gsap'; 
import { 
  Mail,
  ChevronLeft,
  ChevronRight,
  Share,
  Plus,
  LayoutGrid,
  List,
  MoreHorizontal,
  Tag
} from 'lucide-react';
import { SearchIcon } from '@/components/ui/search';
import { HeartIcon as Heart } from '../components/ui/heart';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";

const TAG_COLORS = [null, '#ff6b6b', '#ffb347', '#ffd93d', '#6bcb77', '#4d96ff', '#c77dff'];

const ImageWithLoader = ({ src, className, alt, showText = false, spinnerSize = "h-6 w-6" }) => {
    const [loaded, setLoaded] = useState(false);
    const [error, setError] = useState(false);

    return (
        <div className="relative w-full h-full flex items-center justify-center bg-gray-50/30">
            {!loaded && !error && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/40 backdrop-blur-[2px] z-10 transition-all duration-300">
                    <div className={`animate-spin rounded-full ${spinnerSize} border-b-2 border-gray-400/80 shadow-sm`}></div>
                    {showText && <p className="mt-3 text-[11px] font-medium text-gray-400/80 animate-pulse tracking-tight">Opening image...</p>}
                </div>
            )}
            {error && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-100/50 z-10">
                    <span className="text-[10px] text-gray-400 font-medium">Failed to load</span>
                </div>
            )}
            <img 
                src={src} 
                alt={alt || ""} 
                onLoad={() => setLoaded(true)}
                onError={() => setError(true)}
                className={`${className} transition-opacity duration-700 ease-in-out ${loaded ? 'opacity-100' : 'opacity-0'}`} 
            />
        </div>
    );
};

const Photos = () => {
    const { closeWindow, openWindow } = useWindowStore();
    const [activeTab, setActiveTab] = useState('All Builds');
    const [isMaximized, setIsMaximized] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [viewMode, setViewMode] = useState('grid');
    const [tagColor, setTagColor] = useState(null);
    const [tagIdx, setTagIdx] = useState(0);
    const [showMoreMenu, setShowMoreMenu] = useState(false);
    const [hoveredMenuItem, setHoveredMenuItem] = useState(null);
    const [hoveredListItem, setHoveredListItem] = useState(null);
    const [toast, setToast] = useState(null);
    const contentRef = useRef(null);

    // Navigation history
    const [history, setHistory] = useState(['All Builds']);
    const [historyIdx, setHistoryIdx] = useState(0);
    const canGoBack = historyIdx > 0;
    const canGoForward = historyIdx < history.length - 1;

    const navigateTo = (tab) => {
        if (tab === activeTab) return;
        const newHistory = history.slice(0, historyIdx + 1);
        newHistory.push(tab);
        setHistory(newHistory);
        setHistoryIdx(newHistory.length - 1);
        setActiveTab(tab);
        setSearchQuery('');
    };

    const goBack = () => {
        if (!canGoBack) return;
        const idx = historyIdx - 1;
        setHistoryIdx(idx);
        setActiveTab(history[idx]);
        setSearchQuery('');
    };

    const goForward = () => {
        if (!canGoForward) return;
        const idx = historyIdx + 1;
        setHistoryIdx(idx);
        setActiveTab(history[idx]);
        setSearchQuery('');
    };

    const showToast = (msg) => {
        setToast(msg);
        setTimeout(() => setToast(null), 2200);
    };

    const handleShare = () => {
        const url = window.location.href;
        navigator.clipboard.writeText(url).then(() => showToast('🔗 Link copied to clipboard!'));
    };

    const handleTag = () => {
        const next = (tagIdx + 1) % TAG_COLORS.length;
        setTagIdx(next);
        setTagColor(TAG_COLORS[next]);
        showToast(TAG_COLORS[next] ? '🏷️ Tag applied' : '🏷️ Tag removed');
    };

    // Initial images data (Bhuvan0x Builds & Visual Showcase from GitHub README)
    const INITIAL_IMAGES = [
        { id: 'b1', url: '/images/github/profile-hero.svg', name: 'Bhuvan0x — Ideas into Systems', issuer: 'GitHub Profile Banner', type: 'Hero', categories: ['All Builds', 'Pinned'], size: '15 KB', date: 'Hero Banner' },
        { id: 'b2', url: '/images/github/card-study-arc.svg', name: 'Study Arc 2027', issuer: 'Local-First PWA · React & IndexedDB', type: 'Pinned', categories: ['All Builds', 'Pinned'], size: '5.7 KB', date: 'Offline Hub' },
        { id: 'b3', url: '/images/github/card-mext-guide.svg', name: 'MEXT Info Guide', issuer: 'UTokyo CS · Scholarship Tracker', type: 'Live Web', categories: ['All Builds', 'Live Web'], size: '4.8 KB', date: 'Live App' },
        { id: 'b4', url: '/images/github/card-willed-chess.svg', name: 'Willed Chess', issuer: 'Three.js · WebGL · Game AI', type: 'Pinned', categories: ['All Builds', 'Pinned', 'Live Web', 'AI & Systems'], size: '4.8 KB', date: 'Live App' },
        { id: 'b5', url: '/images/github/alya-primebook.svg', name: 'Alya Primebook — Stardust v1.9', issuer: 'Qwen3 · Whisper.cpp · Rust Core v1.1', type: 'Private R&D', categories: ['All Builds', 'AI & Systems', 'Pinned'], size: '13 KB', date: 'ARM64 Local AI' },
        { id: 'b6', url: '/images/github/card-ai-nexus.svg', name: 'AI-Nexus Radar', issuer: 'Web Extraction · Schema Drift Repair', type: 'Live Web', categories: ['All Builds', 'AI & Systems', 'Live Web'], size: '5.0 KB', date: 'Live App' },
        { id: 'b7', url: '/images/github/card-mouse-pulse.svg', name: 'Mouse Pulse', issuer: 'Polling Rate & CPI/DPI Lab', type: 'Pinned', categories: ['All Builds', 'Pinned', 'Live Web'], size: '5.2 KB', date: 'Live App' },
        { id: 'b8', url: '/images/github/card-slideforge.svg', name: 'SlideForge AI', issuer: 'Presentation Blueprint Planner', type: 'Live Web', categories: ['All Builds', 'AI & Systems', 'Live Web'], size: '4.9 KB', date: 'Live App' },
        { id: 'b9', url: '/images/github/card-sharingan.svg', name: 'Sharingan Terminal', issuer: 'Python · Procedural ANSI Art', type: 'Pinned', categories: ['All Builds', 'Pinned'], size: '5.2 KB', date: 'CLI Art' },
        { id: 'b10', url: '/images/github/card-linux-suite.svg', name: 'Termux Debian & XFCE Lab', issuer: 'Shell · Python · QML · X11', type: 'Systems', categories: ['All Builds', 'AI & Systems'], size: '4.9 KB', date: 'Linux Lab' },
        { id: 'b11', url: '/images/github/toolbox-liquid.svg', name: 'Toolbox & Exploration Matrix', issuer: 'Languages · Web · Local AI · XR', type: 'Overview', categories: ['All Builds', 'AI & Systems'], size: '7.7 KB', date: 'Tech Matrix' },
        { id: 'b12', url: '/images/github/build-constellation.svg', name: 'Liquid-Crystal Build Constellation', issuer: 'Orbital Project Map', type: 'Map', categories: ['All Builds', 'Pinned'], size: '15 KB', date: 'Constellation' },
    ];

    // Category-mapped gallery images with persistence
    const [imagesData, setImagesData] = useState(() => {
        const savedFavorites = localStorage.getItem('gallery-favorites');
        if (!savedFavorites) return INITIAL_IMAGES;
        
        const favoriteIds = JSON.parse(savedFavorites);
        return INITIAL_IMAGES.map(img => ({
            ...img,
            categories: favoriteIds.includes(img.id) 
                ? Array.from(new Set([...img.categories, 'Favorites']))
                : img.categories.filter(c => c !== 'Favorites')
        }));
    });

    // Save favorites to localStorage whenever they change
    useEffect(() => {
        const favoriteIds = imagesData
            .filter(img => img.categories.includes('Favorites'))
            .map(img => img.id);
        localStorage.setItem('gallery-favorites', JSON.stringify(favoriteIds));
    }, [imagesData]);

    const toggleFavorite = (e, id) => {
        e.stopPropagation();
        setImagesData(prev => prev.map(img => {
            if (img.id === id) {
                const isFav = img.categories.includes('Favorites');
                const newCats = isFav 
                    ? img.categories.filter(c => c !== 'Favorites')
                    : [...img.categories, 'Favorites'];
                
                showToast(isFav ? 'Removed from Favorites' : 'Added to Favorites');
                return { ...img, categories: newCats };
            }
            return img;
        }));
    };

    const filteredImages = imagesData.filter(img => 
        (activeTab === 'All Builds' || img.categories.includes(activeTab)) &&
        img.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.05,
                delayChildren: 0.15,
                when: "beforeChildren"
            }
        }
    };

    const itemVariants = {
        hidden: { 
            opacity: 0, 
            y: 25, 
            scale: 0.94,
            filter: 'blur(8px)'
        },
        visible: { 
            opacity: 1, 
            y: 0, 
            scale: 1,
            filter: 'blur(0px)',
            transition: { 
                type: 'spring', 
                stiffness: 120, 
                damping: 18,
                mass: 0.8
            } 
        }
    };

    // Scroll to top when tab changes
    useEffect(() => {
        if (contentRef.current) {
            const container = contentRef.current.parentElement;
            if (container) {
                container.scrollTop = 0;
            }
        }
    }, [activeTab]);

    const tabs = [
        { id: 'All Builds', icon: '/icons/gicon1.svg', label: 'All Builds' },
        { id: 'Pinned', icon: '/icons/work.svg', label: 'Pinned' },
        { id: 'AI & Systems', icon: '/icons/gicon2.svg', label: 'AI & Systems' },
        { id: 'Live Web', icon: '/icons/info.svg', label: 'Live Web' },
        { id: 'Favorites', icon: '/icons/gicon5.svg', label: 'Favorites' },
    ];

    const handleImageClick = (imgUrl) => {
        openWindow('imgfile', { imageUrl: imgUrl, name: imgUrl.split('/').pop() });
    };

    return (
        <div className={`flex flex-col h-full font-inter select-none overflow-hidden ${isMaximized ? 'fixed inset-0 z-[999] !rounded-none' : 'rounded-b-2xl'}`}>
            
            {/* Toast Notifications */}
            <AnimatePresence>
                {toast && (
                    <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        className="absolute top-14 left-1/2 -translate-x-1/2 z-50 bg-black/80 text-white text-[12px] font-medium px-4 py-2 rounded-full backdrop-blur-xl shadow-lg border border-white/10 whitespace-nowrap pointer-events-none"
                    >
                        {toast}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Header */}
            <div id="window-header" className="window-header h-[52px] bg-[#f6f6f6] border-b border-gray-200/60 flex items-center px-4 gap-4 shrink-0 transition-colors duration-300">
                
                {/* Traffic Lights */}
                <div id="window-controls" className="flex gap-2 min-w-[70px]">
                    <button className="close" onClick={() => closeWindow("photos")} aria-label="Close Photos" title="Close" />
                    <button className="minimize" onClick={() => closeWindow("photos")} aria-label="Minimize Photos" title="Minimize" />
                    <button className="maximize" onClick={() => setIsMaximized(v => !v)} aria-label={isMaximized ? 'Restore' : 'Maximize'} title={isMaximized ? 'Restore' : 'Maximize'} />
                </div>

                {/* Left Group */}
                <div className="flex items-center gap-6">
                    {/* Back/Forward */}
                    <div className="flex items-center gap-4 text-gray-400">
                        <ChevronLeft
                            size={18} strokeWidth={2.5}
                            className={`transition-colors ${canGoBack ? 'cursor-pointer hover:text-gray-600' : 'opacity-25 cursor-default'}`}
                            onClick={goBack}
                            aria-label="Go Back"
                        />
                        <ChevronRight
                            size={18} strokeWidth={2.5}
                            className={`transition-colors ${canGoForward ? 'cursor-pointer hover:text-gray-600' : 'opacity-25 cursor-default'}`}
                            onClick={goForward}
                            aria-label="Go Forward"
                        />
                    </div>

                    {/* View Switcher Controls (Matching Finder) */}
                    <div className="flex bg-gray-200/50 p-0.5 rounded-md border border-gray-300/50 shadow-[inset_0_1px_2px_rgba(0,0,0,0.05)]">
                        <button className={`p-1 px-1.5 rounded-[4px] transition-all transform duration-200 ${viewMode === 'grid' ? 'bg-white shadow-sm ring-1 ring-black/5 text-gray-800' : 'text-gray-500 hover:bg-gray-200'}`} onClick={() => setViewMode('grid')} aria-label="Grid View"><LayoutGrid size={13} strokeWidth={2.5} /></button>
                        <button className={`p-1 px-1.5 rounded-[4px] transition-all transform duration-200 ${viewMode === 'list' ? 'bg-white shadow-sm ring-1 ring-black/5 text-gray-800' : 'text-gray-500 hover:bg-gray-200'}`} onClick={() => setViewMode('list')} aria-label="List View"><List size={13} strokeWidth={2.5} /></button>
                    </div>
                </div>

                {/* Center Group (Title & Tags) */}
                <div className="flex-1 flex justify-center overflow-hidden text-center mx-2 pointer-events-none">
                    <AnimatePresence mode="wait">
                        <motion.span
                            key={activeTab}
                            initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
                            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
                            transition={{ duration: 0.25, ease: [0.33, 1, 0.68, 1] }}
                            className="text-[13px] font-bold text-gray-700 tracking-tight truncate flex items-center gap-1.5"
                        >
                            {tagColor && <span className="w-2.5 h-2.5 rounded-full shrink-0 inline-block" style={{ background: tagColor }} />}
                            {activeTab}
                        </motion.span>
                    </AnimatePresence>
                </div>

                {/* Right Group (Actions & Search) */}
                <div className="hidden lg:flex items-center gap-1.5 text-gray-500 relative">
                    <button className="p-1.5 hover:bg-gray-200 rounded-md transition-colors" title="Share" onClick={handleShare} aria-label="Share Photos">
                        <Share size={15} strokeWidth={2} />
                    </button>
                    <button
                        className={`p-1.5 rounded-md transition-colors ${tagColor ? 'bg-gray-200' : 'hover:bg-gray-200'}`}
                        title="Tag"
                        onClick={handleTag}
                        aria-label="Toggle Tag"
                    >
                        <Tag size={15} strokeWidth={2} style={tagColor ? { color: tagColor } : {}} />
                    </button>
                    <button className="p-1.5 hover:bg-gray-200 rounded-md transition-colors mr-2 text-gray-500" title="More options" onClick={() => setShowMoreMenu(v => !v)} aria-label="More Options">
                        <MoreHorizontal size={16} strokeWidth={2} />
                    </button>
                    
                    {/* More Menu Dropdown (Matching Finder) */}
                    <AnimatePresence>
                        {showMoreMenu && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: -4 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: -4 }}
                                transition={{ duration: 0.12 }}
                                className="absolute top-9 right-[150px] w-[190px] bg-white rounded-xl shadow-xl border border-gray-200/80 z-50 py-1.5 px-1.5 text-[13px] text-gray-700 origin-top-right"
                                onClick={(e) => e.stopPropagation()}
                            >
                                {[
                                    { label: 'Import Photos', action: () => showToast('📷 Import initiated') },
                                    { label: 'Clean Duplicates', action: () => showToast('🧹 Scanning for duplicates') },
                                    { label: 'New Album', action: () => showToast('📁 Album created') },
                                    { label: 'View Info', action: () => showToast(`ℹ️ ${filteredImages.length} items visible`) },
                                ].map((item) => (
                                    <div
                                        key={item.label}
                                        className="relative px-1"
                                        onMouseEnter={() => setHoveredMenuItem(item.label)}
                                        onMouseLeave={() => setHoveredMenuItem(null)}
                                    >
                                        {hoveredMenuItem === item.label && (
                                            <motion.div
                                                layoutId="more-menu-hover-photos"
                                                className="absolute inset-0 bg-blue-500/10 border border-blue-500/20 rounded-lg z-0"
                                                transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
                                            />
                                        )}
                                        <button
                                            className="relative z-10 w-full text-left px-2 py-1.5 text-[13px] text-gray-700 font-medium rounded-lg"
                                            onClick={() => { item.action(); setShowMoreMenu(false); }}
                                        >
                                            {item.label}
                                        </button>
                                    </div>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Search Bar */}
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-2.5 flex items-center pointer-events-none">
                            <SearchIcon size={13} className={`${searchQuery ? 'text-blue-500' : 'text-gray-400'} transition-colors`} />
                        </div>
                        <input 
                            type="text" 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search" 
                            className="bg-white border border-gray-300/60 rounded-[6px] py-1 pl-8 pr-3 text-[12px] w-32 focus:w-48 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400/50 transition-all duration-300 placeholder:text-gray-400 shadow-sm"
                        />
                    </div>
                </div>
            </div>

            <div className="flex-1 flex overflow-hidden">
                <SidebarProvider defaultOpen={true} className="min-h-0 h-full w-full flex-row">
                    <Sidebar collapsible="none" className="w-[180px] md:w-[200px] bg-[#f6f6f6]/80 border-r border-gray-200/60 h-full">
                        <SidebarContent className="custom-scrollbar">
                            <SidebarGroup>
                                <SidebarGroupLabel className="text-[11px] font-semibold text-gray-400/80 tracking-widest uppercase py-3 px-4 border-b-0 mt-3">Showcase</SidebarGroupLabel>
                                <SidebarGroupContent className="px-2">
                                    <SidebarMenu className="gap-0.5">
                                        {tabs.map((tab) => (
                                            <SidebarMenuItem key={tab.id} className="relative">
                                                <SidebarMenuButton 
                                                    isActive={activeTab === tab.id} 
                                                    onClick={() => navigateTo(tab.id)}
                                                    className={`relative transition-colors duration-200 z-10 w-full rounded-md px-3 py-1.5 ${
                                                        activeTab === tab.id 
                                                        ? 'text-[#007aff] font-semibold' 
                                                        : 'text-gray-600 font-medium hover:bg-gray-200/50'
                                                    }`}
                                                >
                                                    <div className="size-4 shrink-0 overflow-hidden flex items-center justify-center">
                                                        <img 
                                                            src={tab.icon} 
                                                            alt="" 
                                                            className={`w-full h-full object-contain transition-all ${activeTab === tab.id ? 'brightness-110' : 'opacity-80 grayscale-[0.3]'}`} 
                                                        />
                                                    </div>
                                                    <span className="tracking-tight text-[13px]">{tab.label}</span>
                                                </SidebarMenuButton>
                                                {activeTab === tab.id && (
                                                    <motion.div 
                                                        layoutId="photos-sidebar-active"
                                                        className="absolute inset-0 bg-blue-500/10 border border-blue-500/20 rounded-md z-0 shadow-sm"
                                                        transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                                                    />
                                                )}
                                            </SidebarMenuItem>
                                        ))}
                                    </SidebarMenu>
                                </SidebarGroupContent>
                            </SidebarGroup>
                        </SidebarContent>
                    </Sidebar>

                    <main className="flex-1 overflow-y-auto custom-scrollbar p-5 relative" style={{ background: '#f0f0f0' }}>
                        <AnimatePresence mode="wait">
                            {filteredImages.length === 0 ? (
                                <motion.div 
                                    key="no-results"
                                    initial={{ opacity: 0, scale: 0.98 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.98 }}
                                    transition={{ duration: 0.2, ease: "easeOut" }}
                                    className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 gap-3"
                                >
                                    {activeTab === 'Favorites' ? (
                                        <>
                                            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-1 shadow-sm border border-gray-200/50">
                                                <Heart size={28} className="text-gray-300 fill-none" strokeWidth={1.5} />
                                            </div>
                                            <h3 className="text-lg font-bold text-gray-800 tracking-tight">No Favorites</h3>
                                            <p className="text-[13px] text-gray-400 max-w-[240px] text-center leading-relaxed">
                                                To add a photo to your Favorites, click the <Heart size={12} className="inline-block mx-0.5 text-gray-400" /> icon on any photo.
                                            </p>
                                        </>
                                    ) : searchQuery ? (
                                        <>
                                            <SearchIcon size={48} className="text-gray-300" />
                                            <p className="text-[13px] font-medium">No results found for "{searchQuery}"</p>
                                        </>
                                    ) : (
                                        <>
                                            <LayoutGrid size={48} strokeWidth={1} className="text-gray-300" />
                                            <p className="text-[13px] font-medium text-gray-400">This collection is empty</p>
                                        </>
                                    )}
                                </motion.div>
                            ) : viewMode === 'grid' ? (
                                <motion.div
                                    key="grid"
                                    variants={containerVariants}
                                    initial="hidden"
                                    animate="visible"
                                    exit="hidden"
                                    ref={contentRef}
                                    className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-6 pb-10 will-change-transform"
                                >
                                    {filteredImages.map((img) => {
                                        const isFav = img.categories.includes('Favorites');
                                        return (
                                            <motion.div
                                                key={img.id}
                                                variants={itemVariants}
                                                layout
                                                transition={{ layout: { duration: 0.35, ease: [0.23, 1, 0.32, 1] } }}
                                                className="group flex flex-col cursor-pointer"
                                                onClick={() => handleImageClick(img.url)}
                                            >
                                                {/* Image — macOS Photos style: rounded, blue ring on hover */}
                                                <div
                                                    className="relative w-full overflow-hidden rounded-lg transition-all duration-[420ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
                                                    style={{ aspectRatio: '16/10', background: '#070b16' }}
                                                >
                                                    <ImageWithLoader
                                                        src={img.url}
                                                        alt={img.name}
                                                        spinnerSize="h-5 w-5"
                                                        className="w-full h-full object-contain bg-[#070b16]"
                                                    />
                                                    {/* macOS-style blue selection ring on hover */}
                                                    <div className="absolute inset-0 rounded-lg ring-[2.5px] ring-inset ring-transparent group-hover:ring-[rgba(0,122,255,0.45)] transition-all duration-[420ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] pointer-events-none" />
                                                    {/* Favorite heart — top-right, only on hover */}
                                                    <button
                                                        onClick={(e) => toggleFavorite(e, img.id)}
                                                        className="absolute top-2 right-2 flex items-center justify-center w-6 h-6 rounded-full bg-black/30 backdrop-blur-[6px] opacity-0 group-hover:opacity-100 transition-opacity duration-[350ms] ease-out hover:bg-black/50 active:scale-90"
                                                        style={{ WebkitBackdropFilter: 'blur(6px)' }}
                                                    >
                                                        <Heart
                                                            size={12}
                                                            fill={isFav ? '#ff375f' : 'none'}
                                                            className={isFav ? 'text-[#ff375f]' : 'text-white'}
                                                            strokeWidth={isFav ? 0 : 2}
                                                        />
                                                    </button>
                                                </div>
                                                {/* Caption — macOS Photos style: tight, minimal */}
                                                <div className="mt-1.5 px-0.5">
                                                    <p className="text-[11.5px] font-medium text-[#1d1d1f] leading-tight truncate tracking-[-0.01em]">
                                                        {img.name}
                                                    </p>
                                                    <p className="text-[10.5px] text-[#86868b] mt-0.5 tracking-tight">
                                                        {img.issuer} · {img.date}
                                                    </p>
                                                </div>
                                            </motion.div>
                                        );
                                    })}
                                </motion.div>
                            ) : (
                                <motion.div 
                                    key="list"
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -15 }}
                                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                                    className="flex flex-col gap-1 pb-12 will-change-transform"
                                >
                                    <div className="flex border-b border-gray-100 text-[10px] font-semibold text-gray-400/80 uppercase tracking-widest px-4 py-2.5 bg-gray-50/30 rounded-t-lg">
                                        <div className="w-[8%] text-center">Fav</div>
                                        <div className="w-[37%]">Name</div>
                                        <div className="w-[15%]">Type</div>
                                        <div className="w-[15%]">Size</div>
                                        <div className="w-[25%]">Date Added</div>
                                    </div>
                                    {filteredImages.map((img) => (
                                        <div 
                                            key={img.id}
                                            className="relative px-2"
                                            onMouseEnter={() => setHoveredListItem(img.id)}
                                            onMouseLeave={() => setHoveredListItem(null)}
                                        >
                                            {hoveredListItem === img.id && (
                                                <motion.div
                                                    layoutId="list-hover-selection"
                                                    className="absolute inset-0 bg-blue-500/10 border border-blue-500/20 rounded-lg z-0"
                                                    transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
                                                />
                                            )}
                                            <motion.div 
                                                className="relative z-10 flex items-center text-[13px] text-gray-600 px-2 py-2 cursor-pointer rounded-md transition-colors border-b border-gray-50/80 group"
                                                onClick={() => handleImageClick(img.url)}
                                            >
                                                <div className="w-[8%] flex justify-center">
                                                    <button 
                                                        onClick={(e) => toggleFavorite(e, img.id)}
                                                        className="p-1 hover:bg-gray-100 rounded-md transition-colors text-gray-300 hover:text-rose-400"
                                                    >
                                                        <Heart size={14} className={img.categories.includes('Favorites') ? 'fill-rose-400 text-rose-400' : ''} />
                                                    </button>
                                                </div>
                                                <div className="w-[37%] flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded shrink-0 overflow-hidden bg-gray-100 border border-gray-200">
                                                        <ImageWithLoader src={img.url} alt="" className="w-full h-full object-cover" spinnerSize="h-4 w-4" />
                                                    </div>
                                                    <span className="font-medium truncate group-hover:text-blue-600 transition-colors tracking-tight text-gray-700">{img.name}</span>
                                                </div>
                                                <div className="w-[15%] text-gray-400 font-normal">{img.type || 'Certificate'}</div>
                                                <div className="w-[15%] text-gray-400 font-normal">{img.size}</div>
                                                <div className="w-[25%] text-gray-400 font-normal truncate">{img.date}</div>
                                            </motion.div>
                                        </div>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </main>
                </SidebarProvider>
            </div>
        </div>
    );
};

export default WindowWrapper(Photos, "photos");
