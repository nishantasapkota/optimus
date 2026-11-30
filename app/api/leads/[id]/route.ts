import { NextResponse } from "next/server"
import { deleteNursingLead, updateNursingLead } from "@/lib/db-utils"
import { requireAdmin } from "@/lib/api-auth"

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized

  try {
    const { id } = await params
    const body = await request.json()
    const allowed = ["status", "assignedCounselorId", "assignedCounselor", "followUpNote"]
    const updates = Object.fromEntries(Object.entries(body).filter(([key]) => allowed.includes(key)))
    const result = await updateNursingLead(id, updates)
    if (!result.matchedCount) return NextResponse.json({ error: "Lead not found" }, { status: 404 })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error updating lead:", error)
    return NextResponse.json({ error: "Failed to update lead" }, { status: 500 })
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized

  try {
    const { id } = await params
    const result = await deleteNursingLead(id)
    if (!result.deletedCount) return NextResponse.json({ error: "Lead not found" }, { status: 404 })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting lead:", error)
    return NextResponse.json({ error: "Failed to delete lead" }, { status: 500 })
  }
}
