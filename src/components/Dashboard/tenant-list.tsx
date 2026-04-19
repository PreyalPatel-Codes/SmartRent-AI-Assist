import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Plus, Edit, Trash2, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface Tenant {
  id: string
  name: string
  email: string
  roomNumber: string
  rentAmount: number
  dueDate: string
  policyMode: "easy" | "strict"
  avatar?: string
  status: "paid" | "pending" | "overdue"
}

const initialTenants: Tenant[] = [
  {
    id: "1",
    name: "Rahul Sharma",
    email: "rahul.sharma@email.com",
    roomNumber: "101",
    rentAmount: 18000,
    dueDate: "5th",
    policyMode: "easy",
    status: "paid",
  },
  {
    id: "2",
    name: "Priya Patel",
    email: "priya.patel@email.com",
    roomNumber: "102",
    rentAmount: 22000,
    dueDate: "1st",
    policyMode: "strict",
    status: "pending",
  },
  {
    id: "3",
    name: "Amit Kumar",
    email: "amit.kumar@email.com",
    roomNumber: "103",
    rentAmount: 15000,
    dueDate: "10th",
    policyMode: "easy",
    status: "paid",
  },
  {
    id: "4",
    name: "Sneha Reddy",
    email: "sneha.reddy@email.com",
    roomNumber: "201",
    rentAmount: 25000,
    dueDate: "7th",
    policyMode: "strict",
    status: "overdue",
  },
  {
    id: "5",
    name: "Vikram Singh",
    email: "vikram.singh@email.com",
    roomNumber: "202",
    rentAmount: 20000,
    dueDate: "15th",
    policyMode: "easy",
    status: "paid",
  },
]

const statusColors = {
  paid: "bg-emerald-100 text-emerald-700 border-emerald-200",
  pending: "bg-amber-100 text-amber-700 border-amber-200",
  overdue: "bg-red-100 text-red-700 border-red-200",
}

export function TenantList() {
  const [tenants, setTenants] = useState<Tenant[]>(initialTenants)
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [filterPolicy, setFilterPolicy] = useState<string>("all")

  const filteredTenants = tenants.filter((tenant) => {
    if (filterStatus !== "all" && tenant.status !== filterStatus) return false
    if (filterPolicy !== "all" && tenant.policyMode !== filterPolicy) return false
    return true
  })

  const togglePolicyMode = (tenantId: string) => {
    setTenants((prev) =>
      prev.map((tenant) =>
        tenant.id === tenantId
          ? {
              ...tenant,
              policyMode: tenant.policyMode === "easy" ? "strict" : "easy",
            }
          : tenant
      )
    )
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  return (
    <Card className="mt-6">
      <CardHeader className="flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-xl font-semibold">Tenant Management</CardTitle>
        <Button className="gap-2 bg-primary hover:bg-primary/90">
          <Plus className="size-4" />
          <span className="hidden sm:inline">Add New Tenant</span>
          <span className="sm:hidden">Add</span>
        </Button>
      </CardHeader>
      <CardContent>
        {/* Filters */}
        <div className="mb-6 flex flex-wrap gap-3">
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filter by Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="paid">Paid</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="overdue">Overdue</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterPolicy} onValueChange={setFilterPolicy}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filter by Policy" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Policies</SelectItem>
              <SelectItem value="easy">Easy Mode</SelectItem>
              <SelectItem value="strict">Strict Mode</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Table Header - Desktop */}
        <div className="hidden rounded-lg bg-muted/50 px-4 py-3 text-sm font-medium text-muted-foreground md:grid md:grid-cols-12 md:gap-4">
          <div className="col-span-3">Tenant</div>
          <div className="col-span-2">Room</div>
          <div className="col-span-2">Rent Amount</div>
          <div className="col-span-1">Due Date</div>
          <div className="col-span-2 text-center">Policy Mode</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>

        {/* Tenant Rows */}
        <div className="divide-y divide-border">
          {filteredTenants.map((tenant) => (
            <div
              key={tenant.id}
              className="grid gap-4 py-4 md:grid-cols-12 md:items-center md:px-4"
            >
              {/* Tenant Info */}
              <div className="col-span-3 flex items-center gap-3">
                <Avatar className="size-10">
                  {tenant.avatar && <AvatarImage src={tenant.avatar} alt={tenant.name} />}
                  <AvatarFallback className="bg-primary/10 text-primary font-medium">
                    {getInitials(tenant.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-foreground">{tenant.name}</p>
                  <p className="truncate text-sm text-muted-foreground">{tenant.email}</p>
                </div>
              </div>

              {/* Room Number */}
              <div className="col-span-2 flex items-center gap-2 md:block">
                <span className="text-sm text-muted-foreground md:hidden">Room:</span>
                <Badge
                  variant="secondary"
                  className="bg-primary/10 text-primary font-semibold"
                >
                  #{tenant.roomNumber}
                </Badge>
              </div>

              {/* Rent Amount */}
              <div className="col-span-2 flex items-center gap-2 md:block">
                <span className="text-sm text-muted-foreground md:hidden">Rent:</span>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-foreground">
                    {formatCurrency(tenant.rentAmount)}
                  </span>
                  <Badge
                    variant="outline"
                    className={cn("text-xs capitalize", statusColors[tenant.status])}
                  >
                    {tenant.status}
                  </Badge>
                </div>
              </div>

              {/* Due Date */}
              <div className="col-span-1 flex items-center gap-2 md:block">
                <span className="text-sm text-muted-foreground md:hidden">Due:</span>
                <span className="text-sm text-muted-foreground">{tenant.dueDate}</span>
              </div>

              {/* Policy Mode Toggle */}
              <div className="col-span-2 flex items-center gap-2 md:justify-center">
                <span className="text-sm text-muted-foreground md:hidden">Policy:</span>
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "text-sm font-medium transition-colors",
                      tenant.policyMode === "easy"
                        ? "text-emerald-600"
                        : "text-muted-foreground"
                    )}
                  >
                    Easy
                  </span>
                  <Switch
                    checked={tenant.policyMode === "strict"}
                    onCheckedChange={() => togglePolicyMode(tenant.id)}
                    className="data-[state=checked]:bg-red-500"
                  />
                  <span
                    className={cn(
                      "text-sm font-medium transition-colors",
                      tenant.policyMode === "strict"
                        ? "text-red-600"
                        : "text-muted-foreground"
                    )}
                  >
                    Strict
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="col-span-2 flex items-center justify-end gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5 text-primary border-primary/30 hover:bg-primary/10"
                >
                  <Edit className="size-3.5" />
                  <span className="hidden sm:inline">Edit</span>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="size-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8 text-muted-foreground hover:text-foreground"
                >
                  <X className="size-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {filteredTenants.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-lg font-medium text-muted-foreground">
              No tenants found
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Try adjusting your filters or add a new tenant
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
