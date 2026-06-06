"use client"

import Image from "next/image"
import { MENU, orderSingleItemLink, type MenuItem } from "@/lib/menu-data"
import { useReveal } from "@/hooks/use-reveal"
import { ArrowUpRight } from "lucide-react"

function MenuCard({ item }: { item: MenuItem }) {
  return (
    <a
      href={orderSingleItemLink(item.name)}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image || "/placeholder.svg"}
          alt={item.name}
          fill
          sizes="(max-width: 768px) 90vw, 30vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading text-xl font-semibold leading-snug">
            {item.name}
          </h3>
          <span className="shrink-0 rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
            {item.price}
          </span>
        </div>
        {item.note ? (
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {item.note}
          </p>
        ) : null}
        <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium text-foreground/70 transition-colors group-hover:text-primary">
          Pesan via WhatsApp
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </a>
  )
}

export function Menu() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <section id="menu" className="bg-secondary py-24 md:py-32">
      <div ref={ref} className="reveal mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Daftar Menu
          </span>
          <h2 className="mt-5 font-heading text-4xl font-semibold leading-tight tracking-tight text-balance md:text-5xl">
            Pilih favoritmu, langsung pesan
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Klik menu pilihanmu dan kami akan menyiapkan pesan WhatsApp secara
            otomatis untukmu.
          </p>
        </div>

        <div className="mt-16 space-y-16">
          {MENU.map((category) => (
            <div key={category.id}>
              <div className="flex flex-col gap-1 border-b border-border pb-5">
                <h3 className="font-heading text-2xl font-semibold tracking-tight">
                  {category.label}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {category.description}
                </p>
              </div>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {category.items.map((item) => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
