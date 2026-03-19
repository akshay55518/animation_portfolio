import { useState } from 'react';
import { ArrowUpRight, Cpu, Database, Server } from 'lucide-react';
import { resumeData } from '@/resumeData';

type FeaturedProject = {
  id: number;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  frameworks: string[];
  image: string;
};

// Curated images matched to each project's theme
const projectImages = [
  // AirBooking Platform — flight / travel UI
  'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2670&auto=format&fit=crop',
  // Employee Location Tracker — dashboard / analytics
  'https://images.unsplash.com/photo-1551288049-bbbda536639a?q=80&w=2670&auto=format&fit=crop',
  // Authentication System — security / lock / code
  'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=2670&auto=format&fit=crop',
  // Driver Fatigue Detection — eye / vision / camera
  'https://images.unsplash.com/photo-1587614382346-4ec70e388b28?q=80&w=2670&auto=format&fit=crop',
  // Hand Gesture Controller — hand / gesture
  'https://images.unsplash.com/photo-1527430253228-e93688616381?q=80&w=2670&auto=format&fit=crop',
  // Object Learning System — computer vision / neural
  'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2670&auto=format&fit=crop',
];

const projects: FeaturedProject[] = resumeData.projects.slice(0, 4).map((project, index) => ({
  id: index + 1,
  title: project.title,
  category: project.category,
  description: project.description,
  highlights: [...project.highlights],
  frameworks: [...project.frameworks],
  image: projectImages[index] ?? projectImages[projectImages.length - 1],
}));

function TechnicalDeepDive({ project }: { project: FeaturedProject }) {
  return (
    <div className="grid gap-4 rounded-xl border border-blue-500/20 bg-[#0f0f0f] p-4 lg:grid-cols-2">
      <div>
        <h4 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-400">
          <Server className="h-4 w-4 text-blue-500" />
          Highlights
        </h4>
        <ul className="space-y-2 text-sm text-gray-400">
          {project.highlights.slice(0, 3).map((item) => (
            <li key={item} className="rounded-md border border-gray-800 bg-[#111] p-2.5">
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-400">
          <Cpu className="h-4 w-4 text-blue-500" />
          Stack
        </h4>
        <div className="flex flex-wrap gap-2">
          {project.frameworks.map((framework) => (
            <span
              key={framework}
              className="rounded-full border border-gray-700 bg-[#111] px-3 py-1 text-xs text-gray-300"
            >
              {framework}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function FeaturedProjects() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <section
      className="w-full bg-[#050505] py-24 px-6 md:px-12 lg:px-24 relative z-30 border-t border-gray-900 font-mono"
      id="featured-projects"
    >
      <div className="mb-12">
        <p className="mb-3 text-xs uppercase tracking-[0.25em] text-blue-500 font-bold">{'>'} system.projects</p>
        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none text-white">
          Featured <br />
          <span className="text-gray-600">Projects</span>
        </h2>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project) => {
          const isExpanded = expandedId === project.id;

          return (
            <article
              key={project.id}
              className="rounded-2xl border border-gray-800 bg-[#0a0a0a] p-5 sm:p-6 hover:border-blue-500/40 transition-all duration-300"
            >
              <div className="flex flex-col gap-6">
                <div className="w-full overflow-hidden rounded-xl border border-gray-800">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-56 w-full object-cover opacity-70 transition-all duration-500 hover:scale-105 hover:opacity-100"
                  />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-blue-500">{project.category}</p>
                  <h3 className="mt-2 text-xl font-semibold text-white sm:text-2xl">{project.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-400">{project.description}</p>
                  <p className="mt-4 text-sm text-gray-300">{project.frameworks.slice(0, 4).join(' • ')}</p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : project.id)}
                      className="inline-flex items-center gap-2 rounded-md bg-blue-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-600"
                    >
                      {isExpanded ? 'Hide Details' : 'View Architecture'}
                      <Server className="h-4 w-4" />
                    </button>

                    <a
                      href={resumeData.personalDetails.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-gray-700 px-4 py-2 text-sm font-medium text-gray-300 transition-colors hover:border-blue-500 hover:text-blue-400"
                    >
                      Source
                      <Database className="h-4 w-4" />
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>

              {isExpanded && (
                <div className="mt-6">
                  <TechnicalDeepDive project={project} />
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}