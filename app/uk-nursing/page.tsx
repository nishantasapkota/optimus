"use client"

import { useLayoutEffect, useState, type ComponentProps, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CheckCircle2, GraduationCap, Loader2 } from "lucide-react"
import { toast } from "sonner"

const selectClass = "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"

export default function UkNursingLeadPage() {
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [discoverySource, setDiscoverySource] = useState("")

  useLayoutEffect(() => {
    const previousRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = "manual"

    // The shared navbar switches to its solid, high-contrast state after 20px.
    const revealNavbar = () => window.scrollTo(0, 24)
    revealNavbar()
    const frame = requestAnimationFrame(revealNavbar)
    window.addEventListener("pageshow", revealNavbar)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("pageshow", revealNavbar)
      window.history.scrollRestoration = previousRestoration
    }
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    const form = new FormData(event.currentTarget)
    const query = new URLSearchParams(window.location.search)
    const data = Object.fromEntries(form.entries())
    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...data,
        campaignSource: query.get("utm_source") || query.get("source") || "website",
        campaignMedium: query.get("utm_medium") || "organic",
        campaignName: query.get("utm_campaign") || "",
        campaignContent: query.get("utm_content") || query.get("fbclid") || "",
      }),
    })
    setLoading(false)
    if (!response.ok) return toast.error((await response.json()).error || "Please try again.")
    setSubmitted(true)
    toast.success("Your counselling request has been received.")
  }

  return (
    <div className="bg-slate-50">
      <section className="px-4 pb-12 pt-32 md:pb-16 md:pt-36"><div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-3xl bg-gradient-to-br from-blue-950 to-cyan-700 p-7 text-white shadow-xl md:p-9">
          <GraduationCap className="h-10 w-10 text-cyan-200" />
          <h2 className="mt-6 text-3xl font-semibold">Get free counselling for UK Nursing.</h2>
          <p className="mt-4 text-sm leading-6 text-blue-100">Our advisors will review your CEE and +2 profile, explain your options, and help build your application plan.</p>
          <div className="mt-8 space-y-4 text-sm">{["Eligibility and profile assessment", "University and scholarship shortlist", "English test and application guidance"].map((item) => <div key={item} className="flex gap-3"><CheckCircle2 className="h-5 w-5 shrink-0 text-cyan-200" />{item}</div>)}</div>
        </div>
        <Card className="border-slate-200 shadow-lg">{submitted ? <CardContent className="py-16 text-center"><div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100"><CheckCircle2 className="h-9 w-9 text-emerald-600" /></div><h2 className="mt-5 text-2xl font-semibold">Thank you!</h2><p className="mx-auto mt-2 max-w-md text-slate-600">Your details are with our UK Nursing team. We&apos;ll contact you soon for your free counselling session.</p><Button className="mt-6" onClick={() => setSubmitted(false)}>Submit another response</Button></CardContent> : <><CardHeader><CardTitle>Tell us about yourself</CardTitle><CardDescription>Fields marked with * are required.</CardDescription></CardHeader><CardContent><form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
          <Field label="Full Name *" name="fullName" required /><Field label="Mobile Number *" name="mobileNumber" type="tel" required /><Field label="WhatsApp Number" name="whatsappNumber" type="tel" /><Select label="CEE Status *" name="ceeStatus" required options={["Appearing", "Passed", "Waiting for result", "Not appearing"]} /><Field label="CEE Rank / Score" name="ceeRankScore" /><Field label="+2 GPA" name="plusTwoGpa" placeholder="e.g. 3.45" /><Field label="English Grade" name="englishGrade" placeholder="e.g. A / B+" /><Select label="IELTS / PTE Status" name="ieltsPteStatus" options={["Not taken", "Preparing", "IELTS completed", "PTE completed"]} /><Select label="Preferred Course *" name="preferredCourse" required options={["BSc (Hons) Nursing", "Mental Health Nursing", "Children's Nursing", "Adult Nursing", "Not sure yet"]} /><Field label="Preferred Destination *" name="preferredDestination" placeholder="e.g. London, United Kingdom" required /><Field label="Current City *" name="currentCity" required />
          <div className="space-y-2 sm:col-span-2"><Label htmlFor="discoverySource">How did you find out about us? *</Label><select id="discoverySource" name="discoverySource" required value={discoverySource} onChange={(event) => setDiscoverySource(event.target.value)} className={selectClass}><option value="" disabled>Select an option</option><option>Facebook</option><option>Instagram</option><option>WhatsApp</option><option>Other</option></select></div>
          {discoverySource === "Other" && <div className="space-y-2 sm:col-span-2"><Label htmlFor="discoverySourceOther">Please specify *</Label><Input id="discoverySourceOther" name="discoverySourceOther" required placeholder="Tell us how you found out about us" /></div>}
          <Button type="submit" disabled={loading} className="h-11 sm:col-span-2">{loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}{loading ? "Submitting..." : "Get Free Counseling"}</Button>
        </form></CardContent></>}</Card>
      </div></section>
    </div>
  )
}

function Field({ label, name, ...props }: { label: string; name: string } & ComponentProps<typeof Input>) { return <div className="space-y-2"><Label htmlFor={name}>{label}</Label><Input id={name} name={name} {...props} /></div> }
function Select({ label, name, options, required }: { label: string; name: string; options: string[]; required?: boolean }) { return <div className="space-y-2"><Label htmlFor={name}>{label}</Label><select id={name} name={name} required={required} defaultValue="" className={selectClass}><option value="" disabled>Select an option</option>{options.map((option) => <option key={option}>{option}</option>)}</select></div> }
