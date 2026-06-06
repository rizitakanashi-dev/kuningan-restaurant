"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useReveal } from "@/hooks/use-reveal"

const PHOTOS = [
  { src: "/images/interior.png", alt: "Suasana interior Kuninan Restaurant" },
  { src: "/images/gallery-dining.png", alt: "Area makan yang nyaman" },
  { src: "/images/gallery-counter.png", alt: "Bar dapur terbuka" },
  { src: "/images/gallery-facade.png", alt: "Tampak depan restoran di sore hari" },
  { src: "/images/gallery-booth.png", alt: "Area booth yang hangat dan intim" },
  { src: "/images/gallery-detail.png", alt: "Detail penataan meja makan" },
]

export function Gallery() {
  const reveal = useReveal<HTMLDivElement>()
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)
  // Float accumulator so sub-pixel speed isn't rounded away to 0 each frame
  const posRef = useRef(0)
  // Timestamp until which auto-scroll yields to a manual interaction
  const manualUntil = useRef(0)

  // Auto-scroll loop
  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return

    let raf = 0
    let last = performance.now()
    const speed = 0.045 // px per ms
    posRef.current = el.scrollLeft

    const tick = (now: number) => {
      const dt = now - last
      last = now
      const half = el.scrollWidth / 2
      const driving = !paused && half > 0 && now >= manualUntil.current
      if (driving) {
        posRef.current += speed * dt
        if (posRef.current >= half) posRef.current -= half
        el.scrollLeft = posRef.current
      } else {
        // Keep accumulator in sync while paused / during manual scroll
        posRef.current = el.scrollLeft
      }
      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [paused])

  const nudge = (dir: number) => {
    const el = scrollerRef.current
    if (!el) return
    // Let the smooth scroll finish before auto-scroll resumes
    manualUntil.current = performance.now() + 700
    el.scrollBy({ left: dir * 360, behavior: "smooth" })
  }

  // Drag-to-scroll (desktop)
  const drag = useRef({ active: false, startX: 0, startLeft: 0 })

  const onPointerDown = (e: React.PointerEvent) => {
    const el = scrollerRef.current
    if (!el) return
    drag.current = { active: true, startX: e.clientX, startLeft: el.scrollLeft }
    setPaused(true)
    el.setPointerCapture(e.pointerId)
    el.style.cursor = "grabbing"
  }

  const onPointerMove = (e: React.PointerEvent) => {
    const el = scrollerRef.current
    if (!el || !drag.current.active) return
    el.scrollLeft = drag.current.startLeft - (e.clientX - drag.current.startX)
  }

  const onPointerUp = (e: React.PointerEvent) => {
    const el = scrollerRef.current
    drag.current.active = false
    setPaused(false)
    if (el) el.style.cursor = "grab"
    el?.releasePointerCapture?.(e.pointerId)
  }

  return (
    <section id="galeri" className="bg-[#1A1A1A] py-24 text-background md:py-32">
      <div
        ref={reveal}
        className="reveal mx-auto mb-12 flex max-w-6xl flex-col gap-6 px-5 md:flex-row md:items-end md:justify-between md:px-8"
      >
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Galeri
          </span>
          <h2 className="mt-5 font-heading text-4xl font-semibold leading-tight tracking-tight text-balance md:text-5xl">
            Intip suasana restoran kami
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-background/70">
            Geser untuk menjelajahi setiap sudut Kuninan Restaurant. Galeri
            bergulir otomatis, atau gulir sendiri sesukamu.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => nudge(-1)}
            aria-label="Foto sebelumnya"
            className="flex size-11 items-center justify-center rounded-full border border-background/25 text-background transition-all hover:scale-105 hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            aria-label="Foto berikutnya"
            className="flex size-11 items-center justify-center rounded-full border border-background/25 text-background transition-all hover:scale-105 hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        className="flex gap-5 overflow-x-auto px-5 pb-4 md:px-8 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ cursor: "grab" }}
      >
        {[...PHOTOS, ...PHOTOS].map((photo, i) => (
          <figure
            key={i}
            className="group relative aspect-[4/5] w-64 shrink-0 overflow-hidden rounded-2xl ring-1 ring-background/10 sm:w-72 md:w-80"
          >
            <Image
              src={photo.src || "/placeholder.svg"}
              alt={photo.alt}
              fill
              sizes="(max-width: 768px) 70vw, 20rem"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              draggable={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <figcaption className="absolute inset-x-0 bottom-0 translate-y-3 p-4 text-sm font-medium text-background opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              {photo.alt}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
