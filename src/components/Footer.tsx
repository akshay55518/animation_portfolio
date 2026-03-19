import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { Github, Linkedin, Instagram, FileText, ArrowUp, Mail } from 'lucide-react';
import { resumeData } from '@/resumeData';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
    const footerRef = useRef(null);
    const textRef = useRef(null);
    const [hovered, setHovered] = useState(false);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(textRef.current,
                { opacity: 0, scale: 0.95 },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 1.2,
                    ease: "expo.out",
                    scrollTrigger: {
                        trigger: footerRef.current,
                        start: "top 85%",
                    }
                }
            );
        });
        return () => ctx.revert();
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer ref={footerRef} className="py-20 px-6 md:px-12 lg:px-24 bg-[#050505] text-white w-full relative z-30 overflow-hidden border-t border-gray-900 font-mono">
            
            {/* Top Section: CTA */}
            <div className="flex flex-col items-center justify-center text-center mb-24">
                <div className="flex items-center gap-3 mb-8 bg-blue-500/10 px-4 py-2 rounded-full border border-blue-500/20">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-blue-400 text-xs font-bold uppercase tracking-widest">System Status: Available for New Logic</span>
                </div>

                {/* Heading wrapper — image sits behind, text on top */}
                <div
                    className="relative inline-flex items-center justify-center mb-10 cursor-default"
                    onMouseEnter={() => setHovered(true)}
                    onMouseLeave={() => setHovered(false)}
                >
                    <h2
                        ref={textRef}
                        className="relative z-10 text-6xl md:text-[5rem] font-black tracking-tighter leading-none text-white transition-colors duration-500 uppercase px-10 py-6"
                        style={{ textShadow: hovered ? '0 0 40px rgba(59,130,246,0.4)' : 'none' }}
                    >
                        Build<br />Together
                    </h2>
                </div>

                <a 
                    href={`mailto:${resumeData.personalDetails.email}`} 
                    className="group flex items-center gap-4 text-xl md:text-3xl text-gray-400 hover:text-white transition-all interactable"
                >
                    <Mail className="w-6 h-6 text-blue-500 group-hover:scale-110 transition-transform" />
                    <span className="border-b border-gray-800 pb-1 group-hover:border-blue-500 transition-all">
                        {resumeData.personalDetails.email}
                    </span>
                </a>
            </div>

            {/* Bottom Section: Links & Meta */}
            <div className="flex flex-col md:flex-row justify-between items-end pt-12 border-t border-gray-900">
                
                {/* Social Links */}
                <div className="flex flex-wrap gap-x-10 gap-y-4 mb-8 md:mb-0">
                    <a 
                        href={resumeData.personalDetails.resumeLink} 
                        className="flex items-center gap-2 text-gray-500 hover:text-blue-500 transition-colors text-xs font-bold uppercase tracking-widest group"
                    >
                        <FileText className="w-4 h-4 transition-transform group-hover:scale-110" /> 
                        Akshay.pdf
                    </a>

                    <a 
                        href={resumeData.personalDetails.linkedin} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="flex items-center gap-2 text-gray-500 hover:text-[#0077B5] transition-colors text-xs font-bold uppercase tracking-widest group"
                    >
                        <Linkedin className="w-4 h-4 transition-transform group-hover:scale-110" /> 
                        LinkedIn
                    </a>

                    <a 
                        href={resumeData.personalDetails.github} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest group"
                    >
                        <Github className="w-4 h-4 transition-transform group-hover:scale-110" /> 
                        GitHub
                    </a>

                    <a 
                        href={resumeData.personalDetails.instagram} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="flex items-center gap-2 text-gray-500 hover:text-[#E1306C] transition-colors text-xs font-bold uppercase tracking-widest group"
                    >
                        <Instagram className="w-4 h-4 transition-transform group-hover:scale-110" /> 
                        Instagram
                    </a>
                </div>

                {/* Meta Info & Back to Top */}
                <div className="flex flex-col items-end gap-4">
                    <button 
                        onClick={scrollToTop} 
                        className="group flex items-center gap-2 text-blue-500 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest mb-2"
                    >
                        <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" /> 
                        Return_to_Init
                    </button>
                    <div className="text-right">
                        <p className="text-gray-600 text-[10px] uppercase tracking-widest">
                            Built with Django Logic & React Speed
                        </p>
                        <p className="text-gray-400 text-xs mt-1">
                            © {new Date().getFullYear()} {resumeData.personalDetails.name.toUpperCase()} // ALL_SYSTEMS_GO
                        </p>
                    </div>
                </div>
            </div>

            {/* Subtle Terminal Glow */}
            <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-full h-48 bg-blue-600/10 blur-[120px] pointer-events-none" />
        </footer>
    );
}
