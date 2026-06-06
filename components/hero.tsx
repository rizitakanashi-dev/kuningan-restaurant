"use client"

import Image from "next/image"
import { buildWhatsAppLink } from "@/lib/menu-data"

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#1A1A1A] text-background"
    >
      {/* Orange glow accent */}
      <div
        aria-hidden
        className="animate-glow pointer-events-none absolute -right-32 top-1/3 h-[36rem] w-[36rem] rounded-full bg-primary/30 blur-[120px]"
      />
      <div
        aria-hidden
        className="animate-glow pointer-events-none absolute -left-24 bottom-0 h-[24rem] w-[24rem] rounded-full bg-primary/20 blur-[110px] [animation-delay:2s]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pt-28 pb-16 md:grid-cols-2 md:px-8 md:pt-24">
        {/* Kontainer Teks - Ditambahkan flex dan h-auto agar selalu dinamis mendorong elemen ke bawah */}
        <div className="flex h-auto flex-col justify-center">
          <span className="inline-flex self-start items-center gap-2 rounded-full border border-background/20 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-background/70">
            Payakumbuh, Sumatera Barat
          </span>
          
          {/* PERBAIKAN: Mengubah leading-[1.05] menjadi leading-tight agar jarak baris lebih aman, dan menghapus text-balance */}
          <h1 className="mt-6 font-heading text-5xl font-semibold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
            Cita Rasa Autentik Jepang di{" "}
            <span className="text-gradient inline-block">Jantung Payakumbuh</span>
          </h1>
          
          <p className="mt-6 max-w-md text-lg leading-relaxed text-background/70">
            Nikmati ragam pilihan Bento, Ramen, dan Sushi segar dengan kualitas
            terbaik.
          </p>
          
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={buildWhatsAppLink(
                "Halo Kuninan Restaurant, saya mau memesan.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
            >
              Pesan via WhatsApp
            </a>
            <a
              href="#menu"
              className="rounded-full border border-background/25 px-7 py-3.5 text-sm font-semibold text-background transition-colors hover:bg-background/10"
            >
              Lihat Menu
            </a>
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden
            className="animate-glow absolute inset-0 -z-10 mx-auto aspect-square w-full max-w-md rounded-full bg-primary/25 blur-3xl"
          />
          <div className="animate-float relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-background/10">
            <Image
              src="/images/hero-bento.png"
              alt="Special Bento khas Kuninan Restaurant"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-background/15 to-transparent" />
    </section>
  )
}