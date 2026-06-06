"use client"

import Image from "next/image"
import { MapPin, Clock, Star, Phone } from "lucide-react"
import { buildWhatsAppLink } from "@/lib/menu-data"
import { useReveal } from "@/hooks/use-reveal"

export function Location() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <section id="lokasi" className="relative overflow-hidden bg-[#1A1A1A] text-background">
      <div className="absolute inset-0">
        <Image
          src="/images/interior.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-[#1A1A1A]/70" />
      </div>

      <div
        ref={ref}
        className="reveal relative z-10 mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32"
      >
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">
              Kunjungi Kami
            </span>
            <h2 className="mt-5 font-heading text-4xl font-semibold leading-tight tracking-tight text-balance md:text-5xl">
              Lokasi &amp; Jam Buka
            </h2>

            <ul className="mt-10 space-y-7">
              <li className="flex items-start gap-4">
                <MapPin className="mt-0.5 size-5 shrink-0 text-primary-foreground/80" strokeWidth={1.75} />
                <div>
                  <p className="font-semibold">Alamat</p>
                  <p className="mt-1 text-background/70">
                    Jalan Meranti, Sicincin Hilir, Payakumbuh Timur
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Clock className="mt-0.5 size-5 shrink-0 text-primary-foreground/80" strokeWidth={1.75} />
                <div>
                  <p className="font-semibold">Jam Operasional</p>
                  <p className="mt-1 text-background/70">
                    Buka setiap hari &middot; Tutup pukul 10.00 PM
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Star className="mt-0.5 size-5 shrink-0 text-primary-foreground/80" strokeWidth={1.75} />
                <div>
                  <p className="font-semibold">Rating 4.3 dari 248 Ulasan Google</p>
                  <p className="mt-1 text-background/70">
                    Dipercaya oleh pelanggan setia kami.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Phone className="mt-0.5 size-5 shrink-0 text-primary-foreground/80" strokeWidth={1.75} />
                <div>
                  <p className="font-semibold">Pemesanan</p>
                  <a
                    href={buildWhatsAppLink(
                      "Halo Kuninan Restaurant, saya mau memesan.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-background/70 underline-offset-4 hover:text-background hover:underline"
                  >
                    0852-6371-5747
                  </a>
                </div>
              </li>
            </ul>
          </div>

          <div className="overflow-hidden rounded-2xl ring-1 ring-background/15">
            <iframe
              title="Lokasi Kuninan Restaurant"
              src="https://www.google.com/maps?q=Sicincin+Hilir+Payakumbuh+Timur&output=embed"
              className="h-full min-h-[22rem] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
