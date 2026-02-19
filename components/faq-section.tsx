import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const faqs = [
  {
    question: "What is your minimum order quantity (MOQ)?",
    answer:
      "Our standard MOQ is 1 x 20ft container, which typically holds 18-22 metric tonnes depending on the product and compression ratio. For new buyers or trial orders, we may consider smaller quantities on a case-by-case basis. Please contact us to discuss your specific requirements.",
  },
  {
    question: "What are your payment terms?",
    answer:
      "We typically work with the following payment terms: 100% advance via TT (Telegraphic Transfer) for first orders, and for established relationships we can discuss LC (Letter of Credit) at sight or CAD (Cash Against Documents). Payment terms are flexible and can be discussed based on order size and frequency.",
  },
  {
    question: "Do you offer private labelling?",
    answer:
      "Yes, we offer complete private labelling and custom packaging solutions. We can print your brand name, logo, product information, and any required certifications on the packaging. Custom packaging design services are available at no additional charge for bulk orders.",
  },
  {
    question: "What countries do you export to?",
    answer:
      "We export to buyers across the globe, with a strong presence in North America, Europe, the Middle East, Southeast Asia, and Australia. Our products comply with international phytosanitary and quality standards required for export to most countries. If you have specific import requirements for your country, please reach out and we will ensure full compliance.",
  },
  {
    question: "What certifications do you provide?",
    answer:
      "We are registered with the Coir Board of India, Coconut Development Board, APEDA, and MSME. All shipments come with Phytosanitary Certificates, Certificate of Origin, and lab test reports. We can also provide additional certifications as required by the importing country or buyer.",
  },
  {
    question: "Can you customise product specifications?",
    answer:
      "Absolutely. We work closely with our manufacturing partners in Pollachi, Tamil Nadu to customise products to your exact requirements. This includes EC levels, moisture content, compression ratios, chip-to-pith ratios, packaging sizes, and more. Share your specifications and we will provide a detailed quotation.",
  },
  {
    question: "What is the typical lead time for orders?",
    answer:
      "Standard lead time is 15-25 days from order confirmation and advance payment receipt. For larger or custom orders, lead time may extend to 30 days. We provide regular updates on production and shipping status throughout the process.",
  },
  {
    question: "How do you ensure product quality?",
    answer:
      "Quality assurance is at the core of our operations. We conduct pre-shipment lab testing for key parameters including EC, pH, moisture content, heavy metals, and pathogens. We work with established, verified manufacturing units and perform on-site quality inspections. Lab reports are shared with buyers before and after shipment.",
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="py-24 bg-secondary">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="text-sm font-medium uppercase tracking-widest text-accent">
              Frequently Asked Questions
            </p>
            <h2 className="mt-3 font-serif text-3xl text-secondary-foreground sm:text-4xl text-balance">
              Common buyer questions answered
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              {"Have a question that's not listed here? Feel free to reach out to us directly and our team will get back to you within 24 hours."}
            </p>
            <Button asChild className="mt-8" size="lg">
              <a href="#contact">
                Ask a Question
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>

          <div className="lg:col-span-3">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`faq-${index}`}
                  className="border-border"
                >
                  <AccordionTrigger className="text-left text-base font-medium text-secondary-foreground hover:no-underline hover:text-primary">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  )
}
