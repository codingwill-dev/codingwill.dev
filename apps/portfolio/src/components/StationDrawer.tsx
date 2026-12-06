import {
  PORTFOLIO,
  STATIONS,
  type Locale,
  type StationId,
} from "@/data/portfolio";

interface StationDrawerProps {
  stationId: StationId | null;
  locale: Locale;
  onClose: () => void;
}

export function StationDrawer({
  stationId,
  locale,
  onClose,
}: StationDrawerProps) {
  if (!stationId) return null;
  const meta = STATIONS.find(s => s.id === stationId);
  if (!meta) return null;

  return (
    <aside
      aria-label={meta.label[locale]}
      className="cad-panel cad-scroll pointer-events-auto fixed right-3 bottom-16 left-3 z-20 max-h-[68vh] overflow-y-auto p-5 shadow-2xl sm:top-20 sm:right-5 sm:bottom-20 sm:left-auto sm:max-h-none sm:w-[430px]"
    >
      {/* Header */}
      <div className="mb-4 flex items-start justify-between gap-3 border-b border-border pb-3">
        <div>
          <p className="text-[11px] tracking-widest text-accent uppercase">
            {meta.code} // {meta.shortDesc[locale]}
          </p>
          <h2 className="mt-1 text-lg font-semibold text-foreground">
            {meta.label[locale]}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close panel"
          className="border border-border px-2 py-1 text-xs text-muted-foreground transition-colors hover:border-accent hover:text-accent"
        >
          ESC ×
        </button>
      </div>

      {/* Station Body */}
      {stationId === "about" && <AboutContent locale={locale} />}
      {stationId === "projects" && <ProjectsContent locale={locale} />}
      {stationId === "writing" && <WritingContent locale={locale} />}
      {stationId === "contact" && <ContactContent locale={locale} />}
    </aside>
  );
}

function AboutContent({ locale }: { locale: Locale }) {
  const { about } = PORTFOLIO;
  return (
    <div className="space-y-4 text-xs leading-relaxed text-foreground/90">
      <p className="text-sm font-medium text-foreground">
        {about.headline[locale]}
      </p>
      <div className="space-y-3 text-muted-foreground">
        {about.paragraphs[locale].map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <div className="space-y-2 pt-2">
        {about.pillars.map(pillar => (
          <div key={pillar.code} className="border border-border/80 p-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
              <span className="text-accent">{pillar.code}</span>
              <span>{pillar.title[locale]}</span>
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground">
              {pillar.desc[locale]}
            </p>
          </div>
        ))}
      </div>

      <div className="pt-2">
        <p className="mb-2 text-[10px] tracking-widest text-muted-foreground uppercase">
          {locale === "en" ? "Core Stack" : "Stack Principal"}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {about.stack.map(tech => (
            <span
              key={tech}
              className="border border-border px-2 py-0.5 text-[11px] text-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectsContent({ locale }: { locale: Locale }) {
  const { projects } = PORTFOLIO;
  return (
    <div className="space-y-3 text-xs leading-relaxed">
      <p className="text-muted-foreground">{projects.intro[locale]}</p>
      {projects.items.map(project => (
        <article key={project.id} className="border border-border p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] tracking-wider text-accent">
              {project.code}
            </span>
            <span className="border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground">
              {project.status[locale]}
            </span>
          </div>
          <h3 className="mt-1 text-sm font-semibold text-foreground">
            {project.name}
          </h3>
          <p className="mt-1.5 text-[11px] text-muted-foreground">
            {project.summary[locale]}
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1">
            {project.stack.map(s => (
              <span
                key={s}
                className="bg-muted/60 px-1.5 py-0.5 text-[10px] text-foreground/85"
              >
                {s}
              </span>
            ))}
          </div>
          {(project.url || project.repo) && (
            <div className="mt-3 flex items-center gap-3 border-t border-border/60 pt-2 text-[11px]">
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent underline-offset-4 hover:underline"
                >
                  {locale === "en" ? "Live →" : "Ver →"}
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                >
                  GitHub ↗
                </a>
              )}
            </div>
          )}
        </article>
      ))}
    </div>
  );
}

function WritingContent({ locale }: { locale: Locale }) {
  const { writing } = PORTFOLIO;
  return (
    <div className="space-y-4 text-xs leading-relaxed">
      <p className="text-muted-foreground">{writing.intro[locale]}</p>

      <div className="space-y-2.5">
        {writing.featured.map(post => (
          <a
            key={post.url}
            href={post.url}
            target="_blank"
            rel="noreferrer"
            className="block border border-border p-3.5 transition-colors hover:border-accent"
          >
            <span className="text-[10px] tracking-wider text-accent uppercase">
              {post.tag}
            </span>
            <h3 className="mt-1 text-sm font-semibold text-foreground">
              {post.title[locale]}
            </h3>
            <p className="mt-1 text-[11px] text-muted-foreground">
              {post.summary[locale]}
            </p>
          </a>
        ))}
      </div>

      <a
        href={writing.blogUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex w-full items-center justify-center border border-accent bg-accent/10 px-4 py-2.5 text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
      >
        {writing.cta[locale]} ↗
      </a>
    </div>
  );
}

function ContactContent({ locale }: { locale: Locale }) {
  const { contact } = PORTFOLIO;
  return (
    <div className="space-y-4 text-xs leading-relaxed">
      <p className="text-muted-foreground">{contact.intro[locale]}</p>
      <div className="space-y-2">
        {contact.channels.map(ch => (
          <a
            key={ch.href}
            href={ch.href}
            target={ch.href.startsWith("mailto:") ? undefined : "_blank"}
            rel={ch.href.startsWith("mailto:") ? undefined : "noreferrer"}
            className="flex items-center justify-between border border-border p-3 transition-colors hover:border-accent"
          >
            <div>
              <p className="text-[10px] tracking-wider text-muted-foreground uppercase">
                {ch.label}
              </p>
              <p className="mt-0.5 text-xs font-medium text-foreground">
                {ch.value}
              </p>
            </div>
            <span className="text-accent">↗</span>
          </a>
        ))}
      </div>
    </div>
  );
}
