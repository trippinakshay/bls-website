"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronDown } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function HeroSection() {
  const { ref: statsRef, isVisible: statsVisible } = useScrollAnimation(0.3)

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image -- flows behind the transparent nav */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-coconut-plantation.jpg"
          alt="Lush coconut plantation in southern India"
          fill
          className="object-cover scale-105"
          priority
        />
        {/* Gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-32 pt-40">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-white/60 animate-fade-in-up">
            India-Based Merchant Exporter
          </p>
          <h1 className="font-serif text-4xl leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl text-balance animate-fade-in-up animation-delay-200">
            Connecting Global Buyers with Premium Coir Products
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg animate-fade-in-up animation-delay-400">
            Reliable sourcing, custom blends, and seamless export solutions for
            cocopeat, coir fibre, and agricultural commodities from India.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 animate-fade-in-up animation-delay-600">
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg"
            >
              <a href="#products">
                Explore Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white backdrop-blur-sm"
            >
              <a href="#contact">Get a Quote</a>
            </Button>
          </div>
        </div>

        {/* Stats bar at bottom of hero */}
        <div
          ref={statsRef}
          className={`mt-20 grid grid-cols-2 gap-6 sm:grid-cols-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-8 ${
            statsVisible ? "animate-fade-in-up animation-delay-300" : "opacity-0"
          }`}
        >
          {[
            { number: "15+", label: "Countries Served" },
            { number: "500+", label: "Containers Exported" },
            { number: "100%", label: "Organic Products" },
            { number: "24/7", label: "Buyer Support" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-serif text-3xl text-white sm:text-4xl">
                {stat.number}
              </p>
              <p className="mt-1 text-xs uppercase tracking-widest text-white/50 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-float">
        <a href="#about" aria-label="Scroll to about section">
          <ChevronDown className="h-6 w-6 text-white/40" />
        </a>
      </div>
    </section>
  )
}
