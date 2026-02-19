import { MapPin } from "lucide-react"

const locations = [
  {
    country: "India",
    role: "Headquarters & Sourcing Hub",
    details: "Nagpur, Maharashtra - Strategic pan-India sourcing coordination. Manufacturing sourced from Pollachi, Tamil Nadu.",
    flag: "IN",
  },
  {
    country: "Canada",
    role: "International Presence",
    details: "Supporting North American buyers with responsive communication and local market understanding.",
    flag: "CA",
  },
  {
    country: "United Kingdom",
    role: "International Presence",
    details: "Serving European buyers with seamless cross-border trade coordination and support.",
    flag: "GB",
  },
]

export function GlobalPresenceSection() {
  return (
    <section id="global" className="py-24 bg-foreground">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            Global Presence
          </p>
          <h2 className="mt-3 font-serif text-3xl text-background sm:text-4xl lg:text-5xl text-balance">
            Strategically positioned for seamless global trade
          </h2>
          <p className="mt-6 text-base leading-relaxed text-background/70 sm:text-lg">
            With operations in India and an international presence in Canada and
            the UK, we are well-positioned to support global buyers.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {locations.map((location) => (
            <div
              key={location.country}
              className="rounded-lg border border-background/10 bg-background/5 p-8 backdrop-blur-sm transition-colors hover:bg-background/10"
            >
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-accent" />
                <h3 className="font-serif text-xl text-background">
                  {location.country}
                </h3>
              </div>
              <p className="mt-2 text-sm font-medium text-accent">
                {location.role}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-background/60">
                {location.details}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
