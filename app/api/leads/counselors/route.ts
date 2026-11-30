import { NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { requireAdmin } from "@/lib/api-auth"

export async function GET() {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized

  try {
    const db = await getDatabase()
    const [users, admins] = await Promise.all([
      db.collection("users").find({ status: "active" }).project({ name: 1, email: 1, role: 1 }).toArray(),
      db.collection("admins").find({}).project({ name: 1, email: 1, role: 1 }).toArray(),
    ])
    const counselors = [...users, ...admins]
      .filter((account) => account.name || account.email)
      .map((account) => ({
        id: account._id.toString(),
        name: account.name || account.email,
        email: account.email || "",
        role: account.role || "user",
      }))
      .sort((a, b) => a.name.localeCompare(b.name))
    return NextResponse.json({ counselors })
  } catch (error) {
    console.error("Error fetching counselors:", error)
    return NextResponse.json({ error: "Failed to fetch counselors" }, { status: 500 })
  }
}
