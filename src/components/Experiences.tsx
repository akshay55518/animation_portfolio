import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { Terminal, Calendar, ChevronRight } from 'lucide-react';
import { resumeData } from '@/resumeData';

gsap.registerPlugin(ScrollTrigger);

export default function Experiences() {
    const sectionRef = useRef<HTMLElement | null>(null);
    const listRef = useRef<HTMLDivElement | null>(null);

    // Prepare experiences with specific backend tags
    const experiences = resumeData.experience.map((exp, index) => ({
        id: index + 1,
        role: exp.role,
        company: exp.company,
        period: exp.duration,
        // Mapping achievements as an array to show as logic steps
        logs: exp.achievements.slice(0, 3), 
        tag: index === 0 ? "LATEST" : "STABLE"
    }));

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".exp-header",
                { opacity: 0, x: -30 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 1,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 80%",
                    }
                }
            );

            if (listRef.current) {
                gsap.fromTo(listRef.current.children,
                    { opacity: 0, x: 20 },
                    {
                        opacity: 1,
                        x: 0,
                        duration: 0.8,
                        stagger: 0.15,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: listRef.current,
                            start: "top 75%",
                        }
                    }
                );
            }
        });
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-24 px-6 md:px-12 lg:px-24 bg-[#050505] text-white w-full relative z-30 border-t border-gray-900 font-mono">
            <div className="flex flex-col lg:flex-row gap-16">

                {/* Left Sidebar: Context */}
                <div className="w-full lg:w-1/3 exp-header">
                    <div className="flex items-center gap-2 mb-4 text-blue-500">
                        <Terminal className="w-5 h-5" />
                        <span className="uppercase tracking-[0.3em] text-xs font-bold">Trace_Career</span>
                    </div>
                    <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-8 uppercase leading-none">
                        Work<br /><span className="text-gray-600">History</span>
                    </h2>
                    <div className="p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg">
                        <p className="text-gray-400 text-sm leading-relaxed italic">
                            {resumeData.professionalSummary}
                        </p>
                    </div>
                </div>

                {/* Right Content: The "Logs" */}
                <div ref={listRef} className="w-full lg:w-2/3 flex flex-col">
                    {experiences.map((exp) => (
                        <div
                            key={exp.id}
                            className={`group relative py-12 border-b border-gray-900 last:border-0 hover:bg-white/[0.01] transition-all px-4`}
                        >
                            {/* Decorative Line */}
                            <div className="absolute left-0 top-12 bottom-12 w-[2px] bg-gray-800 group-hover:bg-blue-600 transition-colors" />

                            <div className="pl-8">
                                <div className="flex flex-wrap items-center gap-4 mb-4">
                                    <span className="text-blue-500 text-sm font-bold flex items-center gap-2">
                                        <Calendar className="w-4 h-4" /> {exp.period}
                                    </span>
                                    <span className={`text-[10px] px-2 py-0.5 rounded border ${exp.tag === 'LATEST' ? 'border-green-500/50 text-green-500' : 'border-gray-700 text-gray-500'}`}>
                                        [{exp.tag}]
                                    </span>
                                </div>

                                <h3 className="text-3xl font-bold text-white group-hover:text-blue-400 transition-colors mb-1">
                                    {exp.role}
                                </h3>
                                <h4 className="text-lg text-gray-500 mb-6 flex items-center gap-2">
                                    @ {exp.company} <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                                </h4>

                                <div className="space-y-3">
                                    {exp.logs.map((log, i) => (
                                        <div key={i} className="flex gap-3 text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                                            <span className="text-blue-900">{">"}</span>
                                            <p className="max-w-2xl">{log}</p>
                                        </div>
                                    ))}
                                </div>
                                
                                {/* Skills snippet based on role */}
                                <div className="mt-8 flex gap-2">
                                    <span className="bg-gray-900 text-gray-500 text-[10px] px-2 py-1 rounded">PYTHON</span>
                                    <span className="bg-gray-900 text-gray-500 text-[10px] px-2 py-1 rounded">DJANGO</span>
                                    <span className="bg-gray-900 text-gray-500 text-[10px] px-2 py-1 rounded">REST_API</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
