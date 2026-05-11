"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const monthlyData = [
  { month: "Jan", churned: 45, retained: 320, rate: 12.3 },
  { month: "Feb", churned: 52, retained: 310, rate: 14.4 },
  { month: "Mar", churned: 38, retained: 340, rate: 10.1 },
  { month: "Apr", churned: 62, retained: 295, rate: 17.4 },
  { month: "May", churned: 48, retained: 330, rate: 12.7 },
  { month: "Jun", churned: 55, retained: 315, rate: 14.9 },
  { month: "Jul", churned: 41, retained: 345, rate: 10.6 },
  { month: "Aug", churned: 58, retained: 300, rate: 16.2 },
  { month: "Sep", churned: 35, retained: 355, rate: 9.0 },
  { month: "Oct", churned: 47, retained: 325, rate: 12.6 },
  { month: "Nov", churned: 42, retained: 338, rate: 11.1 },
  { month: "Dec", churned: 39, retained: 350, rate: 10.0 },
]

const riskDistribution = [
  { range: "0-20%", count: 2845, color: "var(--chart-1)" },
  { range: "20-40%", count: 1523, color: "var(--chart-2)" },
  { range: "40-60%", count: 987, color: "var(--chart-3)" },
  { range: "60-80%", count: 654, color: "var(--chart-4)" },
  { range: "80-100%", count: 234, color: "var(--chart-5)" },
]

export function ChurnChart() {
  return (
    <Card className="bg-card border-border col-span-full lg:col-span-2">
      <CardHeader>
        <CardTitle>Churn Analytics</CardTitle>
        <CardDescription>Customer churn trends and risk distribution</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="trends">
          <TabsList className="mb-4">
            <TabsTrigger value="trends">Monthly Trends</TabsTrigger>
            <TabsTrigger value="distribution">Risk Distribution</TabsTrigger>
          </TabsList>
          <TabsContent value="trends" className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="churned" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-4)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--chart-4)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="retained" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis
                  dataKey="month"
                  stroke="var(--muted-foreground)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="var(--muted-foreground)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "var(--foreground)" }}
                />
                <Area
                  type="monotone"
                  dataKey="retained"
                  stroke="var(--chart-1)"
                  fillOpacity={1}
                  fill="url(#retained)"
                  name="Retained"
                />
                <Area
                  type="monotone"
                  dataKey="churned"
                  stroke="var(--chart-4)"
                  fillOpacity={1}
                  fill="url(#churned)"
                  name="Churned"
                />
              </AreaChart>
            </ResponsiveContainer>
          </TabsContent>
          <TabsContent value="distribution" className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={riskDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis
                  dataKey="range"
                  stroke="var(--muted-foreground)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="var(--muted-foreground)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "var(--foreground)" }}
                />
                <Bar
                  dataKey="count"
                  fill="var(--chart-1)"
                  radius={[4, 4, 0, 0]}
                  name="Customers"
                />
              </BarChart>
            </ResponsiveContainer>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
