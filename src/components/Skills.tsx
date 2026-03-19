import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { Code2, Cpu, Globe, Layers, Settings, ShieldCheck } from 'lucide-react';
import { resumeData } from '@/resumeData';

gsap.registerPlugin(ScrollTrigger);

// Mapping categories to specific technical icons
const getIcon = (category: string) => {
    switch (category.toLowerCase()) {
        case 'languages': return <Code2 className="w-6 h-6" />;
        case 'backend frameworks': return <Layers className="w-6 h-6" />;
        case 'databases': return <Settings className="w-6 h-6" />;
        case 'cloud & infrastructure': return <Globe className="w-6 h-6" />;
        case 'authentication & security': return <ShieldCheck className="w-6 h-6" />;
        default: return <Cpu className="w-6 h-6" />;
    }
};

const skillCards = resumeData.skills.map((skill, index) => ({
    id: index + 1,
    items: skill.items,
    category: skill.category,
    icon: getIcon(skill.category),
    version: `v${(index + 1).toFixed(1)}` // Visual flair for "versioned" modules
}));

export default function TechStack() {
    const sectionRef = useRef<HTMLElement | null>(null);
    const containerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".skill-header",
                { opacity: 0, y: 30 },
                {
                    opacity: 1, y: 0, duration: 1,
                    scrollTrigger: { trigger: sectionRef.current, start: "top 80%" }
                }
            );

            if (containerRef.current) {
                gsap.fromTo(
                    containerRef.current.children,
                    { opacity: 0, y: 20 },
                    {
                        opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power2.out",
                        scrollTrigger: { trigger: containerRef.current, start: "top 75%" }
                    }
                );
            }
        });
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-24 px-6 md:px-12 lg:px-24 bg-[#050505] text-white w-full relative z-30 font-mono">
            <div className="flex flex-col  mb-16 md:mb-24 skill-header">
                <p className="text-blue-500 uppercase tracking-[0.4em] text-xs mb-4 font-bold">
                    {">"} system.dependencies
                </p>
                <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter max-w-3xl leading-none">
                    Technical <br /><span className="text-gray-600">Toolbox</span>
                </h2>
            </div>

            <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {skillCards.map((skill) => (
                    <div
                        key={skill.id}
                        className="group relative bg-[#0a0a0a] p-8 rounded-xl border border-gray-900 hover:border-blue-500/40 transition-all duration-300 overflow-hidden"
                    >
                        {/* Decorative background number */}
                        <span className="absolute -right-4 -top-4 text-9xl font-black text-white/[0.02] group-hover:text-blue-500/[0.03] transition-colors pointer-events-none">
                            {skill.id}
                        </span>

                        <div className="flex justify-between items-start mb-8">
                            <div className="p-3 bg-blue-500/10 rounded-lg text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all">
                                {skill.icon}
                            </div>
                            <span className="text-[10px] text-gray-600 font-bold tracking-widest uppercase px-2 py-1 bg-gray-900 rounded">
                                {skill.version}
                            </span>
                        </div>

                        <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-tight">
                            {skill.category}
                        </h3>

                        <div className="flex flex-wrap gap-2 mt-auto">
                            {skill.items.map((item, i) => (
                                <span 
                                    key={i} 
                                    className="text-xs py-1 px-3 bg-[#111] border border-gray-800 text-gray-400 rounded-full group-hover:border-gray-700 group-hover:text-gray-200 transition-colors"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>

                        {/* Scanline hover effect */}
                        <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-blue-500 group-hover:w-full transition-all duration-500" />
                    </div>
                ))}
            </div>
        </section>
    );
}
