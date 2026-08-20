import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { ArrowRight, Check, Download, BrainCircuit, Clapperboard, Diamond, Target, X, Play } from 'lucide-react';
import { SITE_CONFIG } from './config';
import './index.css';

const LOGO_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuD2tRC9ejsd8AH49d8qJq_-cF-PPXJjzkSaClZ7_k-R3JAb6wxftpU8QEH6YGfs1yBAYw71KAjJPTIA_I3n8KR0Qprygw57S-zg4U9dg0j69tKKafMu4-jmCT6hPIjv8lWgDoEl-DYvnRfmx6_B3ov7ES3oYfZqDQKRczVDBAnXCthNErkS4GKeqsshwcI69fKGZ9rW9bzBs_nrlPC54qxc9OOndc1Ho754Rm4mskzKaGGTb-nb26WcdBMEylDdJfTMOnk";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const Nav = () => (
  <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-margin-desktop py-6 max-w-container-max mx-auto glass-nav border-b border-platinum" style={{ paddingLeft: 'var(--spacing-margin-desktop)', paddingRight: 'var(--spacing-margin-desktop)' }}>
    <div className="text-headline-md tracking-widest uppercase"><img src={LOGO_URL} alt="AVENTRA" style={{ height: '32px' }} /></div>
    <div className="hidden md:flex gap-8 items-center">
      {['Work', 'Services', 'Process', 'Pricing', 'About', 'Contact'].map(link => (
        <a key={link} href={`#${link.toLowerCase()}`} className="text-on-surface-variant hover-electric-text transition-colors text-label-caps" style={{ textDecoration: 'none' }}>
          {link}
        </a>
      ))}
    </div>
    <a href="#contact" className="btn-primary" style={{ padding: '12px 24px', letterSpacing: '0.1em' }}>Start a Project</a>
  </nav>
);

const Hero = () => (
  <header className="relative min-h-screen flex items-center justify-center border-b border-platinum overflow-hidden" style={{ paddingTop: '96px' }}>
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 bg-background opacity-80 z-10" style={{ backgroundColor: 'rgba(10,10,10,0.85)' }}></div>
      <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-60">
        <source src="https://assets.mixkit.co/videos/preview/mixkit-abstract-technology-connection-with-lines-and-dots-27361-large.mp4" type="video/mp4" />
      </video>
    </div>
    
    <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="relative z-20 w-full container text-center flex flex-col items-center">
      <motion.div variants={fadeUp} className="mb-12" style={{ width: '100%', maxWidth: '384px' }}>
        <img src={LOGO_URL} alt="AVENTRA Logo" className="w-full" style={{ filter: 'drop-shadow(0 25px 25px rgba(0,0,0,0.15))' }} />
      </motion.div>
      
      <motion.div variants={fadeUp} className="border border-platinum bg-surface glass-nav px-4 py-2 mb-8 inline-flex items-center gap-3" style={{ background: 'rgba(19,19,19,0.3)' }}>
        <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--on-tertiary-container)' }} className="animate-pulse"></span>
        <span className="text-label-caps text-primary tracking-widest">FIRST CUSTOMER — 50% OFF</span>
        <span className="text-label-caps text-on-surface-variant line-through" style={{ borderLeft: '1px solid rgba(255,255,255,0.1)', paddingLeft: '12px' }}>₹2,000 / AD</span>
        <span className="text-label-caps font-bold">₹999 / AD</span>
      </motion.div>
      
      <motion.div variants={fadeUp}>
        <h1 className="text-display-lg mb-6" style={{ maxWidth: '1024px', margin: '0 auto 24px auto' }}>Your Business Deserves a Powerful Advertisement.</h1>
      </motion.div>
      
      <motion.div variants={fadeUp}>
        <p className="text-body-lg text-on-surface-variant mb-12" style={{ maxWidth: '672px', margin: '0 auto 48px auto' }}>
          We create AI-powered advertisements that transform products, services and ideas into premium cinematic marketing experiences.
        </p>
        <p className="text-label-caps text-primary tracking-widest mb-12" style={{ marginBottom: '48px' }}>DURATION: 30 SEC – 1 MIN</p>
      </motion.div>
      
      <motion.div variants={fadeUp} className="flex flex-col md:flex-row gap-6">
        <a href="#contact" className="btn-primary" style={{ padding: '16px 32px', fontSize: '14px' }}>Start Your Advertisement</a>
        <a href="#work" className="btn-outline flex items-center gap-2" style={{ padding: '16px 32px', fontSize: '14px' }}>
          View Our Work <ArrowRight size={16} />
        </a>
      </motion.div>
    </motion.div>
  </header>
);

