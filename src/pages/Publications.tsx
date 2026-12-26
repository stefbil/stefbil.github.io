import { BookOpen, ExternalLink, Github, FileText, ArrowLeft, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import Footer from "@/components/Footer";
import { publications } from "@/data/publications";

const Publications = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      <div className="absolute top-24 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <nav className="section-container flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="theme-toggle"
              aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
              title={`Switch to ${isDark ? "light" : "dark"} theme`}
            >
              <Sun className="theme-toggle-sun" size={16} aria-hidden="true" />
              <Moon className="theme-toggle-moon" size={16} aria-hidden="true" />
            </button>
            <Link to="/" className="font-mono text-xl font-bold tracking-tight">
              <span className="gradient-text">SB</span>
              <span className="text-muted-foreground">_</span>
            </Link>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">Back to Portfolio</span>
            <span className="sm:hidden">Back</span>
          </Link>
        </nav>
      </header>

      <section className="pt-32 pb-14 relative z-10">
        <div className="section-container text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-xs font-mono mb-4">
              <BookOpen size={14} />
              <span>Research</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-mono font-bold mb-4">
              <span className="gradient-text">Publications</span> & Talks
            </h1>
            <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
              Conference papers and talks on spatial audio, audio effects and music perception.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="pb-28 relative z-10">
        <div className="section-container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {publications.map((publication, index) => (
              <ScrollReveal key={`${publication.title}-${index}`} delay={index * 0.1}>
                <article
                  className="glass-card p-6 hover-lift h-full flex flex-col border-border/60"
                >
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                      <FileText size={23} />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                    <CalendarDays size={13} className="shrink-0" />
                    <span>{publication.year}</span>
                    <span className="text-border">/</span>
                    <span>{publication.venue}</span>
                  </div>

                  <h2 className="font-mono font-bold text-foreground text-lg leading-snug mb-2">
                    {publication.title}
                  </h2>
                  <p className="text-sm text-foreground/80 mb-3">{publication.authors}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                    {publication.abstract}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-5 mt-6 border-t border-border/40">
                    {publication.tags.map((tag) => (
                      <span key={tag} className="tag text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {(publication.doiUrl || publication.pdfUrl || publication.sourceUrl || publication.codeUrl) && (
                    <div className="flex items-center gap-4 pt-4 mt-4 border-t border-border/40">
                      {publication.pdfUrl && (
                        <a href={publication.pdfUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-primary hover:text-foreground transition-colors">
                          <FileText size={15} /> PDF
                        </a>
                      )}
                      {publication.doiUrl && (
                        <a href={publication.doiUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-primary hover:text-foreground transition-colors">
                          <ExternalLink size={15} /> DOI
                        </a>
                      )}
                      {publication.sourceUrl && (
                        <a
                          href={publication.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm text-primary hover:text-foreground transition-colors"
                        >
                          <ExternalLink size={15} /> Publisher
                        </a>
                      )}
                      {publication.codeUrl && (
                        <a
                          href={publication.codeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm text-primary hover:text-foreground transition-colors"
                        >
                          <Github size={15} /> Code
                        </a>
                      )}
                    </div>
                  )}
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Publications;
