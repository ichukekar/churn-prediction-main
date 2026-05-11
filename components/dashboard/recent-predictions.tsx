"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

const recentPredictions = [
  {
    id: "4521",
    name: "John Anderson",
    email: "j.anderson@email.com",
    probability: 87,
    risk: "high" as const,
    contract: "Month-to-month",
    tenure: 3,
  },
  {
    id: "3892",
    name: "Sarah Mitchell",
    email: "s.mitchell@email.com",
    probability: 45,
    risk: "medium" as const,
    contract: "One year",
    tenure: 14,
  },
  {
    id: "2156",
    name: "Michael Chen",
    email: "m.chen@email.com",
    probability: 12,
    risk: "low" as const,
    contract: "Two year",
    tenure: 36,
  },
  {
    id: "5789",
    name: "Emily Davis",
    email: "e.davis@email.com",
    probability: 72,
    risk: "high" as const,
    contract: "Month-to-month",
    tenure: 6,
  },
  {
    id: "1234",
    name: "Robert Wilson",
    email: "r.wilson@email.com",
    probability: 23,
    risk: "low" as const,
    contract: "Two year",
    tenure: 48,
  },
]

export function RecentPredictions() {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle>Recent Predictions</CardTitle>
        <CardDescription>Latest customer churn analysis results</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentPredictions.map((prediction) => (
            <div
              key={prediction.id}
              className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Avatar className="w-10 h-10">
                  <AvatarFallback className="bg-primary/10 text-primary text-sm">
                    {prediction.name.split(" ").map((n) => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-sm">{prediction.name}</p>
                  <p className="text-xs text-muted-foreground">
                    ID #{prediction.id} • {prediction.tenure} mo tenure
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <p className="text-xs text-muted-foreground">{prediction.contract}</p>
                </div>
                <div
                  className={cn(
                    "w-14 text-center font-semibold text-sm py-1 px-2 rounded",
                    prediction.risk === "high"
                      ? "bg-destructive/20 text-destructive"
                      : prediction.risk === "medium"
                      ? "bg-warning/20 text-warning"
                      : "bg-primary/20 text-primary"
                  )}
                >
                  {prediction.probability}%
                </div>
                <Badge
                  variant="outline"
                  className={cn(
                    "capitalize",
                    prediction.risk === "high"
                      ? "border-destructive/50 text-destructive"
                      : prediction.risk === "medium"
                      ? "border-warning/50 text-warning"
                      : "border-primary/50 text-primary"
                  )}
                >
                  {prediction.risk}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
