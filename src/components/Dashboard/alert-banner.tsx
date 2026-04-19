import { Button } from "@/components/ui/button"
import { AlertCircle, X } from "lucide-react"
import { useState } from "react"

export function AlertBanner() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="relative mt-4 flex flex-col gap-3 rounded-xl bg-primary p-4 text-primary-foreground sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3 sm:items-center">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-foreground/20">
          <AlertCircle className="size-5" />
        </div>
        <div>
          <p className="font-semibold">3 Tenants have pending rent payments!</p>
          <p className="mt-0.5 text-sm text-primary-foreground/80">
            Review and send payment reminders to keep your cash flow healthy.
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 sm:shrink-0">
        <Button
          variant="secondary"
          size="sm"
          className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
        >
          Review Payments
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="size-8 text-primary-foreground/70 hover:bg-primary-foreground/20 hover:text-primary-foreground"
          onClick={() => setIsVisible(false)}
        >
          <X className="size-4" />
        </Button>
      </div>
    </div>
  )
}
