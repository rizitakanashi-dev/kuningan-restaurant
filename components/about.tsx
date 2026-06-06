"use client"

import { Utensils, ShoppingBag, Bike } from "lucide-react"
import { useReveal } from "@/hooks/use-reveal"

const SERVICES = [
  {
    icon: Utensils,
    title: "Dine-in",
    desc: "Makan di tempat dengan suasana yang nyaman dan hangat.",
  },
  {
    icon: ShoppingBag,
    title: "Takeaway",
    desc: "Bawa pulang hidangan favoritmu dengan praktis.",
  },
  {
    icon: Bike,
    title: "Delivery",
    desc: "Pesan antar langsung ke lokasimu via WhatsApp.",
  },
]

export function About() {
  const ref = useReveal<HTMLDivElement>()
  const cardsRef = useReveal<HTMLDivElement>()

  return (
    <section id="tentang" className="bg-background py-24 md:py-32">
      <div ref={ref} className="reveal mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-14 md:grid-cols-2 md:gap-20">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Tentang Kuninan
            </span>
            <h2 className="mt-5 font-heading text-4xl font-semibold leading-tight tracking-tight text-balance md:text-5xl">
              Hidangan bergaya Jepang yang ramah di lidah lokal
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Kuninan Restaurant berkomitmen menyajikan hidangan autentik Jepang
              dengan bahan segar dan kualitas terbaik. Setiap sajian kami racik
              dengan teliti agar tetap terasa istimewa namun akrab dengan selera
              lokal Payakumbuh.
            </p>
          </div>

          <div ref={cardsRef} className="stagger grid gap-5 sm:grid-cols-3 md:grid-cols-1">
            {SERVICES.map((service) => (
              <div
                key={service.title}
                className="group flex items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <service.icon className="size-5" strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {service.desc}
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
