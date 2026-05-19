import Link from "next/link";

const projects = [
  {
    title: "AMPATH Helpdesk System",
    tech: "Next.js, MySQL, Node.js",
  },
  {
    title: "Keter Interior Design",
    tech: "React, Tailwind",
  },
];

export default function Projects() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-10">Featured Projects</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div key={project.title} className="glass p-8 rounded-3xl">
              <h3 className="text-2xl font-semibold">{project.title}</h3>
              <p className="text-white/60 mt-3">{project.tech}</p>
              <div className="mt-6">
                <Link
                  href="/projects"
                  className="text-sm text-white/80 hover:text-white transition-colors"
                >
                  Learn more →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

