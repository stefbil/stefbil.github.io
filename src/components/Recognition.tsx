import { Award, HeartHandshake } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const groups = [
  {
    title: "Awards & Grants",
    icon: Award,
    color: "text-primary",
    items: [
      {
        name: "Otto Mønsted Foundation Travel Grant",
        date: "Sep 2026",
        detail: "Competitive grant to present at the DAFx26 conference at MIT, Cambridge, MA.",
      },
      {
        name: "Best Soundtrack nominee, The Horror Game Awards",
        date: "2026",
        detail: "Nominated for the soundtrack of the video game Captured 2.",
      },
    ],
  },
  {
    title: "Volunteering",
    icon: HeartHandshake,
    color: "text-accent",
    items: [
      {
        name: "PULS, Aalborg University Copenhagen",
        date: "Sep 2025 – Present",
        detail: "Led the organization of concerts and handled audiovisual and technical setup for student events.",
      },
      {
        name: "Undertone, Aalborg University Copenhagen",
        date: "Sep 2025 – Present",
        detail: "Measured and treated the rehearsal room acoustics, designing and building the absorption panels.",
      },
      {
        name: "AES 160th Convention, Copenhagen",
        date: "May 2026",
        detail: "Supported session rooms, technical setup and registration.",
      },
      {
        name: "ACOUSTICS 2022 (HELINA), Thessaloniki",
        date: "Oct 2022",
        detail: "Set up equipment, calibrated the Dolby Atmos listening room and supported conference sessions.",
      },
    ],
  },
];

const Recognition = () => {
  return (
    <section id="awards" className="pt-24">
      <div className="section-container">
        <ScrollReveal>
          <h2 className="section-title">
            <span className="gradient-text">Awards</span> & Volunteering
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8">
          {groups.map((group, index) => (
            <ScrollReveal key={group.title} delay={index * 0.1}>
              <div className="glass-card p-6 h-full">
                <h3 className={`flex items-center gap-2 font-mono font-bold mb-5 ${group.color}`}>
                  <group.icon size={20} />
                  {group.title}
                </h3>
                <ul className="space-y-5">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-x-4">
                        <p className="text-sm font-medium text-foreground">{item.name}</p>
                        <p className="text-xs text-muted-foreground sm:whitespace-nowrap">{item.date}</p>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{item.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Recognition;
