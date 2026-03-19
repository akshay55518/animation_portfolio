import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";
import "./HeroSection.css";
import { resumeData } from "@/resumeData";
import { Download } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            smoothWheel: true,
            syncTouch: true,
        });

        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((time) => lenis.raf(time * 1000));
        gsap.ticker.lagSmoothing(0, 0);

        const canvas = canvasRef.current;
        if (!canvas) return;
        const context = canvas.getContext("2d");
        if (!context) return;

        const resizeCanvas = () => {
            const dpr = window.devicePixelRatio || 1;
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            canvas.style.width = window.innerWidth + "px";
            canvas.style.height = window.innerHeight + "px";
            context.scale(dpr, dpr);
            render();
        };

        function drawImageProp(ctx: CanvasRenderingContext2D, img: HTMLImageElement) {
            const w = window.innerWidth;
            const h = window.innerHeight;
            const iw = img.width, ih = img.height;
            const r = Math.max(w / iw, h / ih) * 1.2;
            const nw = iw * r, nh = ih * r;
            const cx = (w - nw) / 2, cy = (h - nh) / 2;

            ctx.clearRect(0, 0, w, h);
            ctx.drawImage(img, cx, cy, nw, nh);
        }

        const sequences = [
            { folder: "s1", frameCount: 240, sectionId: "#section-1" },
            { folder: "s2", frameCount: 240, sectionId: "#section-2" },
            { folder: "s3", frameCount: 240, sectionId: "#section-3" },
        ];

        const allImages: HTMLImageElement[][] = [];
        let currentSeqIndex = 0;
        let currentFrameIndex = 0;

        const pad = (n: number) => n.toString().padStart(3, '0');

        sequences.forEach((seq) => {
            const images: HTMLImageElement[] = [];
            for (let i = 1; i <= seq.frameCount; i++) {
                const img = new Image();
                img.src = `/sequence/${seq.folder}/ezgif-frame-${pad(i)}.jpg`;
                images.push(img);
            }
            allImages.push(images);
        });

        const render = () => {
            const img = allImages[currentSeqIndex]?.[currentFrameIndex];
            if (img && img.complete) drawImageProp(context, img);
        };

        window.addEventListener("resize", resizeCanvas);
        resizeCanvas();

        // ✅ text-1 must be visible immediately on page load — set before any ScrollTrigger
        gsap.set("#text-1", { opacity: 1, y: 0 });

        const triggers: ScrollTrigger[] = [];

        sequences.forEach((seq, index) => {
            const obj = { frame: 0 };
            triggers.push(gsap.to(obj, {
                frame: seq.frameCount - 1,
                snap: "frame",
                ease: "none",
                scrollTrigger: {
                    trigger: seq.sectionId,
                    start: "top top",
                    end: "bottom top",
                    scrub: 0.5,
                    onUpdate: () => {
                        currentSeqIndex = index;
                        currentFrameIndex = Math.round(obj.frame);
                        render();
                    },
                },
            }).scrollTrigger!);

            triggers.push(ScrollTrigger.create({
                trigger: seq.sectionId,
                start: "top 60%",
                end: "bottom 60%",
                onEnter: () => gsap.to(`#text-${index + 1}`, { opacity: 1, y: 0, duration: 1, ease: "power2.out" }),
                onLeave: () => gsap.to(`#text-${index + 1}`, { opacity: 0, y: -20, duration: 1, ease: "power2.out" }),
                onEnterBack: () => gsap.to(`#text-${index + 1}`, { opacity: 1, y: 0, duration: 1, ease: "power2.out" }),
                onLeaveBack: () => gsap.to(`#text-${index + 1}`, { opacity: 0, y: 20, duration: 1, ease: "power2.out" }),
            }));
        });

        return () => {
            window.removeEventListener("resize", resizeCanvas);
            lenis.destroy();
            triggers.forEach(t => t.kill());
        };
    }, []);

    return (
        <div ref={containerRef} className="hero-container bg-[#050505]">
            {/* Canvas sits BELOW everything — pointer-events:none so clicks pass through */}
            <div className="canvas-container" style={{ zIndex: 0, pointerEvents: "none" }}>
                <canvas ref={canvasRef} id="hero-canvas" className="opacity-60 saturate-50"></canvas>
            </div>

            <div className="fixed-text-container font-mono" style={{ zIndex: 50 }}>
                {/* Section 1: The Identity */}
                <div className="text-container fixed-text" id="text-1" style={{ opacity: 1, transform: 'translateY(0px)' }}>
                    <h2 className="text-white font-black tracking-tighter">
                        Hi <span className="text-blue-500 uppercase">{resumeData.personalDetails.name.split(' ')[0]}</span> Here
                    </h2>
                    <p className="text-gray-400 text-sm mt-4 tracking-widest uppercase border-r-2 border-blue-500 pr-4">
                        // {resumeData.personalDetails.title} • {resumeData.personalDetails.location}
                    </p>

                    {/* ── Resume Download Button ── */}
                    <a
                        href={resumeData.personalDetails.resumeLink}
                        download
                        className="resume-download-btn inline-flex items-center gap-3 mt-8 px-6 py-3
                                   text-xs font-bold uppercase tracking-widest
                                   border border-blue-500/40 text-blue-400 bg-transparent
                                   hover:bg-blue-500 hover:text-white hover:border-blue-400
                                   hover:shadow-[0_0_20px_rgba(59,130,246,0.5),0_0_40px_rgba(59,130,246,0.2)]
                                   active:scale-95
                                   transition-all duration-300 rounded-sm group w-fit select-none"
                    >
                        {/* Animated scan line on hover */}
                        <span
                            className="absolute inset-0 rounded-sm overflow-hidden pointer-events-none"
                            aria-hidden="true"
                        >
                            <span
                                className="absolute left-0 top-0 w-full h-[1px] bg-blue-400/60
                                           translate-y-[-100%] group-hover:translate-y-[3000%]
                                           transition-transform duration-700 ease-in-out"
                            />
                        </span>

                        <Download className="w-4 h-4 group-hover:translate-y-[2px] transition-transform duration-200" />
                        <span>download_akshay.pdf</span>

                        {/* Blinking cursor */}
                        <span className="cursor-blink w-[6px] h-[14px] bg-blue-400 group-hover:bg-white ml-1" />
                    </a>
                </div>

                {/* Section 2: Core Logic */}
                <div className="text-container fixed-text opacity-0 translate-y-10" id="text-2">
                    <h2 className="text-white font-black uppercase tracking-tighter">
                        Scalable <span className="text-blue-500">Logic</span>
                    </h2>
                    <p className="text-gray-400 text-sm mt-4 leading-relaxed max-w-md ml-auto border-r-2 border-blue-500 pr-4">
                        {">"} Building robust microservices and high-performance APIs where every millisecond matters.
                    </p>
                </div>

                {/* Section 3: The Vision */}
                <div className="text-container fixed-text opacity-0 translate-y-10" id="text-3">
                    <h2 className="text-white font-black uppercase tracking-tighter">
                        <span className="text-blue-500">Async</span> Future
                    </h2>
                    <p className="text-gray-400 text-sm mt-4 leading-relaxed max-w-md ml-auto border-r-2 border-blue-500 pr-4">
                        {">"} Turning complex problems into clean, PEP 8 compliant solutions with AWS & Docker.
                    </p>
                </div>
            </div>

            <main className="scroll-content">
                <section className="sequence-section" id="section-1"></section>
                <section className="sequence-section" id="section-2"></section>
                <section className="sequence-section" id="section-3"></section>
            </main>
        </div>
    );
}