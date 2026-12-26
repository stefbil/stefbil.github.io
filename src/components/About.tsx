import { BookOpen, Brain, Music, Speaker } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const highlights = [
  {
    icon: Speaker,
    title: "Thesis at Bang & Olufsen",
    description: "AI department · natural-language control of loudspeakers",
    color: "text-primary",
  },
  {
    icon: BookOpen,
    title: "Published Research",
    description: "Papers at SMC, DAFx and AES, and a talk at GTA, all in 2026",
    color: "text-accent",
  },
  {
    icon: Brain,
    title: "Applied ML",
    description: "Vision-language models for the Horizon Europe project VOXReality at CERTH",
    color: "text-primary",
  },
  {
    icon: Music,
    title: "10M+ Streams",
    description: "Artist and producer as Canonblade, featured in Geometry Dash",
    color: "text-accent",
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="section-container">
        <ScrollReveal>
          <h2 className="section-title">
            <span className="gradient-text">About</span> Me
          </h2>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <ScrollReveal delay={0.1} direction="left">
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm an audio engineer and researcher working across <span className="text-foreground font-medium">machine learning</span>,{" "}
                <span className="text-foreground font-medium">digital signal processing</span>,{" "}
                <span className="text-foreground font-medium">spatial audio</span> and{" "}
                <span className="text-foreground font-medium">music perception</span>. I'm in the second year of
                my MSc in Sound and Music Computing at Aalborg University Copenhagen, and a member of its Sound and
                Music Computing research group.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                My master's thesis, in the AI department at Bang & Olufsen, looks at how an AI assistant can turn
                natural-language listening requests into loudspeaker settings. I have also published on auditory
                distance rendering, adaptive de-essing and perceived tension in electronic dance music.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Before Copenhagen I studied Electrical and Computer Engineering at the Aristotle University of
                Thessaloniki and worked as a machine learning engineer at CERTH. I also write and produce music as{" "}
                <span className="text-primary font-medium">Canonblade</span>, with over 10 million streams.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <ScrollReveal key={item.title} delay={0.1 + index * 0.1} direction="right">
                <div className="glass-card p-6 hover-lift h-full">
                  <item.icon className={`${item.color} mb-4`} size={28} />
                  <h3 className="font-mono font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
