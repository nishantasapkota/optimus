import { type NextRequest, NextResponse } from "next/server"
import { createNursingLead, exportNursingLeads, getNursingLeads } from "@/lib/db-utils"
import { requireAdmin } from "@/lib/api-auth"

export async function GET(request: NextRequest) {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized

  try {
    const { searchParams } = request.nextUrl
    const search = searchParams.get("search") || ""
    const status = searchParams.get("status") || "all"
    if (searchParams.get("export") === "all") {
      const leads = await exportNursingLeads({ search, status })
      return NextResponse.json({ leads })
    }
    const page = Math.max(1, Number.parseInt(searchParams.get("page") || "1") || 1)
    const limit = Math.min(100, Math.max(1, Number.parseInt(searchParams.get("limit") || "25") || 25))
    const result = await getNursingLeads({
      page,
      limit,
      search,
      status,
    })
    return NextResponse.json({ ...result, totalPages: Math.max(1, Math.ceil(result.total / result.limit)) })
  } catch (error) {
    console.error("Error fetching leads:", error)
    return NextResponse.json({ error: "Failed to fetch leads" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const required = ["fullName", "mobileNumber", "ceeStatus", "preferredCourse", "preferredDestination", "currentCity", "discoverySource"]
    if (required.some((field) => !String(body[field] || "").trim())) {
      return NextResponse.json({ error: "Please complete all required fields" }, { status: 400 })
    }
    if (body.discoverySource === "Other" && !String(body.discoverySourceOther || "").trim()) {
      return NextResponse.json({ error: "Please tell us how you found out about us" }, { status: 400 })
    }

    const result = await createNursingLead({
      fullName: body.fullName.trim(),
      mobileNumber: body.mobileNumber.trim(),
      whatsappNumber: body.whatsappNumber?.trim() || body.mobileNumber.trim(),
      ceeStatus: body.ceeStatus,
      ceeRankScore: body.ceeRankScore?.trim() || "",
      plusTwoGpa: body.plusTwoGpa?.trim() || "",
      englishGrade: body.englishGrade?.trim() || "",
      ieltsPteStatus: body.ieltsPteStatus || "Not taken",
      preferredCourse: body.preferredCourse,
      preferredDestination: body.preferredDestination,
      currentCity: body.currentCity.trim(),
      status: "new",
      campaignSource: body.campaignSource || "website",
      campaignMedium: body.campaignMedium || "organic",
      campaignName: body.campaignName || "",
      campaignContent: body.campaignContent || "",
      discoverySource: body.discoverySource,
      discoverySourceOther: body.discoverySource === "Other" ? body.discoverySourceOther.trim() : "",
    })

    return NextResponse.json({ success: true, id: result.insertedId }, { status: 201 })
  } catch (error) {
    console.error("Error creating lead:", error)
    return NextResponse.json({ error: "Failed to save your details" }, { status: 500 })
  }
}
