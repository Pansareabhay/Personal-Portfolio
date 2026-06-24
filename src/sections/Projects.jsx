import { ArrowUpRight, Github } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
const GITHUB_USER = "AbhayPansare";

const projects = [
  {
    title: "Agency AI Website",
    description:
      "An AI-powered agency website with modern UI, interactive sections, and responsive design for showcasing digital services.",
    image: "/projects/agency-ai-website.png",
    tags: ["JavaScript", "React", "Tailwind CSS"],
    link: "#",
    github: `https://github.com/${GITHUB_USER}/Agency-Ai-Website`,
  },
  {
    title: "Flutter Food Delivery App",
    description:
      "A mobile food delivery application with menu browsing, cart management, and order tracking built with Flutter.",
    image: "/projects/Flutter Food Delivery App.png",
    tags: ["Flutter", "Dart", "Firebase"],
    link: "#",
    github: `https://github.com/${GITHUB_USER}/Flutter_food_delivery_app`,
  },
  {
    title: "Flutter Travels App",
    description:
      "A travel booking app for exploring destinations, viewing packages, and planning trips with a smooth mobile experience.",
    image: "/projects/flutter-travels.png",
    tags: ["Flutter", "Dart", "REST API"],
    link: "#",
    github: `https://github.com/${GITHUB_USER}/Flutter_travals_app`,
  },
  {
    title: "Food Delivery",
    description:
      "A web-based food delivery platform with restaurant listings, online ordering, and a streamlined checkout flow.",
    image: "/projects/Food Delivery.png",
    tags: ["JavaScript", "HTML", "CSS"],
    link: "#",
    github: `https://github.com/${GITHUB_USER}/Food-Delivery`,
  },
  {
    title: "Grocery Delivery",
    description:
      "An online grocery delivery service with product catalog, cart functionality, and order placement features.",
    image: "/projects/Grocery Delivery.webp",
    tags: ["JavaScript", "Node.js", "MongoDB"],
    link: "#",
    github: `https://github.com/${GITHUB_USER}/Grocery-Delivery`,
  },
  {
    title: "Real Estate",
    description:
      "A real estate platform for browsing property listings, viewing details, and connecting with agents.",
    image: "/projects/real-estate.png",
    tags: ["JavaScript", "React", "Tailwind CSS"],
    link: "#",
    github: `https://github.com/${GITHUB_USER}/Real-eState`,
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects that
            <span className="font-serif italic font-normal text-white">
              {" "}
              make an impact.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A selection of my recent work, from complex web applications to
            innovative tools that solve real-world problems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 
                bg-gradient-to-t from-card via-card/50
                 to-transparent opacity-60"
                />
                {/* Overlay Links */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.link}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                  <a
                    href={project.github}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    className="w-5 h-5 
                  text-muted-foreground group-hover:text-primary
                   group-hover:translate-x-1 
                   group-hover:-translate-y-1 transition-all"
                  />
                </div>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <AnimatedBorderButton>
            View All Projects
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div>
      </div>
    </section>
  );
};
