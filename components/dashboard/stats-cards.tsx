"use client"

import { Users, TrendingDown, TrendingUp, DollarSign, ArrowUp, ArrowDown } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const stats = [
  {
    title: "Total Customers",
    value: "7,043",
    change: "+12.5%",
    trend: "up" as const,
    icon: Users,
    description: "Active subscriptions",
  },
  {
    title: "Churn Rate",
    value: "26.5%",
    change: "-3.2%",
    trend: "down" as const,
    icon: TrendingDown,
    description: "vs last month",
  },
  {
    title: "At Risk",
    value: "1,869",
    change: "+5.1%",
    trend: "up" as const,
    icon: TrendingUp,
    description: "High probability",
  },
  {
    title: "Revenue Saved",
    value: "$245K",
    change: "+18.3%",
    trend: "up" as const,
    icon: DollarSign,
    description: "From retention",
  },
]

export function StatsCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <stat.icon className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="flex items-center gap-1 mt-1">
              <span
                className={cn(
                  "flex items-center text-xs font-medium",
                  stat.trend === "up" && stat.title !== "At Risk"
                    ? "text-primary"
                    : stat.trend === "down" && stat.title === "Churn Rate"
                    ? "text-primary"
                    : stat.title === "At Risk"
                    ? "text-warning"
                    : "text-destructive"
                )}
              >
                {stat.trend === "up" ? (
                  <ArrowUp className="w-3 h-3 mr-0.5" />
                ) : (
                  <ArrowDown className="w-3 h-3 mr-0.5" />
                )}
                {stat.change}
              </span>
              <span className="text-xs text-muted-foreground">
                {stat.description}
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
