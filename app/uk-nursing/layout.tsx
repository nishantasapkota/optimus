import { Header } from "@/components/public/header"
import { Footer } from "@/components/public/footer"

export default function UkNursingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col bg-white">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
