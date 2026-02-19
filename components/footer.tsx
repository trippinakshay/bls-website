import { Mail, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-foreground py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-primary-foreground"
                >
                  <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Z" />
                  <path d="M12 6a4 4 0 0 0-4 4c0 3 4 6 4 6s4-3 4-6a4 4 0 0 0-4-4Z" />
                </svg>
              </div>
              <span className="font-serif text-lg text-background">
                Bio Loop Supply
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-background/60">
              India-based merchant exporter connecting global buyers with premium
              cocopeat, coir products, and agricultural commodities.
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <a
                href="mailto:export@bioloopsupply.com"
                className="flex items-center gap-2 text-sm text-background/60 hover:text-background transition-colors"
              >
                <Mail className="h-4 w-4" />
                export@bioloopsupply.com
              </a>
              <a
                href="tel:+919423766117"
                className="flex items-center gap-2 text-sm text-background/60 hover:text-background transition-colors"
              >
                <Phone className="h-4 w-4" />
                +91 9423766117
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-background">Navigation</h4>
            <ul className="mt-4 flex flex-col gap-3">
              {[
                { label: "About", href: "#about" },
                { label: "Products", href: "#products" },
                { label: "Certifications", href: "#certifications" },
                { label: "Global Presence", href: "#global" },
                { label: "Why Us", href: "#why-us" },
                { label: "FAQ", href: "#faq" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-background/60 transition-colors hover:text-background"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium text-background">Products</h4>
            <ul className="mt-4 flex flex-col gap-3">
              {[
                "Cocopeat Blocks",
                "Coir Fibre",
                "Grow Bags",
                "Coco Discs",
                "Custom Blends",
              ].map((product) => (
                <li key={product}>
                  <a
                    href="#products"
                    className="text-sm text-background/60 transition-colors hover:text-background"
                  >
                    {product}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium text-background">Company Details</h4>
            <ul className="mt-4 flex flex-col gap-3">
              <li className="text-sm text-background/60">
                <span className="text-background/40">IEC:</span> AAOCB1621M
              </li>
              <li className="text-sm text-background/60">
                <span className="text-background/40">GST:</span> 27AAOCB1621M1ZH
              </li>
              <li className="text-sm text-background/60">
                <span className="text-background/40">CIN:</span> U46301MH2025PTC461926
              </li>
              <li className="text-sm text-background/60">
                Nagpur, Maharashtra, India
              </li>
              <li className="text-sm text-background/60">
                <a
                  href="https://www.bioloopsupply.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-background transition-colors"
                >
                  www.bioloopsupply.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-background/10 pt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-background/40">
            {"Bio Loop Supply Private Limited. All rights reserved."}
          </p>
          <p className="text-xs text-background/40">
            CIN: U46301MH2025PTC461926 | Registered in India
          </p>
        </div>
      </div>
    </footer>
  )
}
