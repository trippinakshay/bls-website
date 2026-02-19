"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Mail, Phone, MapPin, Send, Globe } from "lucide-react"

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section id="contact" className="py-24 bg-secondary">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-accent">
              Get In Touch
            </p>
            <h2 className="mt-3 font-serif text-3xl text-secondary-foreground sm:text-4xl lg:text-5xl text-balance">
              {"Let's discuss your requirements"}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Whether you need bulk cocopeat, custom coir blends, or want to
              explore partnership opportunities, we are here to help.
            </p>

            <div className="mt-12 flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-secondary-foreground">Email</p>
                  <a
                    href="mailto:export@bioloopsupply.com"
                    className="mt-1 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    export@bioloopsupply.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-secondary-foreground">India</p>
                  <a
                    href="tel:+919423766117"
                    className="mt-1 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    +91 9423766117
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-secondary-foreground">
                    Canada (WhatsApp Only)
                  </p>
                  <a
                    href="https://wa.me/15879698326"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    +1 587 969 8326
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Globe className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-secondary-foreground">Website</p>
                  <a
                    href="https://www.bioloopsupply.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    www.bioloopsupply.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-secondary-foreground">
                    Headquarters
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Nagpur, Maharashtra, India
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-8">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Send className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mt-6 font-serif text-2xl text-card-foreground">
                  Thank you for your enquiry
                </h3>
                <p className="mt-3 text-sm text-muted-foreground">
                  {"We'll review your requirements and get back to you within 24-48 hours."}
                </p>
                <Button
                  className="mt-6"
                  variant="outline"
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Enquiry
                </Button>
              </div>
            ) : (
              <form
                action="https://formspree.io/f/mjgeonkk"
                method="POST"
                className="flex flex-col gap-6"
              >
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_subject" value="New Export Enquiry from Website" />
                <input type="hidden" name="_template" value="table" />
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" name="name" placeholder="Your name" required />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="company">Company</Label>
                    <Input id="company" name="company" placeholder="Company name" />
                  </div>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" placeholder="you@company.com" required />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="country">Country</Label>
                    <Input id="country" name="country" placeholder="Your country" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" name="phone" type="tel" placeholder="+1 234 567 8900" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="product">Product Interest</Label>
                  <select
                    id="product"
                    name="product"
                    className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm text-foreground ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    defaultValue=""
                  >
                    <option value="" disabled>Select a product</option>
                    <option value="Cocopeat / Coir Pith Blocks">Cocopeat / Coir Pith Blocks</option>
                    <option value="Coir Fibre">Coir Fibre</option>
                    <option value="Coco Grow Bags & Discs">Coco Grow Bags & Discs</option>
                    <option value="Custom Blend">Custom Blend</option>
                    <option value="Multiple Products">Multiple Products</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell us about your requirements, quantities, specifications..."
                    rows={4}
                    required
                  />
                </div>
                <Button type="submit" size="lg" className="w-full sm:w-auto">
                  Submit Enquiry
                  <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
