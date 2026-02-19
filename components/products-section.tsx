"use client"

import Image from "next/image"
import { useState } from "react"
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ProductSpec {
  label: string
  value: string
}

interface Product {
  name: string
  description: string
  image: string
  highlights: string[]
  specs: ProductSpec[]
}

const products: Product[] = [
  {
    name: "Cocopeat / Coir Pith",
    description:
      "A versatile, 100% organic growing medium ideal for horticulture, hydroponics, and soil conditioning. Available in blocks, briquettes, and loose form with customizable EC levels to suit global buyer requirements.",
    image: "/images/cocopeat-product.jpg",
    highlights: [
      "Low EC / High EC options",
      "5kg blocks & briquettes",
      "Bulk & retail packaging",
    ],
    specs: [
      { label: "Moisture Content", value: "15-20% (max)" },
      { label: "EC Level", value: "Low EC (<0.5 mS/cm) / High EC (>1.0 mS/cm)" },
      { label: "pH Range", value: "5.5 - 6.8" },
      { label: "Compression Ratio", value: "5:1 / 7:1 / 8:1" },
      { label: "Packaging", value: "5kg blocks, 650g briquettes, loose bags" },
      { label: "MOQ", value: "1 x 20ft container (18-22 MT)" },
      { label: "Lead Time", value: "15-25 days from order confirmation" },
      { label: "HS Code", value: "4503.10 / 5305.00.90" },
    ],
  },
  {
    name: "Coir Fibre",
    description:
      "Natural coconut husk fibres used in manufacturing, erosion control, mattress padding, and horticultural applications. Available in various lengths, grades, and in both brown and white fibre variants.",
    image: "/images/coir-fiber-product.jpg",
    highlights: [
      "Brown & white fibre",
      "Cut & uncut lengths",
      "Baled packaging",
    ],
    specs: [
      { label: "Moisture Content", value: "15-22% (max)" },
      { label: "Fibre Length", value: "6-8 inches (short) / 10-30 cm (long)" },
      { label: "pH Range", value: "5.5 - 6.5" },
      { label: "Impurity Content", value: "<5%" },
      { label: "Packaging", value: "30kg / 50kg bales, customizable" },
      { label: "MOQ", value: "1 x 20ft container (~16-18 MT)" },
      { label: "Lead Time", value: "15-25 days from order confirmation" },
      { label: "HS Code", value: "5305.00.10 / 5305.00.90" },
    ],
  },
  {
    name: "Coco Grow Bags & Discs",
    description:
      "Pre-formed cocopeat growing solutions for commercial greenhouse operations and nurseries. Compressed blocks and discs that expand with water, washed and buffered to ensure optimal plant growth.",
    image: "/images/coco-blocks-product.jpg",
    highlights: [
      "Custom blend ratios (chips/pith/fibre)",
      "Multiple sizes available",
      "Washed & buffered",
    ],
    specs: [
      { label: "Moisture Content", value: "15-20% (max)" },
      { label: "EC Level", value: "<0.5 mS/cm (washed & buffered)" },
      { label: "pH Range", value: "5.8 - 6.5" },
      { label: "Grow Bag Sizes", value: "100x15x12cm, 100x18x14cm (customizable)" },
      { label: "Disc Sizes", value: "80mm, 100mm, 120mm diameter" },
      { label: "Packaging", value: "Shrink-wrapped, pallet-packed" },
      { label: "MOQ", value: "1 x 20ft container" },
      { label: "Lead Time", value: "20-30 days from order confirmation" },
      { label: "HS Code", value: "4503.10 / 5305.00.90" },
    ],
  },
]

function ProductCard({ product }: { product: Product }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card transition-all hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <h3 className="font-serif text-xl text-card-foreground">
          {product.name}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {product.description}
        </p>
        <ul className="mt-4 flex flex-col gap-2">
          {product.highlights.map((spec) => (
            <li
              key={spec}
              className="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              {spec}
            </li>
          ))}
        </ul>

        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-6 flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
        >
          {expanded ? "Hide Specifications" : "View Full Specifications"}
          {expanded ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </button>

        {expanded && (
          <div className="mt-4 overflow-hidden rounded-md border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-secondary">
                  <th className="px-4 py-3 text-left font-medium text-secondary-foreground">
                    Parameter
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-secondary-foreground">
                    Specification
                  </th>
                </tr>
              </thead>
              <tbody>
                {product.specs.map((spec, index) => (
                  <tr
                    key={spec.label}
                    className={index % 2 === 0 ? "bg-card" : "bg-secondary/50"}
                  >
                    <td className="px-4 py-3 font-medium text-card-foreground">
                      {spec.label}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {spec.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-4">
          <Button asChild variant="outline" size="sm">
            <a href="#contact">
              Enquire Now
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}

export function ProductsSection() {
  return (
    <section id="products" className="py-24 bg-secondary">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-widest text-accent">
              Our Products
            </p>
            <h2 className="mt-3 font-serif text-3xl text-secondary-foreground sm:text-4xl lg:text-5xl text-balance">
              Premium coir products sourced from India
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            We also accept custom product blends and bulk requirements based on
            buyer specifications. Contact us for tailored solutions.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
