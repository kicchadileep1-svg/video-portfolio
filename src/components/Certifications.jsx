import React from 'react';
import { motion } from 'framer-motion';

const CertificationCard = ({ title, issuer, delay }) => {
  return (
    <motion.div
      data-aos="fade-up"
      data-aos-delay={delay}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      className="bg-neutral-900/40 backdrop-blur-md border border-neutral-800/80 rounded-2xl p-6 hover:border-[#ff2a2a]/50 hover:shadow-[0_10px_25px_rgba(255,42,42,0.1)] transition-all duration-300 flex items-start gap-4"
    >
      <div className="w-10 h-10 rounded-xl bg-neutral-800/80 flex items-center justify-center text-[#ff2a2a] shrink-0 shadow-inner">
        {/* Certificate/Badge Icon */}
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      </div>
      <div>
        <h3 className="text-white font-bold text-base mb-1.5 leading-snug">{title}</h3>
        {issuer && <p className="text-neutral-400 text-xs font-semibold uppercase tracking-wider">{issuer}</p>}
      </div>
    </motion.div>
  );
};

const Certifications = () => {
  const certificationsList = [
    {
      title: "Full Stack Development Internship Certificate",
      issuer: "Zephyr Technologies",
      delay: 100
    },
    {
      title: "Microsoft Azure Cloud Certification",
      issuer: "Cloud Technology",
      delay: 150
    },
    {
      title: "Python Programming Certification",
      issuer: "Programming",
      delay: 200
    },
    {
      title: "Front-End Development Certification",
      issuer: "Frontend",
      delay: 250
    },
    {
      title: "Design Thinking Certification",
      issuer: "Problem Solving",
      delay: 300
    },
    {
      title: "Employability Skills Certification",
      issuer: "Professional Development",
      delay: 350
    }
  ];

  return (
    <section 
      id="certifications" 
      className="bg-[#0a0a0a] pt-32 pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans border-t border-neutral-900"
    >
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#ff2a2a]/5 to-transparent blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div data-aos="fade-right">
            <div className="inline-block border border-[#ff2a2a]/30 rounded-full px-5 py-1.5 text-xs text-[#ff2a2a] font-bold mb-6 bg-[#ff2a2a]/5 uppercase tracking-[0.15em]">
              Credentials
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-none tracking-tight">
              Honors &amp;<br />
              <span className="text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.4)]">Certifications</span>
            </h2>
          </div>
          <div data-aos="fade-left" data-aos-delay="200" className="max-w-md">
            <p className="text-neutral-400 font-medium leading-relaxed">
              Professional training, industry credentials, and skill certifications acquired through verified institutes and platforms.
            </p>
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {certificationsList.map((cert, index) => (
            <CertificationCard 
              key={index}
              title={cert.title}
              issuer={cert.issuer}
              delay={cert.delay}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Certifications;
