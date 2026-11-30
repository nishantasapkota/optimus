"use client";

import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Sparkles,
  X,
  ArrowRight,
  Bell,
  CheckCircle2,
  GraduationCap,
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export function HomePopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent
        showCloseButton={false}
        className="sm:max-w-5xl p-0 overflow-hidden border border-slate-200 rounded-[2rem] bg-white shadow-2xl overflow-y-auto max-h-[92vh]"
      >
        <DialogTitle className="sr-only">UK Nursing counselling</DialogTitle>
        <div className="grid md:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-[280px] overflow-hidden bg-gradient-to-br from-blue-950 via-blue-800 to-cyan-700 p-8 md:min-h-[500px]">
            <img
              style={{ filter: "brightness(0.8)" }}
              src="https://res.cloudinary.com/ddpjgl0pw/image/upload/v1796056773/optimus/media/qnb6zbqzwerut7dig2lh.png"
              alt="Nursing professional"
              className="pointer-events-none absolute bottom-0 left-1/2 z-10 h-[88%] max-w-none -translate-x-1/2 object-contain md:h-[92%]"
            />
            <div className="pointer-events-none absolute inset-0 z-[15] bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.28),transparent_42%)]" />

            <div className="absolute left-6 top-6 z-20">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/20 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md"
              >
                <Sparkles className="h-3.5 w-3.5" />
                CEE Aspirants 2026
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.45 }}
              className="absolute bottom-6 left-6 right-6 z-20 space-y-5"
            >
              <div className="space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80">
                  UK Bachelor&apos;s in Nursing
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold text-white leading-tight">
                  Turn your CEE result into a global nursing career.
                </h2>
                <p className="text-sm text-white/85 leading-relaxed">
                  Get a personalised eligibility review, university shortlist,
                  and scholarship guidance from our UK admissions team.
                </p>
              </div>

              <div className="rounded-2xl border border-white/25 bg-white/15 px-4 py-3 backdrop-blur-md">
                <p className="text-[11px] uppercase tracking-[0.16em] text-white/70">
                  Designed for
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-white">
                  <GraduationCap className="h-4 w-4" /> +2 graduates and CEE
                  aspirants
                </p>
              </div>
            </motion.div>
          </div>

          <div className="relative px-6 py-8 sm:px-8 md:px-10 md:py-10 bg-[radial-gradient(circle_at_top_left,#f8fafc,transparent_55%)]">
            <button
              onClick={handleClose}
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
              aria-label="Close popup"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.4 }}
              className="space-y-8"
            >
              <div className="space-y-4 pt-7 md:pt-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-700">
                  <Bell className="h-3.5 w-3.5" />
                  Limited counselling slots
                </div>
                <h3 className="text-2xl font-semibold text-slate-900 leading-tight">
                  Study Bachelor&apos;s in Nursing in the UK.
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  Tell us about your CEE and academic profile. We&apos;ll help
                  you understand your best-fit route to a UK nursing degree.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                  What you&apos;ll receive
                </p>
                <div className="mt-3 space-y-2.5">
                  {[
                    "Free profile and eligibility assessment",
                    "UK university and scholarship shortlist",
                    "One-on-one counselling with an expert",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 text-red-600 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <Link
                  href="/uk-nursing"
                  className="w-full"
                  onClick={handleClose}
                >
                  <Button className="h-12 w-full rounded-xl bg-slate-900 text-white hover:bg-red-600 transition group">
                    Get Free Counseling
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Button
                  onClick={handleClose}
                  variant="outline"
                  className="h-12 w-full rounded-xl border-slate-300 text-slate-700 hover:bg-slate-100"
                >
                  Dismiss
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
