import { Target, Handshake, ShieldCheck } from "lucide-react"

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To build a dependable global sourcing platform for cocopeat, coir products, and agricultural commodities from India, ensuring consistent supply and quality for international buyers.",
  },
  {
    icon: Handshake,
    title: "Buyer-First Approach",
    description:
      "With a carefully developed supplier network and a commitment to quality assurance, we support international buyers with custom requirements and seamless export coordination.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description:
      "We source from established manufacturing clusters in Pollachi, Tamil Nadu, ensuring every shipment meets international quality standards and buyer specifications.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            About Us
          </p>
          <h2 className="mt-3 font-serif text-3xl text-foreground sm:text-4xl lg:text-5xl text-balance">
            Building trust across borders through transparency and quality
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Bio Loop Supply Private Limited was founded with the objective of
            building a dependable global sourcing platform. Headquartered in Nagpur,
            India, we are strategically positioned for pan-India agricultural sourcing
            and export coordination.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <div
              key={value.title}
              className="group rounded-lg border border-border bg-card p-8 transition-colors hover:border-primary/30 hover:bg-secondary/50"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <value.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-6 font-serif text-xl text-card-foreground">
                {value.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
