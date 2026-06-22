import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValueEvent } from 'framer-motion';

const ExperienceCard = ({ number, role, company, points, className, aosDelay, aosType, pathLength, containerRef }) => {
  const ref = useRef(null);
  const [isActive, setIsActive] = useState(false);

  useMotionValueEvent(pathLength, "change", (latest) => {
    if (!ref.current || !containerRef.current) return;
    
    const cardRect = ref.current.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();
    
    const cardTopRelativeToContainer = cardRect.top - containerRect.top;
    const containerHeight = containerRect.height;
    
    // Trigger when the line tip is 50px into the card
    const triggerY = cardTopRelativeToContainer + 50;
    const lineTipY = latest * containerHeight;
    
    if (lineTipY >= triggerY && !isActive) {
      setIsActive(true);
    } else if (lineTipY < triggerY && isActive) {
      setIsActive(false);
    }
  });

  return (
    <div 
      ref={ref}
      data-aos={aosType || "fade-up"} 
      data-aos-delay={aosDelay}
      className={`w-72 sm:w-[360px] rounded-[2rem] p-2 relative flex flex-col items-center hover:scale-[1.02] transition-all duration-700 z-10 ${className} ${
        isActive 
          ? 'bg-[#ff2a2a] border-red-400 shadow-[0_20px_50px_rgba(255,42,42,0.4)]' 
          : 'bg-white border border-gray-200 shadow-[0_15px_40px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)]'
      }`}
    >
      {/* The hole punch */}
      <div className="w-5 h-5 bg-gradient-to-br from-gray-300 to-gray-100 rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] absolute top-4 border border-gray-300 z-10 flex items-center justify-center">
        <div className="w-2 h-2 bg-gray-800 rounded-full opacity-20"></div>
      </div>
      
      {/* Inner container */}
      <div className={`w-full h-full rounded-[1.5rem] mt-8 p-6 md:p-8 flex flex-col min-h-[220px] transition-colors duration-700 ${
        isActive ? 'bg-red-700/50' : 'bg-[#f4f4f4]'
      }`}>
        <span className={`text-base font-bold mb-1 font-serif italic transition-colors duration-700 ${
          isActive ? 'text-red-200' : 'text-gray-400'
        }`}>{number}</span>
        
        <h3 className={`text-lg md:text-xl font-black tracking-tight transition-colors duration-700 leading-tight ${
          isActive ? 'text-white' : 'text-gray-900'
        }`}>{role}</h3>
        
        <span className={`text-xs md:text-sm font-bold uppercase tracking-wider mb-4 transition-colors duration-700 ${
          isActive ? 'text-red-300' : 'text-[#ff2a2a]'
        }`}>{company}</span>
        
        <ul className={`text-xs md:text-sm leading-relaxed font-medium space-y-2 transition-colors duration-700 list-disc list-inside text-left ${
          isActive ? 'text-red-100' : 'text-gray-600'
        }`}>
          {points.map((point, index) => (
            <li key={index} className="leading-snug pl-1 -indent-4 ml-4">{point}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const Experience = () => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const pathLength = useSpring(scrollYProgress, { stiffness: 60, damping: 20, restDelta: 0.001 });

  return (
    <section 
      id="experience"
      ref={containerRef}
      className="bg-white pt-24 pb-32 px-6 md:px-12 w-full relative overflow-hidden font-sans bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:80px_80px]"
    >
      <div className="max-w-6xl mx-auto relative md:h-[1450px]">
        
        {/* Header Content */}
        <div data-aos="fade-up" className="md:absolute top-10 left-0 md:w-[450px] z-20 mb-16 md:mb-0">
          <div className="inline-block border border-gray-300 rounded-full px-5 py-1.5 text-sm text-gray-600 font-bold mb-8 shadow-sm bg-white uppercase tracking-wider">
            My Journey
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-[1.1] mb-6 tracking-tight relative">
            Internship &amp;<br />Work Experience
          </h2>
          <p className="text-gray-500 text-base md:text-lg max-w-sm font-medium leading-relaxed">
            Hands-on software development, cloud technologies, and scripting experience built through internships.
          </p>
        </div>

        {/* Desktop SVG Animated Dashed Line */}
        <svg 
          className="hidden md:block absolute top-0 left-0 w-full h-[1450px] pointer-events-none z-0" 
          viewBox="0 0 1000 1450" 
          preserveAspectRatio="none"
        >
          {/* Guide Path */}
          <path 
            d="M 650,150 C 400,250 200,350 300,550 C 400,750 750,700 650,950 C 550,1200 250,1100 300,1300" 
            fill="none" 
            stroke="#cbd5e1" 
            strokeWidth="2" 
            strokeDasharray="8 10" 
          />

          {/* Mask to reveal path based on scroll */}
          <mask id="path-mask">
            <motion.path 
              d="M 650,150 C 400,250 200,350 300,550 C 400,750 750,700 650,950 C 550,1200 250,1100 300,1300" 
              fill="none" 
              stroke="white" 
              strokeWidth="20" 
              style={{ pathLength }}
            />
          </mask>

          {/* Revealing dashed path */}
          <path 
            d="M 650,150 C 400,250 200,350 300,550 C 400,750 750,700 650,950 C 550,1200 250,1100 300,1300" 
            fill="none" 
            stroke="black" 
            strokeWidth="2" 
            strokeDasharray="8 10" 
            mask="url(#path-mask)"
            className="drop-shadow-sm"
          />
        </svg>

        {/* Mobile Animated Vertical Dashed Line */}
        <svg 
          className="md:hidden absolute top-0 left-[50%] -translate-x-1/2 w-4 h-[100%] pointer-events-none z-0" 
          viewBox="0 0 4 100" 
          preserveAspectRatio="none"
        >
          <path 
            d="M 2,0 L 2,100" 
            fill="none" 
            stroke="#cbd5e1" 
            strokeWidth="4" 
            strokeDasharray="4 6" 
            vectorEffect="non-scaling-stroke"
          />
          <mask id="path-mask-mobile">
            <motion.path 
              d="M 2,0 L 2,100" 
              fill="none" 
              stroke="white" 
              strokeWidth="4" 
              style={{ pathLength }}
              vectorEffect="non-scaling-stroke"
            />
          </mask>
          <path 
            d="M 2,0 L 2,100" 
            fill="none" 
            stroke="black" 
            strokeWidth="4" 
            strokeDasharray="4 6" 
            mask="url(#path-mask-mobile)"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Cards Container */}
        <div className="flex flex-col gap-8 md:gap-12 items-center md:block relative z-10 w-full pt-4 md:pt-0 pb-12 md:pb-0">
          
          <ExperienceCard 
            number="01"
            role="Full Stack Developer Intern"
            company="Zephyr Technologies"
            points={[
              "Developed full-stack web applications using MongoDB, Express.js, React.js, and Node.js.",
              "Designed responsive user interfaces and integrated RESTful APIs.",
              "Collaborated with team members using Git and Agile development practices.",
              "Improved application functionality and user experience through testing and debugging."
            ]}
            className="md:absolute md:top-[10px] md:right-[5%] lg:right-[10%] rotate-2 md:rotate-6"
            aosType="fade-left"
            aosDelay="100"
            pathLength={pathLength}
            containerRef={containerRef}
          />

          <ExperienceCard 
            number="02"
            role="Python Intern"
            company="System Tron"
            points={[
              "Developed Python scripts and automation modules.",
              "Worked on debugging and software problem-solving tasks."
            ]}
            className="md:absolute md:top-[380px] md:left-[5%] lg:left-[10%] -rotate-2 md:-rotate-6"
            aosType="fade-right"
            aosDelay="200"
            pathLength={pathLength}
            containerRef={containerRef}
          />

          <ExperienceCard 
            number="03"
            role="Cloud Technology Intern"
            company="Intellipaat"
            points={[
              "Worked with Microsoft Azure cloud services and virtual machines.",
              "Learned deployment and management of cloud-based applications."
            ]}
            className="md:absolute md:top-[720px] md:right-[5%] lg:right-[15%] rotate-1 md:rotate-3"
            aosType="fade-left"
            aosDelay="300"
            pathLength={pathLength}
            containerRef={containerRef}
          />

          <ExperienceCard 
            number="04"
            role="Web Development Intern"
            company="freeCodeCamp"
            points={[
              "Completed hands-on web development projects and coding challenges.",
              "Strengthened skills in HTML5, CSS3, JavaScript, and responsive web design.",
              "Built interactive web applications following industry best practices.",
              "Improved problem-solving, debugging, and frontend development skills.",
              "Gained practical experience through project-based learning and self-paced development."
            ]}
            className="md:absolute md:top-[1090px] md:left-[5%] lg:left-[10%] -rotate-2 md:-rotate-4"
            aosType="fade-right"
            aosDelay="400"
            pathLength={pathLength}
            containerRef={containerRef}
          />

          {/* Decorative caveat text */}
          <div 
            data-aos="fade-in" 
            data-aos-delay="600"
            className="hidden md:block absolute top-[1340px] left-[55%] font-['Caveat',cursive] text-3xl text-gray-600 rotate-6"
          >
            Ready for new challenges!
          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;
