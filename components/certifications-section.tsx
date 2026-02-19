import Image from "next/image"
import { ShieldCheck, FileCheck, Award, FlaskConical } from "lucide-react"

const certifications = [
  {
    name: "Coir Board of India",
    description: "Registered with the Coir Board under the Ministry of MSME, Government of India for coir products export.",
    image: "/images/cert-coir-board.jpg",
  },
  {
    name: "Coconut Development Board",
    description: "Recognized by the Coconut Development Board for sourcing and export of coconut-derived products.",
    image: "/images/cert-coconut-board.jpg",
  },
  {
    name: "APEDA",
    description: "Registered with the Agricultural and Processed Food Products Export Development Authority for agricultural exports.",
    image: "/images/cert-apeda.jpg",
  },
  {
    name: "MSME Registered",
    description: "Registered under the Ministry of Micro, Small and Medium Enterprises, Government of India.",
    image: "/images/cert-msme.jpg",
  },
  {
    name: "Environment Friendly",
    description: "Committed to sustainable and eco-friendly sourcing, processing, and export practices.",
    image: "/images/cert-eco-friendly.jpg",
  },
]

const complianceItems = [
  {
    icon: ShieldCheck,
    title: "Phytosanitary Compliance",
    description:
      "All shipments are accompanied by valid Phytosanitary Certificates issued by authorised Indian agencies, ensuring compliance with importing country plant quarantine requirements.",
  },
  {
    icon: Award,
    title: "Quality Certifications",
    description:
      "Products are sourced from certified manufacturing units and tested for key parameters including EC, pH, moisture, and heavy metals to meet international standards.",
  },
  {
    icon: FileCheck,
    title: "Export Licenses & Documentation",
    description:
      "We hold a valid IEC (AAOCB1621M), GST registration, and maintain all required export documentation including certificates of origin, packing lists, and bills of lading.",
  },
  {
    icon: FlaskConical,
    title: "Lab Testing",
    description:
      "Every batch undergoes rigorous lab testing for EC levels, pH, moisture content, heavy metals, and pathogen analysis. Test reports are provided with each shipment on request.",
  },
]

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            Certifications & Compliance
          </p>
          <h2 className="mt-3 font-serif text-3xl text-foreground sm:text-4xl lg:text-5xl text-balance">
            Trusted certifications for assured quality
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
            We maintain full regulatory compliance and work with certified
            suppliers to ensure every shipment meets international standards.
          </p>
        </div>

        {/* Certification logos */}
        <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-5">
          {certifications.map((cert) => (
            <div
              key={cert.name}
              className="group flex flex-col items-center gap-4 rounded-lg border border-border bg-card p-6 text-center transition-colors hover:border-primary/30 hover:bg-secondary/50"
            >
              <div className="relative h-20 w-20 overflow-hidden rounded-lg">
                <Image
                  src={cert.image}
                  alt={`${cert.name} certification`}
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <h4 className="text-sm font-medium text-card-foreground">
                  {cert.name}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {cert.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Compliance details */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2">
          {complianceItems.map((item) => (
            <div
              key={item.title}
              className="flex gap-5 rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary/30"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <item.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-serif text-lg text-card-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
