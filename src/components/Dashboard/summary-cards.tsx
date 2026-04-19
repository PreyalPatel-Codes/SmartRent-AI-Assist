import type { ReactNode } from "react"
import { Card } from "@/components/ui/card"
import { Users, IndianRupee, Clock, TrendingUp, TrendingDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface SummaryCardProps {
  title: string
  value: string
  change: string
  changeType: "increase" | "decrease"
  icon: ReactNode
  trend: number[]
}

function MiniChart({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const denom = Math.max(data.length - 1, 1)

  const points = data
    .map((value, index) => {
      const x = (index / denom) * 60
      const y = 24 - ((value - min) / range) * 20
      return `${x},${y}`
    })
    .join(" ")

  return (
    <svg width="60" height="28" className="overflow-visible">
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SummaryCard({
  title,
  value,
  change,
  changeType,
  icon,
  trend,
}: SummaryCardProps) {
  const isPositive = changeType === "increase"

  return (
    <Card className="relative overflow-hidden p-5">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            {value}
          </p>
          <div className="mt-2 flex items-center gap-1.5">
            {isPositive ? (
              <TrendingUp className="size-4 text-emerald-500" />
            ) : (
              <TrendingDown className="size-4 text-red-500" />
            )}
            <span
              className={cn(
                "text-sm font-medium",
                isPositive ? "text-emerald-500" : "text-red-500"
              )}
            >
              {change}
            </span>
            <span className="text-sm text-muted-foreground">from last month</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            {icon}
          </div>
          <MiniChart
            data={trend}
            color={isPositive ? "#10b981" : "#ef4444"}
          />
        </div>
      </div>
    </Card>
  )
}

export function SummaryCards() {
  const cards: SummaryCardProps[] = [
    {
      title: "Total Active Tenants",
      value: "24",
      change: "+3",
      changeType: "increase",
      icon: <Users className="size-5" />,
      trend: [18, 19, 18, 21, 22, 23, 24],
    },
    {
      title: "Total Expected Rent",
      value: "₹4,85,000",
      change: "+₹25,000",
      changeType: "increase",
      icon: <IndianRupee className="size-5" />,
      trend: [420000, 435000, 445000, 460000, 470000, 480000, 485000],
    },
    {
      title: "Pending Rent",
      value: "₹72,500",
      change: "-₹15,000",
      changeType: "decrease",
      icon: <Clock className="size-5" />,
      trend: [95000, 90000, 88000, 85000, 80000, 75000, 72500],
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => (
        <SummaryCard key={card.title} {...card} />
      ))}
    </div>
  )
}
