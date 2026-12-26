import { ArrowRight, CalendarDays, ExternalLink, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import ScrollReveal from "@/components/ScrollReveal";
import { getSelectedPublications } from "@/data/publications";

const previewPublications = getSelectedPublications();

const PublicationsPreview = () => {
  return (
    <section id="publications" className="py-24 bg-card/30">
      <div className="section-container">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="section-title mb-2">
                Selected <span className="gradient-text">Publications</span>
              </h2>
              <p className="text-muted-foreground text-sm max-w-md">
                Research in spatial audio, audio effects and music perception.
              </p>
            </div>
            <Link
              to="/publications"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 hover:border-primary/50 transition-all duration-200 group self-start sm:self-auto"
            >
              <span>All Publications</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {previewPublications.map((publication, index) => (
            <ScrollReveal key={`${publication.title}-${index}`} delay={index * 0.1}>
              <article className="glass-card p-6 hover-lift h-full flex flex-col">
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary">
                    <FileText size={23} />
                  </div>
                  <span className="tag tag-primary">Research</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                  <CalendarDays size={13} className="shrink-0" />
                  <span>{publication.year}</span>
                  <span className="text-border">/</span>
                  <span>{publication.venue}</span>
                </div>
                <h3 className="font-mono font-bold text-foreground text-lg leading-snug mb-2">
                  {publication.title}
                </h3>
                <p className="text-sm text-foreground/80 mb-3">{publication.authors}</p>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  {publication.abstract}
                </p>
                <div className="flex flex-wrap gap-2 pt-5 mt-6 border-t border-border/40">
                  {publication.tags.map((tag) => (
                    <span key={tag} className="tag text-xs">{tag}</span>
                  ))}
                </div>
                {(publication.doiUrl || publication.sourceUrl) && (
                  <a
                    href={publication.doiUrl || publication.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 pt-4 mt-4 text-sm text-primary hover:text-foreground transition-colors"
                  >
                    <ExternalLink size={15} />
                    View publication
                  </a>
                )}
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PublicationsPreview;
