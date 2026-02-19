import { CheckCircle2 } from "lucide-react"

const reasons = [
  {
    number: "01",
    title: "Established Supplier Network",
    description:
      "Carefully developed relationships with verified manufacturers across India, ensuring reliable and consistent supply.",
  },
  {
    number: "02",
    title: "Custom Blends & Specifications",
    description:
      "We tailor products to your exact requirements including EC levels, moisture content, compression ratios, and packaging.",
  },
  {
    number: "03",
    title: "Seamless Export Coordination",
    description:
      "End-to-end logistics support including documentation, phytosanitary certificates, quality testing, and shipping.",
  },
  {
    number: "04",
    title: "Transparent Operations",
    description:
      "Complete visibility into sourcing, quality checks, and shipment tracking for buyer confidence and peace of mind.",
  },
]

export function WhyUsSection() {
  return (
    <section id="why-us" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-accent">
              Why Choose Us
            </p>
            <h2 className="mt-3 font-serif text-3xl text-foreground sm:text-4xl lg:text-5xl text-balance">
              Your reliable partner for Indian coir exports
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              We go beyond sourcing. Our goal is to establish long-term partnerships
              built on transparency, quality assurance, and responsive communication
              across time zones.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              <span className="text-sm text-foreground">
                Currently expanding into additional agricultural commodities
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            {reasons.map((reason) => (
              <div
                key={reason.number}
                className="group flex gap-6 rounded-lg border border-border p-6 transition-colors hover:border-primary/30 hover:bg-secondary/50"
              >
                <span className="font-serif text-3xl text-primary/30 group-hover:text-primary/50 transition-colors">
                  {reason.number}
                </span>
                <div>
                  <h3 className="font-serif text-lg text-foreground">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {reason.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
