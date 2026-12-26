import { Calendar, GraduationCap } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const education = [
  {
    degree: "MSc in Sound and Music Computing",
    institution: "Aalborg University, Copenhagen",
    period: "Sep 2025 – 2027 (expected)",
    thesis: "In progress at Bang & Olufsen, on AI audio assistants for loudspeakers",
    supervisors: "Dr. Daniel Overholt (AAU) and Dr. Pablo Martínez Nuevo (B&O)",
    color: "text-primary",
  },
  {
    degree: "Integrated M.Eng. in Electrical and Computer Engineering",
    institution: "Aristotle University of Thessaloniki",
    period: "Oct 2016 – Jul 2022",
    thesis: "Audiovisual Production using Spatial Audio Technologies",
    supervisors: "Dr. George Papanikolaou",
    color: "text-accent",
  },
];

const Education = () => {
  return (
    <section id="education" className="pb-24">
      <div className="section-container">
        <ScrollReveal>
          <h2 className="section-title">
            <span className="gradient-text">Education</span>
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6">
          {education.map((item, index) => (
            <ScrollReveal key={item.degree} delay={index * 0.1}>
              <article className="glass-card p-6 hover-lift h-full">
                <GraduationCap className={`${item.color} mb-4`} size={28} />
                <h3 className="font-mono font-bold text-foreground text-lg mb-1">{item.degree}</h3>
                <p className={`text-sm ${item.color}`}>{item.institution}</p>
                <p className="flex items-center gap-1 text-xs text-muted-foreground mt-2 mb-4">
                  <Calendar size={12} />
                  {item.period}
                </p>
                <p className="text-sm text-muted-foreground">
                  <span className="text-foreground font-medium">Thesis:</span> {item.thesis}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  <span className="text-foreground font-medium">Supervision:</span> {item.supervisors}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
