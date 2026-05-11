"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LayoutDashboard, Brain, History } from "lucide-react"
import { StatsCards } from "./stats-cards"
import { ChurnChart } from "./churn-chart"
import { RecentPredictions } from "./recent-predictions"
import { ChurnPredictionForm } from "./churn-prediction-form"

export function Dashboard() {
  return (
    <div className="flex-1 p-4 md:p-6 space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Monitor customer churn metrics and make predictions
        </p>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview" className="gap-2">
            <LayoutDashboard className="w-4 h-4" />
            <span className="hidden sm:inline">Overview</span>
          </TabsTrigger>
          <TabsTrigger value="predict" className="gap-2">
            <Brain className="w-4 h-4" />
            <span className="hidden sm:inline">Predict</span>
          </TabsTrigger>
          <TabsTrigger value="history" className="gap-2">
            <History className="w-4 h-4" />
            <span className="hidden sm:inline">History</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <StatsCards />
          <div className="grid gap-6 lg:grid-cols-3">
            <ChurnChart />
            <RecentPredictions />
          </div>
        </TabsContent>

        <TabsContent value="predict">
          <ChurnPredictionForm />
        </TabsContent>

        <TabsContent value="history">
          <RecentPredictions />
        </TabsContent>
      </Tabs>
    </div>
  )
}
