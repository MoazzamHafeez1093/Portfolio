import ThemeToggle from "@/components/ThemeToggle";
import {
  profile,
  experiences,
  projects,
  techStack,
  educationAndCerts,
} from "@/data/portfolio";

const navLinks = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#stack", label: "Stack" },
  { href: "#education", label: "Education" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-bg text-fg">
      <div className="mx-auto max-w-[780px] px-6 py-10 sm:py-16">
        {/* Top Navigation */}
        <nav
          aria-label="Primary"
          className="flex items-center justify-between pb-8 mb-12 border-b border-border"
        >
          <div className="flex items-center gap-5 sm:gap-6 text-sm text-muted">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-fg hover:underline underline-offset-4 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <ThemeToggle />
        </nav>

        {/* 1. Header / Intro */}
        <header className="mb-16">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-fg">
            {profile.name}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-muted">
            {profile.title} · {profile.location}
          </p>

          <p className="mt-5 text-[15px] leading-7 text-fg/90 max-w-[68ch]">
            {profile.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <a
              href={profile.links.email}
              className="text-accent hover:underline underline-offset-4"
            >
              {profile.links.emailLabel}
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline underline-offset-4"
            >
              GitHub
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline underline-offset-4"
            >
              LinkedIn
            </a>
            <a
              href={profile.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline underline-offset-4"
            >
              Resume PDF
            </a>
          </div>
        </header>

        <main className="space-y-16">
          {/* 2. Experience */}
          <section id="experience" aria-labelledby="experience-heading">
            <h2
              id="experience-heading"
              className="font-mono text-xs uppercase tracking-wider text-muted pb-3 mb-6 border-b border-border"
            >
              Experience
            </h2>

            <div className="space-y-8">
              {experiences.map((exp) => (
                <article key={`${exp.company}-${exp.period}`}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-semibold text-fg">
                        {exp.role}, {exp.company}
                      </h3>
                      {exp.current && (
                        <span
                          className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
                          title="Current role"
                          aria-label="Current role"
                        />
                      )}
                    </div>
                    <span className="font-mono text-xs text-muted shrink-0">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs text-muted mt-0.5">{exp.location}</p>

                  <ul className="mt-3 space-y-2 text-sm leading-6 text-fg/85 list-disc pl-4 marker:text-muted">
                    {exp.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* 3. Selected Projects */}
          <section id="projects" aria-labelledby="projects-heading">
            <h2
              id="projects-heading"
              className="font-mono text-xs uppercase tracking-wider text-muted pb-3 mb-6 border-b border-border"
            >
              Selected Projects
            </h2>

            <div className="space-y-4">
              {projects.map((project) => (
                <article
                  key={project.title}
                  className="border border-border hover:border-border-strong bg-surface p-5 rounded-sm transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h3 className="text-base font-semibold text-fg">
                      {project.title}
                    </h3>
                    <span className="font-mono text-xs text-muted shrink-0">
                      {project.date}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-6 text-muted">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[11px] text-muted border border-border px-2 py-0.5 rounded-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {(project.github || project.live) && (
                      <div className="flex items-center gap-4 text-xs shrink-0">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-accent hover:underline underline-offset-4"
                          >
                            GitHub
                          </a>
                        )}
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-accent hover:underline underline-offset-4"
                          >
                            Live
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 4. Technical Stack */}
          <section id="stack" aria-labelledby="stack-heading">
            <h2
              id="stack-heading"
              className="font-mono text-xs uppercase tracking-wider text-muted pb-3 mb-6 border-b border-border"
            >
              Technical Stack
            </h2>

            <dl className="divide-y divide-border border-b border-border">
              {techStack.map((row) => (
                <div
                  key={row.category}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                >
                  <dt className="sm:col-span-4 font-mono text-xs text-muted sm:pt-0.5">
                    {row.category}
                  </dt>
                  <dd className="sm:col-span-8 text-sm leading-6 text-fg/90">
                    {row.tools}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* 5. Education & Certifications */}
          <section id="education" aria-labelledby="education-heading">
            <h2
              id="education-heading"
              className="font-mono text-xs uppercase tracking-wider text-muted pb-3 mb-6 border-b border-border"
            >
              Education &amp; Certifications
            </h2>

            <div className="divide-y divide-border border-b border-border">
              {educationAndCerts.map((item) => (
                <div
                  key={item.title}
                  className="py-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-fg">
                        {item.title}
                      </h3>
                      {item.inProgress && (
                        <span className="font-mono text-[11px] text-accent">
                          In Progress
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted mt-0.5">
                      {item.institution}
                    </p>
                    {item.credentialId && item.verifyUrl && (
                      <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs">
                        <span className="font-mono text-[11px] text-muted">
                          ID: {item.credentialId}
                        </span>
                        <a
                          href={item.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent hover:underline underline-offset-4"
                        >
                          Verify
                        </a>
                      </div>
                    )}
                  </div>
                  <span className="font-mono text-xs text-muted shrink-0">
                    {item.date}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </main>

        {/* 6. Footer */}
        <footer className="mt-20 pt-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-muted">
          <p>&copy; {new Date().getFullYear()} {profile.name}</p>
          <div className="flex items-center gap-5">
            <a
              href={profile.links.email}
              className="hover:text-fg hover:underline underline-offset-4 transition-colors"
            >
              Email
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-fg hover:underline underline-offset-4 transition-colors"
            >
              GitHub
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-fg hover:underline underline-offset-4 transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
