import { Calendar } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const experiences = [
  {
    title: "Master's Thesis Researcher, AI Department",
    company: "Bang & Olufsen, Copenhagen",
    period: "Sep 2026 – Present",
    description: [
      "Researching how an AI audio assistant can translate natural-language listening requests into loudspeaker settings",
      "Presented internally on spatial audio listening experiences through loudspeaker engineering",
    ],
    type: "primary",
  },
  {
    title: "Member, Sound and Music Computing Research Group",
    company: "Aalborg University, Copenhagen",
    period: "Feb 2026 – Present",
    description: [
      "Research at the intersection of artificial intelligence, audio signal processing and intelligent audio systems",
      "Built a real-time renderer that couples five auditory distance cues to one control, roughly halving placement error against a manual mix",
      "Developed a computational model of perceived tension in EDM build-ups and tested it in a listening study with 14 participants",
      "Designed an adaptive de-esser that tracks sibilance in real time without FFT processing in the audio path",
    ],
    type: "primary",
  },
  {
    title: "Acoustics & Studio Commissioning",
    company: "Electroacoustics Laboratory, Aristotle University of Thessaloniki",
    period: "Nov 2024 – Mar 2026",
    description: [
      "Worked on the new Mousa Hall recording studio at the Thessaloniki Concert Hall",
      "Prepared equipment proposals and technical setup, and carried out acoustic measurements, treatment and calibration",
      "Returned on site to commission the studio for its opening in March 2026",
    ],
    type: "secondary",
  },
  {
    title: "Teaching Assistant, Music Production Laboratory",
    company: "School of Music Studies, Aristotle University of Thessaloniki",
    period: "Feb 2025 – Jul 2025",
    description: [
      "Helped deliver a hands-on undergraduate laboratory course for approximately 15 students",
      "Led studio sessions and guided students through recording, mixing and post-production",
      "Developed course material on sound engineering techniques",
    ],
    type: "secondary",
  },
  {
    title: "Machine Learning Engineer, Research Associate",
    company: "Centre for Research & Technology Hellas (CERTH)",
    period: "Dec 2022 – Dec 2023",
    description: [
      "Worked on VOXReality, a Horizon Europe research project",
      "Built a Unity pipeline generating a synthetic vision-language dataset for learning metric spatial relationships between objects",
      "Designed and deployed a containerized REST API serving transformer-based vision-language models to consortium partners",
      "Applied distillation and LoRA so the models could run on edge devices",
    ],
    type: "primary",
  },
  {
    title: "Assistant, Electroacoustics and Television Systems",
    company: "Aristotle University of Thessaloniki",
    period: "Aug 2021 – Jul 2025",
    description: [
      "Contributed to the laboratory's research in electroacoustics, acoustics and media systems",
      "Supported recording, editing, mixing and mastering of university audio and music projects",
    ],
    type: "secondary",
  },
  {
    title: "Sound Engineer, Producer & Sound Designer",
    company: "Freelance · Canonblade",
    period: "Aug 2012 – Present",
    description: [
      "Compose, produce, mix and master original music for artists, labels and other clients",
      "Nominated for Best Soundtrack at The Horror Game Awards 2026 for the game Captured 2",
      "Reached 10M+ streams as Canonblade, with music featured in Geometry Dash (100M+ downloads)",
    ],
    type: "primary",
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-card/30">
      <div className="section-container">
        <ScrollReveal>
          <h2 className="section-title">
            <span className="gradient-text">Experience</span>
          </h2>
        </ScrollReveal>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <ScrollReveal
                key={exp.title}
                delay={index * 0.15}
                direction={index % 2 === 0 ? "left" : "right"}
              >
                <div
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-primary border-4 border-background -translate-x-1/2 mt-6" />

                  {/* Content */}
                  <div className={`flex-1 min-w-0 pl-12 md:pl-0 ${index % 2 === 0 ? "md:pl-8" : "md:pr-8"}`}>
                    <div
                      className={`glass-card p-6 hover-lift ${
                        exp.type === "primary" ? "border-primary/30" : "border-accent/30"
                      }`}
                    >
                      <div className="flex flex-col lg:flex-row items-start justify-between gap-3 lg:gap-4 mb-4">
                        <div>
                          <h3 className="font-mono font-bold text-foreground text-lg">
                            {exp.title}
                          </h3>
                          <p className={`text-sm ${exp.type === "primary" ? "text-primary" : "text-accent"}`}>
                            {exp.company}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground lg:whitespace-nowrap">
                          <Calendar size={12} />
                          {exp.period}
                        </div>
                      </div>
                      <ul className="space-y-2">
                        {exp.description.map((item, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex gap-2">
                            <span className="text-primary mt-1.5">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block flex-1" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
