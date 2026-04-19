import { Sidebar, MobileNav } from "@/components/Dashboard/sidebar"
import { Header } from "@/components/Dashboard/header"
import { SummaryCards } from "@/components/Dashboard/summary-cards"
import { TenantList } from "@/components/Dashboard/tenant-list"
import { AlertBanner } from "@/components/Dashboard/alert-banner"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <MobileNav />
      <main className="pb-20 lg:ml-20 lg:pb-0">
        <Header />
        <div className="px-4 py-6 md:px-6 lg:px-8">
          <AlertBanner />
          <div className="mt-6">
            <SummaryCards />
          </div>
          <TenantList />
        </div>
      </main>
    </div>
  )
}
