import React from 'react';
import { motion } from 'framer-motion';

const SkillCard = ({ title, icon, description, skills, delay }) => {
  return (
    <motion.div
      data-aos="fade-up"
      data-aos-delay={delay}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="bg-neutral-900/60 backdrop-blur-md border border-neutral-800/80 rounded-3xl p-8 hover:border-[#ff2a2a]/50 hover:shadow-[0_15px_30px_rgba(255,42,42,0.15)] transition-all duration-300 relative group overflow-hidden"
    >
      {/* Background glow on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#ff2a2a]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-2xl bg-neutral-800/80 flex items-center justify-center text-[#ff2a2a] group-hover:bg-[#ff2a2a] group-hover:text-white transition-all duration-300 shadow-md">
          {icon}
        </div>
        <h3 className="text-xl font-black font-sans tracking-tight text-white">{title}</h3>
      </div>

      {/* Description */}
      <p className="text-neutral-400 text-sm font-medium leading-relaxed mb-6">
        {description}
      </p>

      {/* Skills list */}
      <div className="flex flex-wrap gap-2.5">
        {skills.map((skill, index) => (
          <span 
            key={index}
            className="px-3.5 py-1.5 rounded-full bg-neutral-800/50 border border-neutral-800 text-xs font-semibold text-neutral-300 group-hover:border-neutral-700/50 group-hover:bg-neutral-800/80 transition-colors"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      description: "Writing clean, optimized, and type-safe code across multiple programming paradigms and runtime environments.",
      skills: ["JavaScript", "Python", "Java"],
      delay: 100,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: "Frontend Technologies",
      description: "Designing and developing beautiful, responsive, and pixel-perfect user interfaces with modern styling frameworks.",
      skills: ["React.js", "Tailwind CSS", "HTML5", "CSS3"],
      delay: 200,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: "Backend & Database",
      description: "Developing secure RESTful APIs, server logic, and scalable database architectures for web applications.",
      skills: ["Node.js", "Express.js", "Flask", "MongoDB"],
      delay: 300,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.58 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.58 4 8 4s8-1.79 8-4M4 7c0-2.21 3.58-4 8-4s8 1.79 8 4m0 5c0 2.21-3.58 4-8 4s-8-1.79-8-4" />
        </svg>
      )
    },
    {
      title: "Cloud & Dev Tools",
      description: "Deploying and scaling cloud solutions, and streamlining developer workflow using industry-standard version control and tooling.",
      skills: ["Microsoft Azure", "Git", "GitHub", "VS Code", "Postman"],
      delay: 400,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      )
    }
  ];

  return (
    <section 
      id="skills" 
      className="bg-[#0a0a0a] pt-32 pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans border-t border-neutral-900"
    >
      {/* Abstract Design Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#ff2a2a]/10 to-transparent blur-[120px]"></div>
        <div className="absolute bottom-[10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-neutral-800/20 to-transparent blur-[140px]"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div data-aos="fade-right">
            <div className="inline-block border border-[#ff2a2a]/30 rounded-full px-5 py-1.5 text-xs text-[#ff2a2a] font-bold mb-6 bg-[#ff2a2a]/5 uppercase tracking-[0.15em]">
              Capabilities
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-none tracking-tight">
              My Tech Stack &amp;<br />
              <span className="text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.4)]">Creative Toolset</span>
            </h2>
          </div>
          <div data-aos="fade-left" data-aos-delay="200" className="max-w-md">
            <p className="text-neutral-400 font-medium leading-relaxed">
              Combining engineering rigor with visual storytelling, I design and develop full-stack applications with high aesthetic polish and performance.
            </p>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {skillCategories.map((category, index) => (
            <SkillCard 
              key={index}
              title={category.title}
              description={category.description}
              skills={category.skills}
              delay={category.delay}
              icon={category.icon}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
