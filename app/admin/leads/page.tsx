"use client"

import { useEffect, useState } from "react"
import { Download, Search, Trash2, Users } from "lucide-react"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

type Lead = { _id: string; fullName: string; mobileNumber: string; ceeStatus: string; ceeRankScore?: string; preferredCourse: string; currentCity: string; status: string; assignedCounselorId?: string; assignedCounselor?: string; followUpNote?: string; campaignSource?: string; campaignName?: string; discoverySource?: string; discoverySourceOther?: string; createdAt: string; [key: string]: string | undefined }
type Counselor = { id: string; name: string; email: string }
const statuses = ["new", "contacted", "follow_up", "qualified", "enrolled", "closed"]

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [counselors, setCounselors] = useState<Counselor[]>([])
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState("all")
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [leadToDelete, setLeadToDelete] = useState<Lead | null>(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    fetch("/api/leads/counselors").then(async (response) => {
      if (!response.ok) throw new Error()
      setCounselors((await response.json()).counselors)
    }).catch(() => toast.error("Could not load counselors"))
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    const timer = window.setTimeout(async () => {
      setLoading(true)
      try {
        const params = new URLSearchParams({ page: String(page), limit: "25", search, status })
        const response = await fetch(`/api/leads?${params}`, { signal: controller.signal })
        if (!response.ok) throw new Error()
        const data = await response.json()
        setLeads(data.leads); setTotal(data.total); setTotalPages(data.totalPages)
      } catch (error) {
        if ((error as Error).name !== "AbortError") toast.error("Could not load leads")
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }, 250)
    return () => { controller.abort(); window.clearTimeout(timer) }
  }, [page, search, status])

  const foundVia = (lead: Lead) => lead.discoverySource === "Other" ? lead.discoverySourceOther : lead.discoverySource || lead.campaignSource || "website"

  async function updateLead(id: string, updates: Record<string, string>) {
    const response = await fetch(`/api/leads/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(updates) })
    if (!response.ok) return toast.error("Could not update lead")
    setLeads((items) => items.map((item) => item._id === id ? { ...item, ...updates } : item)); toast.success("Lead updated")
  }

  async function deleteLead() {
    if (!leadToDelete) return
    setDeleting(true)
    const response = await fetch(`/api/leads/${leadToDelete._id}`, { method: "DELETE" })
    setDeleting(false)
    if (!response.ok) return toast.error("Could not delete lead")
    setLeads((items) => items.filter((item) => item._id !== leadToDelete._id))
    setTotal((count) => count - 1)
    setLeadToDelete(null)
    toast.success("Lead deleted")
  }

  async function exportCsv() {
    const params = new URLSearchParams({ export: "all", search, status })
    const response = await fetch(`/api/leads?${params}`)
    if (!response.ok) return toast.error("Could not export leads")
    const { leads: allLeads } = await response.json() as { leads: Lead[] }
    const headers = ["Name", "Mobile", "CEE status", "CEE rank/score", "Course", "City", "Status", "Counselor", "Follow-up", "Found us via", "Campaign source", "Campaign", "Created"]
    const rows = allLeads.map((lead) => [lead.fullName, lead.mobileNumber, lead.ceeStatus, lead.ceeRankScore, lead.preferredCourse, lead.currentCity, lead.status, lead.assignedCounselor, lead.followUpNote, foundVia(lead), lead.campaignSource, lead.campaignName, new Date(lead.createdAt).toLocaleString()])
    const csv = [headers, ...rows].map((row) => row.map((value) => `"${String(value || "").replaceAll('"', '""')}"`).join(",")).join("\n")
    const link = document.createElement("a"); link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" })); link.download = "uk-nursing-leads.csv"; link.click(); URL.revokeObjectURL(link.href)
  }

  return <div className="space-y-6">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><div className="flex items-center gap-2 text-rose-600"><Users className="h-5 w-5" /><span className="text-sm font-semibold uppercase tracking-wider">Lead management</span></div><h1 className="mt-1 text-3xl font-bold text-slate-900">UK Nursing Leads</h1><p className="mt-2 text-slate-600">CEE aspirants requesting free counselling.</p></div><Button onClick={exportCsv} disabled={!total}><Download className="mr-2 h-4 w-4" />Export all matching leads</Button></div>
    <Card><CardHeader><CardTitle>All leads</CardTitle><CardDescription>{total} matching lead{total === 1 ? "" : "s"} · Page {page} of {totalPages}</CardDescription></CardHeader><CardContent>
      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_180px]"><div className="relative"><Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" /><Input className="pl-9" value={search} onChange={(event) => { setSearch(event.target.value); setPage(1) }} placeholder="Search name, mobile, city or course" /></div><select value={status} onChange={(event) => { setStatus(event.target.value); setPage(1) }} className="h-10 rounded-md border border-input bg-white px-3 text-sm"><option value="all">All statuses</option>{statuses.map((item) => <option key={item} value={item}>{item.replace("_", " ")}</option>)}</select></div>
      <div className="overflow-x-auto"><Table><TableHeader><TableRow><TableHead>Applicant</TableHead><TableHead>Profile</TableHead><TableHead>Source</TableHead><TableHead>Status</TableHead><TableHead>Counselor</TableHead><TableHead>Follow-up</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader><TableBody>
        {loading ? <TableRow><TableCell colSpan={7} className="py-10 text-center">Loading leads…</TableCell></TableRow> : leads.length ? leads.map((lead) => <TableRow key={lead._id}>
          <TableCell><div className="font-medium">{lead.fullName}</div><div className="text-sm text-slate-500">{lead.mobileNumber}</div><div className="text-xs text-slate-400">{lead.currentCity} · {new Date(lead.createdAt).toLocaleDateString()}</div></TableCell>
          <TableCell><div className="text-sm">{lead.preferredCourse}</div><div className="text-xs text-slate-500">CEE: {lead.ceeStatus}{lead.ceeRankScore ? ` · ${lead.ceeRankScore}` : ""}</div></TableCell>
          <TableCell><Badge variant="outline">{foundVia(lead)}</Badge></TableCell>
          <TableCell><select aria-label={`Status for ${lead.fullName}`} value={lead.status} onChange={(event) => updateLead(lead._id, { status: event.target.value })} className="rounded border bg-white px-2 py-1 text-sm">{statuses.map((item) => <option key={item}>{item}</option>)}</select></TableCell>
          <TableCell><select aria-label={`Counselor for ${lead.fullName}`} value={lead.assignedCounselorId || ""} onChange={(event) => { const counselor = counselors.find((item) => item.id === event.target.value); updateLead(lead._id, { assignedCounselorId: counselor?.id || "", assignedCounselor: counselor ? `${counselor.name} (${counselor.email})` : "" }) }} className="max-w-52 rounded border bg-white px-2 py-1 text-sm"><option value="">Unassigned</option>{counselors.map((item) => <option key={item.id} value={item.id}>{item.name}{item.email ? ` — ${item.email}` : ""}</option>)}</select></TableCell>
          <TableCell><Input aria-label={`Follow-up note for ${lead.fullName}`} defaultValue={lead.followUpNote || ""} onBlur={(event) => event.target.value !== (lead.followUpNote || "") && updateLead(lead._id, { followUpNote: event.target.value })} placeholder="Add note" className="min-w-44" /></TableCell>
          <TableCell className="text-right"><Button variant="ghost" size="icon" className="text-red-600 hover:bg-red-50 hover:text-red-700" aria-label={`Delete ${lead.fullName}`} onClick={() => setLeadToDelete(lead)}><Trash2 className="h-4 w-4" /></Button></TableCell>
        </TableRow>) : <TableRow><TableCell colSpan={7} className="py-10 text-center text-slate-500">No leads found.</TableCell></TableRow>}
      </TableBody></Table></div>
      <div className="mt-5 flex items-center justify-between border-t pt-4"><p className="text-sm text-slate-500">Showing {leads.length ? (page - 1) * 25 + 1 : 0}–{Math.min(page * 25, total)} of {total}</p><div className="flex gap-2"><Button variant="outline" size="sm" disabled={page === 1 || loading} onClick={() => setPage((current) => current - 1)}>Previous</Button><Button variant="outline" size="sm" disabled={page >= totalPages || loading} onClick={() => setPage((current) => current + 1)}>Next</Button></div></div>
    </CardContent></Card>
    <AlertDialog open={Boolean(leadToDelete)} onOpenChange={(open) => !open && !deleting && setLeadToDelete(null)}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete lead?</AlertDialogTitle>
          <AlertDialogDescription>This will permanently delete the lead for <span className="font-semibold text-slate-900">{leadToDelete?.fullName}</span>. This action cannot be undone.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
          <AlertDialogAction className="bg-red-600 hover:bg-red-700" disabled={deleting} onClick={deleteLead}>{deleting ? "Deleting..." : "Delete lead"}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  </div>
}
