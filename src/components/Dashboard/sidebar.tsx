import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Building2,
  FileBarChart,
  Settings,
  Home,
} from "lucide-react"
import { NavLink } from "react-router-dom"

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Building2, label: "Properties", href: "/properties" },
  { icon: FileBarChart, label: "Reports", href: "/reports" },
  { icon: Settings, label: "Settings", href: "/settings" },
]

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-20 flex-col bg-sidebar lg:flex">
      <div className="flex h-16 items-center justify-center border-b border-sidebar-border">
        <div className="flex size-10 items-center justify-center rounded-xl bg-sidebar-primary">
          <Home className="size-5 text-sidebar-primary-foreground" />
        </div>
      </div>

      <nav className="flex flex-1 flex-col items-center gap-2 py-6">
        {navItems.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            end={item.href === "/"}
            className={({ isActive }) =>
              cn(
                "group flex size-12 flex-col items-center justify-center rounded-xl transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-primary"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
              )
            }
          >
            <item.icon className="size-5" />
            <span className="sr-only">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="flex flex-col items-center gap-2 border-t border-sidebar-border py-4">
        <div className="flex size-10 items-center justify-center rounded-full bg-sidebar-accent text-sm font-medium text-sidebar-foreground">
          JD
        </div>
      </div>
    </aside>
  )
}

export function MobileNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-card lg:hidden">
      <div className="flex h-16 items-center justify-around">
        {navItems.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            end={item.href === "/"}
            className={({ isActive }) =>
              cn(
                "flex flex-col items-center gap-1 px-3 py-2 transition-colors",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )
            }
          >
            <item.icon className="size-5" />
            <span className="text-xs font-medium">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
