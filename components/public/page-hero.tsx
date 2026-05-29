"use client"

import { Breadcrumb } from "@/components/public/breadcrumb"
import { Compass } from "lucide-react"
import { motion } from "framer-motion"
import Image from "next/image"

interface PageHeroProps {
  badge?: string
  title: React.ReactNode
  description: string
  breadcrumbItems?: { label: string; href?: string }[]
  heroImage?: {
    src: string
    alt: string
    objectPosition?: string
  }
}

export function PageHero({
  badge = "Institutional Grade Excellence",
  title,
  description,
  breadcrumbItems,
  heroImage,
}: PageHeroProps) {
  return (
    <section
      className={`relative isolate flex overflow-hidden bg-[#061224] pt-28 text-white ${
        heroImage ? "min-h-[540px] items-stretch pb-0" : "min-h-[440px] items-center pb-16"
      }`}
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(115deg,#071326_0%,#0d2342_46%,#a01d2c_100%)]" />
        <div className="absolute inset-0 opacity-[0.16] [background-image:linear-gradient(135deg,rgba(255,255,255,0.32)_1px,transparent_1px)] [background-size:26px_26px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#061224] to-transparent" />
        <div className="absolute left-0 top-0 h-full w-1/2 bg-[linear-gradient(90deg,rgba(6,18,36,0.95),rgba(6,18,36,0.72),transparent)]" />

        {heroImage && (
          <Image
            src={heroImage.src}
            alt={heroImage.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35 mix-blend-luminosity lg:opacity-45"
            style={{ objectPosition: heroImage.objectPosition ?? "center" }}
          />
        )}

        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,18,36,0.98)_0%,rgba(6,18,36,0.9)_42%,rgba(6,18,36,0.38)_100%)]" />
      </div>

      <div
        className={`container relative z-20 grid w-full ${
          heroImage ? "pb-0 pt-8 md:pt-10 lg:pt-12" : "py-8 md:py-10 lg:py-12"
        }`}
      >
        <div
          className={`grid w-full items-center gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(320px,0.62fr)] ${
            heroImage ? "min-h-[420px]" : ""
          }`}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex max-w-3xl flex-col items-start justify-center lg:-translate-y-14"
          >
            {breadcrumbItems && (
              <Breadcrumb items={breadcrumbItems} theme="dark" className="mb-6" />
            )}

            <div className="inline-flex w-fit max-w-full items-center gap-3 border-l-2 border-red-500 bg-white/[0.07] px-4 py-3 shadow-[0_18px_48px_rgba(0,0,0,0.24)] backdrop-blur-md">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-white text-blue-950">
                <Compass className="h-4 w-4" />
              </span>
              <span className="min-w-0 text-xs font-bold uppercase text-white/90 md:text-sm">
                {badge}
              </span>
            </div>

            <h1 className="mt-7 max-w-3xl text-4xl font-black leading-[1.03] text-white drop-shadow-2xl md:text-5xl lg:text-6xl">
              {title}
            </h1>

            <p className="mt-5 max-w-2xl border-l border-white/20 pl-5 text-base font-medium leading-relaxed text-blue-50/82 md:text-lg">
              {description}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.12 }}
            className={heroImage ? "relative w-full max-w-[640px] self-end justify-self-center lg:-translate-x-8 lg:translate-y-12 xl:-translate-x-12" : "relative"}
            aria-hidden="true"
          >
            {heroImage ? (
              <div className="relative mx-auto h-80 w-full overflow-visible md:h-[430px] lg:h-[500px]">
                <Image
                  src={heroImage.src}
                  alt={heroImage.alt}
                  fill
                  priority
                  sizes="(min-width: 1280px) 44vw, (min-width: 1024px) 48vw, 92vw"
                  className="origin-bottom scale-110 object-contain object-bottom drop-shadow-[0_34px_55px_rgba(0,0,0,0.45)] md:scale-[1.15] lg:scale-125"
                  style={{ objectPosition: heroImage.objectPosition ?? "right bottom" }}
                />
              </div>
            ) : (
              <div className="relative hidden h-72 overflow-hidden border border-white/12 bg-white/[0.06] shadow-[0_40px_80px_-60px_rgba(0,0,0,0.9)] backdrop-blur md:block lg:h-[380px]">
                <div className="absolute inset-8 border border-white/12" />
                <div className="absolute left-8 top-8 h-16 w-16 border-l-2 border-t-2 border-red-400" />
                <div className="absolute bottom-8 right-8 h-16 w-16 border-b-2 border-r-2 border-blue-300" />
                <div className="absolute left-12 top-1/2 h-px w-3/4 bg-white/20" />
                <div className="absolute left-1/3 top-12 h-3/4 w-px bg-white/16" />
                <div className="absolute bottom-16 left-12 h-2 w-28 bg-red-500" />
                <div className="absolute bottom-16 left-44 h-2 w-44 bg-white/24" />
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
