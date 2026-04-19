import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Bell, FileDown, Calendar, Menu } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="flex h-16 items-center justify-between gap-4 px-4 md:px-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Menu className="size-5" />
          </Button>
          <div>
            <h1 className="text-xl font-bold text-foreground md:text-2xl">
              Dashboard
            </h1>
            <p className="hidden text-sm text-muted-foreground md:block">
              Welcome back! Here&apos;s your property overview.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          {/* Search */}
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search tenants..."
              className="w-48 pl-9 lg:w-64"
            />
          </div>

          {/* Date Range */}
          <Button variant="outline" className="hidden gap-2 lg:flex">
            <Calendar className="size-4" />
            <span>Apr 1 - Apr 19, 2026</span>
          </Button>

          {/* Export */}
          <Button variant="outline" className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
            <FileDown className="size-4" />
            <span className="hidden sm:inline">Export Report</span>
          </Button>

          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="size-5" />
                <Badge className="absolute -right-1 -top-1 flex size-5 items-center justify-center p-0 text-xs">
                  3
                </Badge>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <div className="p-3 border-b border-border">
                <p className="font-semibold">Notifications</p>
              </div>
              <DropdownMenuItem className="flex flex-col items-start gap-1 p-3">
                <p className="font-medium">Rent payment received</p>
                <p className="text-sm text-muted-foreground">
                  Rahul Sharma paid ₹18,000 for Room 101
                </p>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex flex-col items-start gap-1 p-3">
                <p className="font-medium">Payment overdue</p>
                <p className="text-sm text-muted-foreground">
                  Sneha Reddy&apos;s rent is 5 days overdue
                </p>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex flex-col items-start gap-1 p-3">
                <p className="font-medium">New tenant added</p>
                <p className="text-sm text-muted-foreground">
                  Vikram Singh joined Room 202
                </p>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
