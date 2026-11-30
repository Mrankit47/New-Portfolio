import { useState } from 'react';

const PROJECTS_DATA = [
    {
        id: "galaxium",
        title: "Galaxium",
        category: "3D Space / WebGL",
        filterGroup: "3D / WebGL",
        index: "01",
        description: "A high-fidelity cinematic 3D solar system observatory. Features realistic planetary custom shaders, precise orbital mechanics, atmospheric simulation, and dynamic macro-to-micro camera traversals.",
        tech: ["React Three Fiber", "Three.js", "GSAP", "Custom Shaders"],
        github: "https://github.com/Mrankit47/Solar-System-Observation-",
        live: "https://solar-system-observation.vercel.app/",
        color: "#8B5CF6",
        badge: "WEBGL 3D",
        accentGradient: "from-purple-900/40 via-indigo-900/20 to-black"
    },
    {
        id: "biosphere",
        title: "BioSphere",
        category: "3D Education / WebGL",
        filterGroup: "3D / WebGL",
        index: "02",
        description: "An immersive 3D biology learning platform exploring life at every scale—from interactive cells, DNA replication, and viruses to organ systems and food webs in real-time.",
        tech: ["Next.js", "React Three Fiber", "Three.js", "Tailwind CSS"],
        github: "https://github.com/Mrankit47/Biosphere-",
        live: "https://biosphere-eatr.vercel.app/",
        image: "/projects/biosphere_preview.png",
        color: "#10B981",
        badge: "3D SIMULATION",
        accentGradient: "from-emerald-900/40 via-teal-900/20 to-black"
    },
    {
        id: "virtual-canvas",
        title: "The Virtual Canvas",
        category: "Full Stack / RBAC",
        filterGroup: "Full-Stack",
        index: "03",
        description: "RBAC-based full-stack web application with secure authentication, dynamic dashboards, and responsive UI for efficient user management.",
        tech: ["Next.js", "Tailwind CSS", "Sanity CMS"],
        github: "https://github.com/Mrankit47/The-Virtual-Canvas",
        live: "https://the-virtual-canvas-tvc.vercel.app/",
        image: "/projects/virtual_canvas_preview.png",
        color: "#3B82F6",
        badge: "FULL-STACK",
        accentGradient: "from-blue-900/40 via-sky-900/20 to-black"
    },
    {
        id: "tally-erp",
        title: "Tally ERP System",
        category: "ERP / Django",
        filterGroup: "Full-Stack",
        index: "04",
        description: "Django-based ERP system with role-based access control, accounting modules, and responsive UI for financial and user management.",
        tech: ["Django", "PostgreSQL", "Tailwind CSS"],
        github: "https://github.com/Mrankit47/Tally-Erp-System",
        live: "https://tally-erp-system.onrender.com",
        image: "/projects/tally_erp_preview.png",
        color: "#059669",
        badge: "ENTERPRISE ERP",
        accentGradient: "from-green-900/40 via-emerald-900/20 to-black"
    },
    {
        id: "lead-crm",
        title: "Lead Management System",
        category: "CRM / Django",
        filterGroup: "Full-Stack",
        index: "05",
        description: "A secure, scalable lead management solution for tracking business inquiries, managing client data, and optimizing conversion workflows.",
        tech: ["Django", "PostgreSQL", "Python"],
        github: "https://github.com/Mrankit47/Leads-management-",
        live: "https://leads-management-egfi.onrender.com",
        image: "/projects/leads_management_preview.png",
        color: "#EC4899",
        badge: "CRM PLATFORM",
        accentGradient: "from-pink-900/40 via-rose-900/20 to-black"
    },
    {
        id: "school-management",
        title: "School Management System",
        category: "Education / React",
        filterGroup: "Full-Stack",
        index: "06",
        description: "Comprehensive school administration portal for managing student records, faculty data, and academic operations with a seamless React UI.",
        tech: ["React", "Django", "PostgreSQL"],
        github: "https://github.com/Mrankit47/school-management-system",
        live: "https://school-management-system-1-ucmf.onrender.com",
        image: "/projects/school_management_preview.png",
        color: "#06B6D4",
        badge: "EDUCATION PORTAL",
        accentGradient: "from-cyan-900/40 via-teal-900/20 to-black"
    },
    {
        id: "eagle-in-cloud",
        title: "Eagle In Cloud Website",
        category: "UI/UX / Frontend",
        filterGroup: "Frontend",
        index: "07",
        description: "Redesigned company website using modern UI/UX principles with improved responsiveness and user experience.",
        tech: ["React", "Tailwind CSS"],
        github: "",
        live: "https://eagleinclouds.com/",
        image: "/projects/eagle_in_cloud_preview.png",
        color: "#F59E0B",
        badge: "CLIENT UI/UX",
        accentGradient: "from-amber-900/40 via-yellow-900/20 to-black"
    },
    {
        id: "furniture-website",
        title: "Chauhan Aluminium",
        category: "Landing Page / Frontend",
        filterGroup: "Frontend",
        index: "08",
        description: "A modern bilingual landing page for Chauhan Aluminium & Door House, Indore — showcasing aluminium doors, windows, glass work, and steel railings with WhatsApp integration.",
        tech: ["HTML", "CSS", "JavaScript"],
        github: "",
        live: "https://furniture-website-landing-page-1.onrender.com/",
        image: "/projects/furniture_preview.png",
        color: "#D97706",
        badge: "LANDING PAGE",
        accentGradient: "from-orange-900/40 via-amber-900/20 to-black"
    }
];

