import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { Terminal, Cpu, Binary } from 'lucide-react';
import { resumeData } from '@/resumeData';

gsap.registerPlugin(ScrollTrigger);

// Icons that represent Technical Foundations
const icons = [<Binary className="w-6 h-6" />, <Terminal className="w-6 h-6" />, <Cpu className="w-6 h-6" />];

const qualifications = resumeData.education.map((item, index) => ({
    id: index + 1,
    title: item.degree,
    institution: item.institution,
    status: "COMPLETED",
    description: item.description, // ✅ now sourced from resumeData
    icon: icons[index % icons.length],
}));

export default function Qualifications() {
    const sectionRef = useRef<HTMLElement | null>(null);
    const cardsRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".qual-header",
                { opacity: 0, x: -50 },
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

            if (cardsRef.current) {
                gsap.fromTo(
                    cardsRef.current.children,
                    { opacity: 0, filter: "blur(10px)", y: 20 },
                    {
                        opacity: 1,
                        filter: "blur(0px)",
                        y: 0,
                        duration: 0.8,
                        stagger: 0.15,
                        ease: "expo.out",
                        scrollTrigger: {
                            trigger: cardsRef.current,
                            start: "top 75%",
                        }
                    }
                );
            }
        });

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-24 px-6 md:px-12 lg:px-24 bg-[#080808] text-white w-full relative z-30 font-mono">
            <div className="mb-16 md:mb-24 qual-header border-l-4 border-blue-600 pl-6">
                <p className="text-blue-500 uppercase tracking-[0.3em] text-xs mb-2 font-bold">
                    {">"} System.Education_Logs
                </p>
                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">
                    Academic <br /><span className="text-gray-500">Qualifications</span>
                </h2>
            </div>

            <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {qualifications.map((item) => (
                    <div
                        key={item.id}
                        className="group relative bg-[#121212] p-8 rounded-lg border border-gray-800 hover:border-blue-500/50 transition-all duration-300"
                    >
                        {/* Terminal Window Decoration */}
                        <div className="flex gap-1.5 mb-6 opacity-30 group-hover:opacity-100 transition-opacity">
                            <div className="w-2 h-2 rounded-full bg-red-500" />
                            <div className="w-2 h-2 rounded-full bg-yellow-500" />
                            <div className="w-2 h-2 rounded-full bg-green-500" />
                        </div>

                        <div className="flex items-start justify-between mb-4">
                            <div className="p-3 bg-blue-500/10 rounded-lg text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                                {item.icon}
                            </div>
                            <span className="text-[10px] bg-gray-800 px-2 py-1 rounded text-gray-400 font-bold tracking-widest">
                                [{item.status}]
                            </span>
                        </div>

                        <h3 className="text-xl font-bold mb-1 group-hover:text-blue-400 transition-colors">
                            {item.title}
                        </h3>

                        <p className="text-gray-500 text-xs mb-6 h-8">
                            {item.institution}
                        </p>

                        <div className="pt-6 border-t border-gray-800">
                            <p className="text-gray-400 leading-relaxed text-xs">
                                <span className="text-blue-500">$</span> {item.description}
                            </p>
                        </div>

                        {/* Corner Accent */}
                        <div className="absolute bottom-0 right-0 w-8 h-8 bg-blue-500/5 clip-path-polygon group-hover:bg-blue-500/20 transition-all"
                             style={{ clipPath: 'polygon(100% 0, 0% 100%, 100% 100%)' }}
                        />
                    </div>
                ))}
            </div>
        </section>
    );
}