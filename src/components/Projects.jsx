import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import projectVideo from '../assets/hero video/Developer_introduces_self_and_sk…_202606051918.mp4';

const CustomVideoPlayer = ({ src, onClose }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const playerContainerRef = useRef(null);

  // Play / Pause toggle
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  // Update progress
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  // Set duration on load
  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  // Click on progress bar to seek
  const handleScrub = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    if (videoRef.current) {
      videoRef.current.currentTime = pos * duration;
      setCurrentTime(pos * duration);
    }
  };

  // Format time (MM:SS)
  const formatTime = (time) => {
    if (isNaN(time)) return '0:00';
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Handle volume scrub
  const handleVolumeChange = (e) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    if (videoRef.current) {
      videoRef.current.volume = newVol;
      videoRef.current.muted = newVol === 0;
      setIsMuted(newVol === 0);
    }
  };

  // Toggle Mute
  const toggleMute = () => {
    if (videoRef.current) {
      const nextMute = !isMuted;
      videoRef.current.muted = nextMute;
      setIsMuted(nextMute);
      if (nextMute) {
        videoRef.current.volume = 0;
      } else {
        videoRef.current.volume = volume;
      }
    }
  };

  // Toggle Fullscreen
  const toggleFullscreen = () => {
    if (playerContainerRef.current) {
      if (!document.fullscreenElement) {
        playerContainerRef.current.requestFullscreen().then(() => {
          setIsFullscreen(true);
        }).catch((err) => {
          console.error("Error attempting to enable fullscreen:", err);
        });
      } else {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  // Escape key and events listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === ' ') {
        e.preventDefault();
        togglePlay();
      }
    };

    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    
    // Auto-play when opened
    if (videoRef.current) {
      videoRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => console.log("Auto-play blocked, user interaction required: ", err));
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, [onClose, isPlaying]);

  return (
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      ref={playerContainerRef}
      className="relative bg-black border border-neutral-800 rounded-2xl md:rounded-3xl shadow-[0_30px_70px_rgba(0,0,0,0.8)] overflow-hidden w-full max-w-4xl aspect-video z-50 flex flex-col group/player"
      onClick={(e) => e.stopPropagation()}
    >
      {/* HTML5 Video Source */}
      <video
        ref={videoRef}
        src={src}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onClick={togglePlay}
        className="w-full h-full object-contain bg-black cursor-pointer flex-grow"
        playsInline
      />

      {/* Floating Header */}
      <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent opacity-0 group-hover/player:opacity-100 transition-opacity duration-300 pointer-events-none">
        <h4 className="text-white text-sm font-semibold tracking-wide drop-shadow-md pointer-events-auto">Demo Walkthrough Reel</h4>
        <button 
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-black/40 border border-white/10 hover:bg-[#ff2a2a] hover:border-transparent text-white flex items-center justify-center transition-colors shadow-lg pointer-events-auto cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Large Central Play/Pause Flash Overlay */}
      <div 
        onClick={togglePlay}
        className="absolute inset-0 flex items-center justify-center bg-transparent pointer-events-none"
      >
        <AnimatePresence>
          {!isPlaying && (
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="w-20 h-20 rounded-full bg-black/50 border border-white/10 backdrop-blur-md flex items-center justify-center text-white pointer-events-auto cursor-pointer hover:bg-[#ff2a2a] hover:border-transparent hover:scale-105 transition-all duration-300"
            >
              <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Glassmorphic Controls Bar */}
      <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/90 via-black/60 to-transparent opacity-0 group-hover/player:opacity-100 transition-opacity duration-300 flex flex-col gap-3 z-20">
        
        {/* Scrub progress bar */}
        <div 
          onClick={handleScrub}
          className="h-1.5 w-full bg-neutral-700/50 rounded-full cursor-pointer relative hover:h-2.5 transition-all group/scrub"
        >
          {/* Progress fill */}
          <div 
            className="h-full bg-[#ff2a2a] rounded-full absolute top-0 left-0"
            style={{ width: `${(currentTime / (duration || 1)) * 100}%` }}
          />
          {/* Knob handle */}
          <div 
            className="w-3.5 h-3.5 rounded-full bg-white border border-[#ff2a2a] absolute top-1/2 -translate-y-1/2 opacity-0 group-hover/scrub:opacity-100 transition-opacity duration-200"
            style={{ left: `calc(${(currentTime / (duration || 1)) * 100}% - 7px)` }}
          />
        </div>

        {/* Action Controls Row */}
        <div className="flex justify-between items-center text-white text-sm">
          <div className="flex items-center gap-4">
            
            {/* Play/Pause Button */}
            <button 
              onClick={togglePlay}
              className="hover:text-[#ff2a2a] transition-colors p-1"
            >
              {isPlaying ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>

            {/* Time Stamp */}
            <span className="font-mono text-xs text-neutral-300 font-bold select-none">
              {formatTime(currentTime)} <span className="text-neutral-500 font-medium">/</span> {formatTime(duration)}
            </span>
          </div>

          <div className="flex items-center gap-5">
            
            {/* Volume Control */}
            <div className="flex items-center gap-2 group/volume">
              <button 
                onClick={toggleMute}
                className="hover:text-[#ff2a2a] transition-colors p-1"
              >
                {isMuted || volume === 0 ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77zm-9 5.77H1v6h4l5 5V4L5 9z" className="hidden" />
                    <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.21.05-.42.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73 4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                  </svg>
                )}
              </button>
              
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-16 h-1 bg-neutral-700 rounded-full appearance-none cursor-pointer accent-[#ff2a2a] opacity-0 group-hover/volume:opacity-100 transition-opacity duration-200"
              />
            </div>

            {/* Fullscreen Toggle */}
            <button 
              onClick={toggleFullscreen}
              className="hover:text-[#ff2a2a] transition-colors p-1"
            >
              {isFullscreen ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" />
                </svg>
              )}
            </button>
          </div>
        </div>

      </div>
    </motion.div>
  );
};

const ProjectCard = ({ project, index, onOpenVideo }) => {
  return (
    <div 
      data-aos="fade-up" 
      data-aos-delay={index * 150}
      className="bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden group hover:border-neutral-700 transition-all duration-500 shadow-xl"
    >
      {/* Thumbnail Trigger */}
      <div 
        onClick={() => onOpenVideo(project.video)}
        className="w-full aspect-[16/10] bg-neutral-950 overflow-hidden relative cursor-pointer group/thumb flex items-center justify-center"
      >
        {/* Sleek abstract colored grid background instead of generic image */}
        <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-40 group-hover:scale-105 transition-transform duration-700`} />
        
        {/* Tech Icon Overlay (Stylized SVG representing project) */}
        <div className="absolute inset-0 flex items-center justify-center z-10 group-hover:scale-110 transition-transform duration-500">
          <div className="w-20 h-20 rounded-full bg-black/40 border border-white/10 backdrop-blur-md flex items-center justify-center text-white drop-shadow-2xl">
            {project.projectIcon}
          </div>
        </div>

        {/* Overlay Dark Hover */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/thumb:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 z-20">
          <div className="flex justify-between items-center w-full">
            <span className="text-white text-xs font-black uppercase tracking-widest bg-[#ff2a2a] px-3.5 py-1.5 rounded-full shadow-lg">
              Watch Reel
            </span>
            <div className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center shadow-lg transform translate-y-4 group-hover/thumb:translate-y-0 transition-transform duration-500">
              <svg className="w-4 h-4 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Info Body */}
      <div className="p-8 flex flex-col min-h-[260px] justify-between">
        <div>
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.slice(0, 3).map((tag, idx) => (
              <span key={idx} className="text-[10px] uppercase font-bold tracking-wider text-neutral-400">
                {tag}
              </span>
            ))}
          </div>

          <h3 className="text-2xl font-black font-sans text-white tracking-tight mb-3 group-hover:text-[#ff2a2a] transition-colors">
            {project.title}
          </h3>
          
          <p className="text-neutral-400 text-sm font-medium leading-relaxed mb-6">
            {project.description}
          </p>
        </div>

        {/* Buttons Row */}
        <div className="flex items-center gap-4 pt-4 border-t border-neutral-800">
          <button 
            onClick={() => onOpenVideo(project.video)}
            className="flex items-center gap-2 text-xs font-bold text-[#ff2a2a] hover:text-white transition-colors tracking-widest uppercase cursor-pointer"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
            Watch Demo
          </button>
          
          <a 
            href={project.link} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-xs font-bold text-neutral-400 hover:text-white transition-colors tracking-widest uppercase ml-auto flex items-center gap-1"
          >
            Github
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const [activeVideo, setActiveVideo] = useState(null);

  const projectsData = [
    {
      title: "Video Portfolio Website",
      description: "A dynamic video portfolio platform built with the MERN stack showcasing projects, skills, certifications, and achievements through an interactive, premium user interface.",
      tags: ["MongoDB", "Express.js", "React.js", "Node.js"],
      gradient: "from-red-600 to-rose-950",
      video: projectVideo,
      link: "https://github.com",
      projectIcon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: "Student Management System",
      description: "A complete records and academic database management application. Implemented CRUD operations, secure authentication, and a robust admin dashboard interface.",
      tags: ["MongoDB", "Express.js", "React.js", "Node.js"],
      gradient: "from-blue-600 to-indigo-900",
      video: projectVideo,
      link: "https://github.com",
      projectIcon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      )
    },
    {
      title: "Cloud Task Manager",
      description: "A scalable task management application optimized for organizing workflows, creating, updating, and monitoring tasks on top of cloud infrastructure.",
      tags: ["Microsoft Azure", "React", "Node.js", "MongoDB"],
      gradient: "from-cyan-600 to-teal-900",
      video: projectVideo,
      link: "https://github.com",
      projectIcon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      )
    },
    {
      title: "E-Commerce Dashboard",
      description: "An administrative panel designed for managing inventory, tracking sales, and rendering modern analytics charts with interactive UI dashboard components.",
      tags: ["React", "Tailwind CSS", "HTML5 & CSS3", "Node.js"],
      gradient: "from-amber-600 to-orange-900",
      video: projectVideo,
      link: "https://github.com",
      projectIcon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2" />
        </svg>
      )
    },
    {
      title: "WeatherWise App",
      description: "A forecasting application connecting to public weather APIs. Serves real-time conditions and location updates in a fully responsive layout.",
      tags: ["JavaScript", "REST APIs", "Tailwind CSS", "HTML5"],
      gradient: "from-sky-500 to-blue-900",
      video: projectVideo,
      link: "https://github.com",
      projectIcon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      )
    }
  ];

  return (
    <section 
      id="projects" 
      className="bg-black pt-32 pb-44 px-6 md:px-12 w-full relative overflow-hidden font-sans border-t border-neutral-900"
    >
      <div className="max-w-6xl mx-auto relative">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <div data-aos="fade-right">
            <div className="inline-block border border-[#ff2a2a]/30 rounded-full px-5 py-1.5 text-xs text-[#ff2a2a] font-bold mb-6 bg-[#ff2a2a]/5 uppercase tracking-[0.15em]">
              Selected Works
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-none tracking-tight">
              Interactive Projects &amp;<br />
              <span className="text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.4)]">Walkthrough Reels</span>
            </h2>
          </div>
          <div data-aos="fade-left" data-aos-delay="200" className="max-w-md">
            <p className="text-neutral-400 font-medium leading-relaxed">
              Explore some of my high-performance creative web projects. Hover a card to inspect details and click to open a cinematic walk-through demonstration.
            </p>
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <ProjectCard 
              key={index}
              project={project}
              index={index}
              onOpenVideo={(vid) => setActiveVideo(vid)}
            />
          ))}
        </div>

      </div>

      {/* Cinematic Video Lightbox Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 w-full h-full bg-black/90 backdrop-blur-md z-[100000] flex items-center justify-center p-6 cursor-zoom-out"
          >
            <CustomVideoPlayer 
              src={activeVideo} 
              onClose={() => setActiveVideo(null)} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