const FILTERS = ["All", "Full-Stack", "3D / WebGL", "Frontend"];

const ProjectCard = ({ project }) => {
    return (
        <article className="project-card group relative h-[380px] sm:h-[420px] rounded-2xl overflow-hidden border border-white/10 bg-[#0c0c0f] flex flex-col justify-between transition-colors duration-300 hover:border-accent/50">
            {/* Background Image or Gradient */}
            <div className={`absolute inset-0 z-0 overflow-hidden bg-gradient-to-br ${project.accentGradient}`}>
                {project.image ? (
                    <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        loading="lazy"
                        decoding="async"
                        className="project-card-img"
                    />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden opacity-40">
                        <div className="font-mono text-4xl sm:text-5xl font-black text-white/[0.06] select-none tracking-widest uppercase">
                            {project.title}
                        </div>
                    </div>
                )}

                {/* Readability Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-[#0b0b0d]/85 to-[#0b0b0d]/35 pointer-events-none" />
            </div>

            {/* Browser Chrome Header */}
            <div className="relative z-10 px-4 py-2.5 border-b border-white/[0.08] bg-[#0a0a0d]/90 flex items-center justify-between">
                <div className="flex items-center space-x-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                </div>

                <div className="px-2.5 py-0.5 rounded-md bg-black/50 border border-white/[0.06] text-[10px] font-mono text-white/60 max-w-[190px] sm:max-w-[260px] truncate">
                    {project.live.replace(/^https?:\/\//, '')}
                </div>

                <div className="flex items-center space-x-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span className="text-[9px] font-mono text-emerald-400 font-semibold uppercase tracking-wider">
                        LIVE
                    </span>
                </div>
            </div>

            {/* Card Content */}
            <div className="relative z-10 p-5 sm:p-6 flex-1 flex flex-col justify-end">
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center flex-wrap gap-2">
                        <span className="font-mono text-[10px] sm:text-xs text-accent uppercase tracking-[0.15em] font-semibold">
                            04.{project.index} // {project.category}
                        </span>
                        <span
                            className="text-[9px] font-mono px-1.5 py-0.5 rounded border tracking-wider font-semibold uppercase"
                            style={{
                                borderColor: `${project.color}44`,
                                color: project.color,
                                backgroundColor: `${project.color}15`
                            }}
                        >
                            {project.badge}
                        </span>
                    </div>

                    {project.github && (
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white/50 hover:text-white transition-colors duration-200 p-1"
                            title="View GitHub Repository"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                            </svg>
                        </a>
                    )}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-accent transition-colors duration-200">
                    {project.title}
                </h3>

                <p className="text-white/70 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-2 sm:line-clamp-3 font-sans">
                    {project.description}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/[0.08]">
                    <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t, i) => (
                            <span
                                key={i}
                                className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-white/80"
                            >
                                {t}
                            </span>
                        ))}
                    </div>

                    <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="launch-btn inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-accent hover:bg-accent/85 text-white text-xs font-mono font-semibold"
                    >
                        <span>LAUNCH SITE</span>
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                    </a>
                </div>
            </div>
        </article>
    );
};

const Projects = () => {
    const [activeFilter, setActiveFilter] = useState("All");

    const filteredProjects = activeFilter === "All"
        ? PROJECTS_DATA
        : PROJECTS_DATA.filter((p) => p.filterGroup === activeFilter);

    return (
        <section
            id="projects"
            className="py-16 sm:py-28 px-4 sm:px-6 md:px-24 bg-dark border-y border-white/5"
        >
            <div className="max-w-7xl mx-auto">
                {/* Header & Simple Filter Pills */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
                    <div>
                        <span className="font-mono text-xs text-accent uppercase tracking-widest block mb-2">
                            // Featured Case Studies
                        </span>
                        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white flex items-center">
                            <span className="text-accent mr-3 font-mono text-sm sm:text-base">04.</span>
                            Selected Projects
                        </h2>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {FILTERS.map((filter) => {
                            const isActive = activeFilter === filter;
                            return (
                                <button
                                    key={filter}
                                    type="button"
                                    onClick={() => setActiveFilter(filter)}
                                    className={`px-3.5 py-1.5 rounded-lg font-mono text-xs transition-colors duration-200 cursor-pointer border ${
                                        isActive
                                            ? "bg-accent/20 border-accent text-white font-semibold"
                                            : "bg-white/[0.03] border-white/10 text-white/60 hover:text-white hover:border-white/25"
                                    }`}
                                >
                                    {filter}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Responsive Grid — Zero Scroll Pinning, Zero Lag */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                    {filteredProjects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