const About = () => {
  const pillars = [
    { icon: <BrainCircuit size={32} />, title: 'AI Creative Technology', desc: 'Leveraging state-of-the-art generative models to produce visuals that were previously impossible at scale.' },
    { icon: <Clapperboard size={32} />, title: 'Cinematic Storytelling', desc: 'Every frame is crafted with narrative intent, building emotional connection with your audience.' },
    { icon: <Diamond size={32} />, title: 'Premium Visuals', desc: 'An uncompromising commitment to luxury aesthetics, high contrast, and immaculate detailing.' },
    { icon: <Target size={32} />, title: 'Business Focused', desc: 'Visuals designed not just to look beautiful, but to convert viewers into customers.' },
  ];

  return (
    <section id="about" className="section-padding border-b border-platinum">
      <div className="container mx-auto">
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-display-sm mb-16" style={{ maxWidth: '896px', marginBottom: '64px' }}>
          We Don't Just Create Videos.<br /><span className="text-on-surface-variant">We Create Advertising.</span>
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-platinum" style={{ gap: '0' }}>
          {pillars.map((pillar, i) => (
            <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: i * 0.1 }} className="p-8 border-b border-r border-platinum transition-colors duration-500 hover:bg-surface" style={{ padding: '32px' }}>
              <div className="text-on-surface-variant mb-6" style={{ marginBottom: '24px' }}>{pillar.icon}</div>
              <h3 className="text-headline-md mb-4" style={{ marginBottom: '16px', fontSize: '24px', lineHeight: '32px' }}>{pillar.title}</h3>
              <p className="text-body-md text-on-surface-variant">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<any>(null);
  
  const categories = ['All', 'Product Ads', 'AI Videos', 'Animation', 'Social Ads', 'Brand Campaigns'];
  
  const projects = [
    { id: 1, title: 'E-V Velocity', category: 'Brand Campaigns', type: 'AVENTRA Concept', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNAZH1_-eD5VBqu0_zvLcB5u7fvDA9JYmQuVfvJ5mx_paAKXE5IgYVJUgoDYKEwWbIKWPKcbJ3JfnG8QVpDA4lTBAwHXxlXXM9NpwCX_puRtVPCvOZvNaDe1nFjbOzf-T4RBi0m_42o6VD1QwIFIE20fnoj6h5rjPOmLCWzL5y9whqmVizo0Fb9GvUl3K1uKS68q_fmwkkVPhibxEC01DkQR2gXxDks60UMlEkmcXoh-woVWlMSOsCig', size: 'large', video: true },
    { id: 2, title: 'Chronos Watch', category: 'Product Ads', type: 'AVENTRA Concept', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAM-6UJgqqVX5VWENZfh71V_KbxZfblVOTc8QBaYxtzHkhaTM9vtHTyeo4XDsBF6FfFtNv8Wq0AGYtkJzaU3lozpKCpCBPZG3Rhorshn69DyExVSMye4l1YgP8ukcp6DpTouA7Bxp44NjmCdPzl7s5h31YuD8j6eBOmCPcs-vJ939ErszI-MDOmxAqc7dJzb7xv7bEwBA4QOFRrJRZZJ18uBxLvva1EMHoPjeuiTV1mwo8b005EtxQenQ', size: 'small', video: false },
    { id: 3, title: 'Villa Noir', category: 'Social Ads', type: 'AVENTRA Concept', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDTysxjSUfkPGCNwd2zQaM0swpfh2l0NBIpUfEBwySvREAB_2yOX0JIECmRdLXwCHRRmB0lVZADcTUO4OCY5E6_GOxBWwvWcU6rZQ7lPhwl8_tUKrulRvH061haGmS_LGq0SrenPFSvm_wZ7gURN5Quj0rl8sFlI4WMVyUwfcAomHBGy8tnr9r2Q9zgjaFZZOpA0-DC_dzxuYWM9f-WdHm0lFUR4ZxCZLvif4XbUI4R1t-I8w0yy4fOgQ', size: 'small', video: true },
    { id: 4, title: 'Liquid Metal', category: 'Animation', type: 'AVENTRA Concept', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAAEUP5akz4tXUMyDBzAX4NANblOvxPkZGbopJsI8eovX8Xrtrl_HpmYkRiiOn6ov6U1gEF8Nsor69FJXxjYmM8uSEj0UrQxSxbLHqtljedNb8C6ylJ1YPB9swodPCFRFX4deyyF7W_qG257PmVldLKjqAFQbi9Ogo89OU4bR63tm_dwmPuanwAAGe1b0Y98ptom1yqpcyrRlPWXDPKQL0vGZVs6Jzs9Pl0gnHkViduf2nHx-5_Qg66wQ', size: 'small', video: true },
    { id: 5, title: 'Noir Essence', category: 'Product Ads', type: 'AVENTRA Concept', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiF99Awg1B4w1Y4DQC5C6SFL5Og0Egyako5glI_xHuI1kJ32PHNQszimxp25mw1Urp_7vRRBC8bI5NExwMHeOY1inlwkxIajVolRi2NObU2t0oGmG9XLVFKSOTdXTV7tpjYyAKa3x_uzVDzk_9QlILT0_O6-CAvA0NK2pCAuJxptCETfwqIsUtFCsstV8_KtRXsh-Pn9S_YP-_R2kdofzvFrG-TuoBJyvQt-Szz8Skn0NBUtBZIt8sKQ', size: 'small', video: false },
    { id: 6, title: 'Future Tech', category: 'AI Videos', type: 'AVENTRA Concept', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-l5sv3Pp8vhVda1WliykbwlbuRz5ume1ZXq3JVkQQHpqBZCbGNp6_V5GTojLLO7FqQXfQynqTLcMa4uEbWaN7Hym91sXTO68yXNVMEoHjFDFQgtq8-m5S1YXVdcnURrPi1Hx4l3su9PUpUkVv9ro5D2K-0e0EQgT05DGRfwSIWV6eZXCNwrtbC8nOz8Q76HR-g3u441XjgaSkrw-3Ls0DIg8gWuwh2XaTkOoNKqdugdRfd6jCWRJDQg', size: 'large', video: true }
  ];

  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="work" className="section-padding border-b border-platinum">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end mb-16 gap-8" style={{ marginBottom: '64px' }}>
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-display-sm">Selected Works</motion.h2>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="flex flex-wrap gap-6 border-b border-platinum pb-2" style={{ gap: '24px' }}>
            {categories.map(cat => (
              <button 
                key={cat} 
                onClick={() => setFilter(cat)}
                className={`text-label-caps transition-colors ${filter === cat ? 'text-primary' : 'text-on-surface-variant hover-electric-text'}`}
                style={{ paddingBottom: '4px', borderBottom: filter === cat ? '2px solid var(--primary)' : '2px solid transparent', background: 'none', cursor: 'pointer' }}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>
        
        <motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[300px]" style={{ gridAutoRows: '300px', gap: '24px' }}>
          <AnimatePresence>
            {filtered.map((project) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                key={project.id} 
                className={`relative border border-platinum group overflow-hidden bg-surface cursor-pointer ${project.size === 'large' ? 'md:col-span-8 row-span-2' : 'md:col-span-4 row-span-1'}`}
                onClick={() => setSelectedProject(project)}
              >
                <img src={project.img} alt={project.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" style={{ background: 'linear-gradient(to top, var(--background), transparent)' }}></div>
                
                {project.video && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 rounded-full bg-on-tertiary-container flex items-center justify-center" style={{ borderRadius: '50%', background: 'var(--on-tertiary-container)' }}>
                      <Play fill="white" className="text-white ml-1" />
                    </div>
                  </div>
                )}
                
                <div className="absolute bottom-8 left-8">
                  <span className="text-label-caps text-on-tertiary-container uppercase tracking-widest block mb-2">{project.type}</span>
                  <h3 className="text-headline-md" style={{ fontSize: project.size === 'large' ? '32px' : '24px' }}>{project.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background" style={{ background: 'rgba(10,10,10,0.95)' }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div 
              initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 50, opacity: 0 }}
              className="bg-surface border border-platinum max-w-5xl w-full relative overflow-hidden" 
              style={{ maxHeight: '90vh' }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="absolute top-4 right-4 z-10 p-2 bg-background/50 glass-nav border border-platinum hover:bg-on-tertiary-container transition-colors" onClick={() => setSelectedProject(null)}>
                <X />
              </button>
              
              <div className="w-full h-[50vh] relative" style={{ height: '50vh', position: 'relative' }}>
                <img src={selectedProject.img} alt={selectedProject.title} loading="lazy" className="w-full h-full object-cover" />
                {selectedProject.video && (
                  <div className="absolute inset-0 flex items-center justify-center bg-background/30">
                    <div className="w-20 h-20 rounded-full bg-on-tertiary-container flex items-center justify-center" style={{ borderRadius: '50%', background: 'var(--on-tertiary-container)' }}>
                      <Play fill="white" size={32} className="text-white ml-2" />
                    </div>
                  </div>
                )}
              </div>
              
              <div className="p-8 md:p-12" style={{ padding: '48px' }}>
                <span className="text-label-caps text-on-tertiary-container uppercase tracking-widest block mb-2">{selectedProject.type} | {selectedProject.category}</span>
                <h2 className="text-display-sm mb-6">{selectedProject.title}</h2>
                <p className="text-body-lg text-on-surface-variant mb-8 max-w-3xl">This is a concept advertisement demonstrating AVENTRA's capabilities in generating premium, cinematic visuals using AI technology. The project emphasizes high-end aesthetics, lighting precision, and luxury corporate styling.</p>
                
                <a href="#contact" className="btn-primary" onClick={() => setSelectedProject(null)}>Discuss a Similar Project</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const Services = () => {
  const services = [
    { id: '01', title: 'AI Video Advertisements', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-l5sv3Pp8vhVda1WliykbwlbuRz5ume1ZXq3JVkQQHpqBZCbGNp6_V5GTojLLO7FqQXfQynqTLcMa4uEbWaN7Hym91sXTO68yXNVMEoHjFDFQgtq8-m5S1YXVdcnURrPi1Hx4l3su9PUpUkVv9ro5D2K-0e0EQgT05DGRfwSIWV6eZXCNwrtbC8nOz8Q76HR-g3u441XjgaSkrw-3Ls0DIg8gWuwh2XaTkOoNKqdugdRfd6jCWRJDQg' },
    { id: '02', title: 'Product Advertising', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiF99Awg1B4w1Y4DQC5C6SFL5Og0Egyako5glI_xHuI1kJ32PHNQszimxp25mw1Urp_7vRRBC8bI5NExwMHeOY1inlwkxIajVolRi2NObU2t0oGmG9XLVFKSOTdXTV7tpjYyAKa3x_uzVDzk_9QlILT0_O6-CAvA0NK2pCAuJxptCETfwqIsUtFCsstV8_KtRXsh-Pn9S_YP-_R2kdofzvFrG-TuoBJyvQt-Szz8Skn0NBUtBZIt8sKQ' },
    { id: '03', title: 'AI Product Animation', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAAEUP5akz4tXUMyDBzAX4NANblOvxPkZGbopJsI8eovX8Xrtrl_HpmYkRiiOn6ov6U1gEF8Nsor69FJXxjYmM8uSEj0UrQxSxbLHqtljedNb8C6ylJ1YPB9swodPCFRFX4deyyF7W_qG257PmVldLKjqAFQbi9Ogo89OU4bR63tm_dwmPuanwAAGe1b0Y98ptom1yqpcyrRlPWXDPKQL0vGZVs6Jzs9Pl0gnHkViduf2nHx-5_Qg66wQ' },
    { id: '04', title: 'Social Media Ads', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNAZH1_-eD5VBqu0_zvLcB5u7fvDA9JYmQuVfvJ5mx_paAKXE5IgYVJUgoDYKEwWbIKWPKcbJ3JfnG8QVpDA4lTBAwHXxlXXM9NpwCX_puRtVPCvOZvNaDe1nFjbOzf-T4RBi0m_42o6VD1QwIFIE20fnoj6h5rjPOmLCWzL5y9whqmVizo0Fb9GvUl3K1uKS68q_fmwkkVPhibxEC01DkQR2gXxDks60UMlEkmcXoh-woVWlMSOsCig' },
    { id: '05', title: 'Promotional Videos', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDTysxjSUfkPGCNwd2zQaM0swpfh2l0NBIpUfEBwySvREAB_2yOX0JIECmRdLXwCHRRmB0lVZADcTUO4OCY5E6_GOxBWwvWcU6rZQ7lPhwl8_tUKrulRvH061haGmS_LGq0SrenPFSvm_wZ7gURN5Quj0rl8sFlI4WMVyUwfcAomHBGy8tnr9r2Q9zgjaFZZOpA0-DC_dzxuYWM9f-WdHm0lFUR4ZxCZLvif4XbUI4R1t-I8w0yy4fOgQ' },
    { id: '06', title: 'Product Launch Campaigns', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAM-6UJgqqVX5VWENZfh71V_KbxZfblVOTc8QBaYxtzHkhaTM9vtHTyeo4XDsBF6FfFtNv8Wq0AGYtkJzaU3lozpKCpCBPZG3Rhorshn69DyExVSMye4l1YgP8ukcp6DpTouA7Bxp44NjmCdPzl7s5h31YuD8j6eBOmCPcs-vJ939ErszI-MDOmxAqc7dJzb7xv7bEwBA4QOFRrJRZZJ18uBxLvva1EMHoPjeuiTV1mwo8b005EtxQenQ' }
  ];

  return (
    <section id="services" className="section-padding border-b border-platinum">
      <div className="container mx-auto">
        <div className="flex justify-between items-end mb-16" style={{ marginBottom: '64px' }}>
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-display-sm">Capabilities</motion.h2>
          <a href="#contact" className="hidden md:inline-flex border-b border-platinum text-label-caps hover-electric-text pb-1 transition-colors" style={{ textDecoration: 'none' }}>Discuss a Project</a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <motion.div key={svc.id} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: i * 0.1 }} className="relative border border-platinum overflow-hidden flex flex-col justify-end p-8 transition-colors duration-500 cursor-pointer" style={{ height: '384px', padding: '32px' }} onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--on-tertiary-container)'} onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}>
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10" style={{ background: 'linear-gradient(to top, var(--background), transparent)' }}></div>
              <img src={svc.img} alt={svc.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50 z-0 transition-transform duration-700 hover:scale-105" />
              <div className="relative z-20">
                <span className="text-label-caps text-on-tertiary-container block mb-2" style={{ marginBottom: '8px' }}>{svc.id}</span>
                <h3 className="text-headline-md" style={{ fontSize: '24px', lineHeight: '32px' }}>{svc.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BeforeAfter = () => {
  const [sliderPos, setSliderPos] = useState(50);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    let clientX = 0;
    
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
    } else {
      clientX = e.clientX;
    }
    
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPos(percent);
  };

  return (
    <section className="section-padding border-b border-platinum bg-surface-lowest">
      <div className="container mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-16" style={{ maxWidth: '768px', marginBottom: '64px' }}>
          <h2 className="text-display-sm mb-6" style={{ marginBottom: '24px' }}>From Ordinary Product to Premium Advertisement.</h2>
          <p className="text-body-lg text-on-surface-variant">Your product already has value. We create the cinematic visual experience that makes people notice it.</p>
        </motion.div>
        
        <div 
          className="relative w-full overflow-hidden border border-platinum select-none" 
          style={{ height: '600px', cursor: 'ew-resize' }}
          onMouseMove={handleMove}
          onTouchMove={handleMove}
        >
          {/* AFTER IMAGE (Background) */}
          <div className="absolute inset-0">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0dVI-AJr_Rb5gYSnYdhlRI5BcTVezUKK6JgGOJ26eOeSkwXX_xg7iFJWyUM-V3nzX3s222uDFATfME0YY0XbG8l4Y7JJwXax_ywDJp5Ous-mNSyjrQTsODVXOY1Y9YzKSID_l0y7PuGCgy7zTfuL1Iin-Iah4cyEsOj_m2YSWUZMLAFaRc2YEO9dH5vKvhaCBGXvzmEos_6zoCTkbgIIwqOZ8eEsV5k4WEGncqA_Kpg7NY0g1k3u3VQ" 
              alt="After" 
              loading="lazy"
              className="w-full h-full object-cover" 
            />
            <div className="absolute z-20 top-6 right-6 px-3 py-1 bg-background/80 glass-nav border border-on-tertiary-container" style={{ top: '24px', right: '24px', padding: '4px 12px', background: 'rgba(10,10,10,0.8)' }}>
              <span className="text-label-caps text-on-tertiary-container">After: AVENTRA Ad</span>
            </div>
          </div>
          
          {/* BEFORE IMAGE (Foreground, Clipped) */}
          <div className="absolute inset-0" style={{ clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)` }}>
            <div className="w-full h-full bg-background flex items-center justify-center relative">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDH2iP9feO381swEhJhQzGbKZiBIBNkBpMYV9KAGSpqy_B61Cid6TSOAJ7Anlz_vSIPzElddSbqjiSiLe19OoxVBYt2WRvUWXCYFkHwzOhjaRi0CXF1xgT-BpnZvfAplJ45CNOgmUPqZOsYkeykQrMDbCLwzcecFHdRMWfdsJv8wcsZqZouUk27GxWRXO3ZXiUe7dJn8Cle5E23cL0Vxs4NQDVPjZDomC_-cc3kbjlETZDnFG72_u4rjw" 
                alt="Before" 
                loading="lazy"
                className="w-full h-full object-cover grayscale opacity-50"
                style={{ filter: 'grayscale(100%)' }}
              />
              <div className="absolute z-20 top-6 left-6 px-3 py-1 bg-surface/50 glass-nav border border-platinum" style={{ top: '24px', left: '24px', padding: '4px 12px' }}>
                <span className="text-label-caps text-on-surface-variant">Before: Standard Photo</span>
              </div>
            </div>
          </div>
          
          {/* SLIDER HANDLE */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-primary cursor-ew-resize flex items-center justify-center" 
            style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
          >
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-lg" style={{ borderRadius: '50%' }}>
              <div className="flex gap-1" style={{ gap: '2px' }}>
                <div className="w-0.5 h-3 bg-background" style={{ width: '2px', height: '12px' }}></div>
                <div className="w-0.5 h-3 bg-background" style={{ width: '2px', height: '12px' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    { num: '01', title: 'SEND YOUR PRODUCT', desc: 'Provide images or descriptions.' },
    { num: '02', title: 'SHARE YOUR VISION', desc: 'Brief alignment on tone & style.' },
    { num: '03', title: 'WE CREATE', desc: 'AI generation & cinematic editing.' },
    { num: '04', title: 'RECEIVE YOUR AD', desc: 'Final delivery in all formats.' },
  ];

  return (
    <section id="process" className="section-padding border-b border-platinum">
      <div className="container mx-auto text-center mb-24" style={{ marginBottom: '96px' }}>
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-display-sm mb-6" style={{ marginBottom: '24px' }}>The Process.</motion.h2>
        <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto" style={{ maxWidth: '672px', margin: '0 auto' }}>A streamlined, professional approach to delivering high-end advertising content.</p>
      </div>
      
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 relative" style={{ gap: '0' }}>
          <div className="hidden md:block absolute bg-platinum" style={{ top: '48px', left: '0', width: '100%', height: '1px', backgroundColor: 'rgba(255,255,255,0.1)', zIndex: 0 }}></div>
          
          {steps.map((step, i) => (
            <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: i * 0.1 }} className="relative z-10 flex flex-col items-center text-center px-6 mb-12 md:mb-0" style={{ padding: '0 24px', marginBottom: '48px' }}>
              <div className="bg-background border border-platinum flex items-center justify-center transition-colors duration-300 hover:bg-surface hover:border-on-tertiary-container" style={{ width: '96px', height: '96px', marginBottom: '32px' }}>
                {i === 3 ? <Download size={32} className="text-on-tertiary-container" /> : <span className="text-label-caps" style={{ fontSize: '20px' }}>{step.num}</span>}
              </div>
              <h3 className="text-headline-md mb-4" style={{ fontSize: '20px', lineHeight: '28px', marginBottom: '16px' }}>{step.title}</h3>
              <p className="text-body-md text-on-surface-variant">{step.desc}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-16" style={{ marginTop: '64px' }}>
          <a href="#contact" className="btn-primary" style={{ padding: '16px 32px' }}>Start My Advertisement</a>
        </div>
      </div>
    </section>
  );
};

const Pricing = () => (
  <section id="pricing" className="section-padding border-b border-platinum bg-surface" style={{ background: 'rgba(19, 19, 19, 0.3)' }}>
    <div className="container mx-auto flex flex-col lg:flex-row items-center gap-16" style={{ gap: '64px' }}>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="lg:w-1/2" style={{ width: '100%' }}>
        <h2 className="text-display-sm mb-6" style={{ marginBottom: '24px' }}>Exceptional Value for Early Adopters.</h2>
        <p className="text-body-lg text-on-surface-variant mb-8" style={{ marginBottom: '32px' }}>Access agency-tier advertising without the traditional agency overhead. We are offering an exclusive promotional rate for our first clients.</p>
        <div className="flex flex-wrap gap-4" style={{ gap: '16px' }}>
          {['No Hidden Fees', 'Fast Turnaround', 'Full Commercial Rights'].map(tag => (
            <span key={tag} className="border border-platinum px-4 py-2 text-label-caps text-on-surface-variant" style={{ padding: '8px 16px' }}>{tag}</span>
          ))}
        </div>
      </motion.div>
      
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="lg:w-1/2 w-full" style={{ width: '100%' }}>
        <div className="border border-platinum bg-background relative" style={{ padding: '64px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}>
          <div className="absolute bg-on-tertiary-container text-white" style={{ top: '-16px', left: '40px', padding: '8px 16px' }}>
            <span className="text-label-caps font-bold tracking-widest">50% OFF — FIRST CUSTOMER</span>
          </div>
          
          <h3 className="text-headline-md mb-2 mt-4">PROFESSIONAL AI AD</h3>
          <p className="text-label-caps text-on-surface-variant mb-8" style={{ marginBottom: '32px' }}>30 SEC – 1 MIN Cinematic Edit</p>
          
          <div className="flex items-end gap-4 border-b border-platinum" style={{ marginBottom: '40px', paddingBottom: '40px', gap: '16px' }}>
            <span className="text-display-lg" style={{ lineHeight: 1 }}>₹999</span>
            <span className="text-headline-md text-on-surface-variant line-through mb-2" style={{ marginBottom: '8px' }}>₹2,000</span>
          </div>
          
          <ul className="mb-12" style={{ marginBottom: '48px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              'AI-powered advertisement',
              'Creative concept & execution',
              'Cinematic visuals & lighting',
              'Product-focused advertising',
              'Social-media-ready output (Insta, FB, YouTube)'
            ].map((feat, i) => (
              <li key={i} className="flex items-start gap-4" style={{ gap: '16px' }}>
                <Check className="text-on-tertiary-container" size={20} />
                <span className="text-body-md text-on-surface-variant">{feat}</span>
              </li>
            ))}
          </ul>
          
          <a href="#contact" className="btn-primary text-center block w-full" style={{ padding: '20px', width: '100%', boxSizing: 'border-box' }}>
            Claim My ₹999 Ad
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

const Contact = () => {
  const [status, setStatus] = React.useState('');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Thank you. Your project request has been received. AVENTRA will contact you shortly.');
  };

  return (
    <section id="contact" className="section-padding border-b border-platinum">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24" style={{ gap: '96px' }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <h2 className="text-display-sm mb-8" style={{ marginBottom: '32px' }}>Start the Vision.</h2>
          <p className="text-body-lg text-on-surface-variant mb-12" style={{ marginBottom: '48px' }}>Submit your project details, and our creative directors will review your brief within 24 hours.</p>
          
          <div className="border-l border-platinum pl-8" style={{ paddingLeft: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <h4 className="text-label-caps text-on-surface-variant mb-2" style={{ marginBottom: '8px' }}>Email</h4>
              <p className="text-body-lg"><a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover-electric-text">{SITE_CONFIG.contact.email}</a></p>
            </div>
            <div>
              <h4 className="text-label-caps text-on-surface-variant mb-2" style={{ marginBottom: '8px' }}>Location</h4>
              <p className="text-body-lg">{SITE_CONFIG.contact.location}</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          {status ? (
            <div className="border border-on-tertiary-container bg-surface p-8" style={{ padding: '32px' }}>
              <p className="text-body-lg text-on-tertiary-container">{status}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
              <div className="relative">
                <input required type="text" id="name" placeholder="Full Name" className="w-full bg-transparent border-0 border-b border-platinum py-4 text-body-lg text-on-surface" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', padding: '16px 0', width: '100%' }} />
              </div>
              <div className="relative">
                <input required type="text" id="business" placeholder="Business / Brand Name" className="w-full bg-transparent border-0 border-b border-platinum py-4 text-body-lg text-on-surface" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', padding: '16px 0', width: '100%' }} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10" style={{ gap: '40px' }}>
                <div className="relative">
                  <input required type="email" id="email" placeholder="Email Address" className="w-full bg-transparent border-0 border-b border-platinum py-4 text-body-lg text-on-surface" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', padding: '16px 0', width: '100%' }} />
                </div>
                <div className="relative">
                  <input required type="tel" id="phone" placeholder="Phone / WhatsApp" className="w-full bg-transparent border-0 border-b border-platinum py-4 text-body-lg text-on-surface" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', padding: '16px 0', width: '100%' }} />
                </div>
              </div>
              <div className="relative">
                <textarea required id="project" placeholder="Advertising Requirement & Project Details" rows={4} className="w-full bg-transparent border-0 border-b border-platinum py-4 text-body-lg text-on-surface" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', padding: '16px 0', width: '100%', resize: 'none' }}></textarea>
              </div>
              
              <button type="submit" className="btn-outline flex items-center justify-center gap-3 mt-8" style={{ marginTop: '32px', padding: '16px 40px', width: 'max-content' }}>
                Submit Inquiry <ArrowRight size={16} />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-primary-container section-padding border-t border-platinum">
    <div className="container mx-auto grid grid-cols-1 md:grid-cols-12" style={{ gap: '32px' }}>
      <div className="md:col-span-6 flex flex-col justify-between">
        <div className="text-headline-lg uppercase mb-8" style={{ marginBottom: '32px' }}><img src={LOGO_URL} alt="AVENTRA" style={{ height: '40px' }} /></div>
        <p className="text-on-surface-variant text-body-md" style={{ maxWidth: '384px' }}>
          © 2024 AVENTRA. All rights reserved. Crafted for the visionaries.
        </p>
      </div>
      <div className="md:col-span-6 flex md:justify-end items-start gap-12 mt-12 md:mt-0" style={{ gap: '48px' }}>
        <div className="flex flex-col" style={{ gap: '16px' }}>
          <span className="text-label-caps text-on-surface-variant mb-2" style={{ marginBottom: '8px' }}>Socials</span>
          {Object.entries(SITE_CONFIG.socials).map(([name, url]) => (
            <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="text-on-surface-variant text-body-md hover-electric-text transition-colors capitalize" style={{ textDecoration: 'none' }}>{name}</a>
          ))}
        </div>
        <div className="flex flex-col" style={{ gap: '16px' }}>
          <span className="text-label-caps text-on-surface-variant mb-2" style={{ marginBottom: '8px' }}>Legal</span>
          <a href={SITE_CONFIG.legal.privacyPolicy} className="text-on-surface-variant text-body-md hover-electric-text transition-colors" style={{ textDecoration: 'none' }}>Privacy Policy</a>
          <a href={SITE_CONFIG.legal.termsOfService} className="text-on-surface-variant text-body-md hover-electric-text transition-colors" style={{ textDecoration: 'none' }}>Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

const App = () => (
  <div className="app-container">
    <Nav />
    <Hero />
    <About />
    <Services />
    <BeforeAfter />
    <Portfolio />
    <Process />
    <Pricing />
    <Contact />
    <Footer />
  </div>
);

export default App;
