import React from 'react';
import { motion } from 'framer-motion';
import { locations } from '#constants';
import useWindowStore from '#store/window';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Home = () => {
  const { openWindow } = useWindowStore();
  
  // Show the top 3 pinned project folders on the desktop without overlapping the hero title
  const projectFolders = React.useMemo(() => {
    const positions = [
      { top: '18%', left: '10%' },   // Top Left
      { top: '24%', left: '84%' },   // Right Side
      { top: '70%', left: '14%' },   // Bottom Left
    ];

    return locations.work.children.slice(0, 3).map((folder, i) => ({
      ...folder,
      initialPos: positions[i % positions.length],
    }));
  }, []);

  const floatRefs = React.useRef([]);

  useGSAP(() => {
    if (floatRefs.current.length > 0) {
      floatRefs.current.forEach((el, i) => {
        if (!el) return;
        // Wait for intro to finish (delay + duration from Framer) then start float
        gsap.to(el, {
          y: -5,
          duration: 2.2 + i * 0.1,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 2 + i * 0.2, // Ensures it starts after the 1s intro + 0.8s delay
          force3D: true
        });
      });
    }
  }, [projectFolders]);

  const handleOpen = (folder) => {
    openWindow('finder', folder);
  };

  return (
    <div id="home" className="absolute inset-0 z-0 pointer-events-none p-10 select-none overflow-hidden h-screen w-screen">
      {projectFolders.map((folder, i) => (
        <motion.div
          key={folder.id}
          drag
          dragMomentum={false}
          initial={{ opacity: 0, scale: 0.7, y: 30, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
          transition={{ 
            duration: 1, 
            delay: i * 0.15 + 0.8,
            ease: [0.23, 1, 0.32, 1] 
          }}
          whileHover={{ scale: 1.02 }}
          whileDrag={{ scale: 1.08, zIndex: 40 }}
          style={{ position: 'absolute', top: folder.initialPos.top, left: folder.initialPos.left }}
          className="pointer-events-auto flex flex-col items-center gap-0.5 group cursor-default w-36 relative z-0"
          onDoubleClick={() => handleOpen(folder)}
        >
            <div 
              ref={(el) => (floatRefs.current[i] = el)}
              className="w-16 h-16 relative flex items-center justify-center pointer-events-none drop-shadow-lg group-hover:drop-shadow-2xl transition-all duration-300 will-change-transform"
            >
              <img 
                src="/images/folder.png" 
                alt={folder.name} 
                className="w-14 h-14 object-contain group-hover:brightness-110 transition-all duration-300"
              />
            </div>
            <div className="w-full h-6 px-1 flex-center">
              <span className="text-white text-[12px] font-semibold leading-tight text-center px-1.5 py-0.5 rounded-[4px] bg-transparent backdrop-blur-none border-2 border-transparent group-hover:bg-white/10 group-hover:backdrop-blur-3xl group-hover:border-white/25 group-hover:saturate-200 group-hover:shadow-[0_8px_32px_rgba(0,0,0,0.3)] transition-all duration-400 shadow-none group-hover:shadow-md w-full truncate whitespace-nowrap overflow-hidden box-border inline-block">
                {folder.name}
              </span>
            </div>
          </motion.div>
      ))}
    </div>
  );
};

export default Home;
