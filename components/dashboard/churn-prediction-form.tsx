"use client"

import { useState } from "react"
import { Loader2, TrendingUp, TrendingDown, AlertTriangle, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { useNotifications } from "@/lib/notifications-context"
import { cn } from "@/lib/utils"

interface PredictionResult {
  probability: number
  willChurn: boolean
  riskLevel: "low" | "medium" | "high"
  factors: string[]
}

export function ChurnPredictionForm() {
  const { addNotification } = useNotifications()
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<PredictionResult | null>(null)

  // Form state
  const [formData, setFormData] = useState({
    tenure: "",
    monthlyCharges: "",
    totalCharges: "",
    contract: "",
    paymentMethod: "",
    internetService: "",
    onlineSecurity: false,
    techSupport: false,
    streamingTV: false,
    streamingMovies: false,
    paperlessBilling: false,
    seniorCitizen: false,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setResult(null)

    // Simulate ML prediction
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Calculate mock probability based on form data
    let probability = 0.3 // Base probability

    // Risk factors
    if (formData.contract === "month-to-month") probability += 0.2
    if (Number(formData.tenure) < 12) probability += 0.15
    if (Number(formData.monthlyCharges) > 70) probability += 0.1
    if (!formData.onlineSecurity) probability += 0.05
    if (!formData.techSupport) probability += 0.05
    if (formData.paperlessBilling) probability += 0.03
    if (formData.paymentMethod === "electronic-check") probability += 0.1

    // Protective factors
    if (formData.contract === "two-year") probability -= 0.25
    if (Number(formData.tenure) > 24) probability -= 0.15
    if (formData.onlineSecurity && formData.techSupport) probability -= 0.1

    // Clamp probability
    probability = Math.max(0.05, Math.min(0.95, probability))

    const willChurn = probability > 0.5
    const riskLevel: PredictionResult["riskLevel"] =
      probability < 0.35 ? "low" : probability < 0.65 ? "medium" : "high"

    const factors: string[] = []
    if (formData.contract === "month-to-month") factors.push("Month-to-month contract")
    if (Number(formData.tenure) < 12) factors.push("Short tenure (<12 months)")
    if (Number(formData.monthlyCharges) > 70) factors.push("High monthly charges")
    if (!formData.onlineSecurity) factors.push("No online security")
    if (!formData.techSupport) factors.push("No tech support")
    if (formData.paymentMethod === "electronic-check") factors.push("Electronic check payment")

    const prediction: PredictionResult = {
      probability: Math.round(probability * 100),
      willChurn,
      riskLevel,
      factors: factors.slice(0, 4),
    }

    setResult(prediction)
    setIsLoading(false)

    // Add notification
    addNotification({
      title: willChurn ? "High Risk Customer" : "Low Risk Customer",
      message: `Customer has ${prediction.probability}% churn probability`,
      type: willChurn ? "warning" : "success",
    })
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Customer Data Input
          </CardTitle>
          <CardDescription>
            Enter customer details to predict churn probability
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="tenure">Tenure (months)</Label>
                <Input
                  id="tenure"
                  type="number"
                  placeholder="e.g., 12"
                  value={formData.tenure}
                  onChange={(e) => setFormData({ ...formData, tenure: e.target.value })}
                  className="bg-secondary/50"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="monthlyCharges">Monthly Charges ($)</Label>
                <Input
                  id="monthlyCharges"
                  type="number"
                  step="0.01"
                  placeholder="e.g., 70.50"
                  value={formData.monthlyCharges}
                  onChange={(e) => setFormData({ ...formData, monthlyCharges: e.target.value })}
                  className="bg-secondary/50"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="totalCharges">Total Charges ($)</Label>
                <Input
                  id="totalCharges"
                  type="number"
                  step="0.01"
                  placeholder="e.g., 1500.00"
                  value={formData.totalCharges}
                  onChange={(e) => setFormData({ ...formData, totalCharges: e.target.value })}
                  className="bg-secondary/50"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contract">Contract Type</Label>
                <Select
                  value={formData.contract}
                  onValueChange={(value) => setFormData({ ...formData, contract: value })}
                  required
                >
                  <SelectTrigger id="contract" className="bg-secondary/50">
                    <SelectValue placeholder="Select contract" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="month-to-month">Month-to-month</SelectItem>
                    <SelectItem value="one-year">One year</SelectItem>
                    <SelectItem value="two-year">Two year</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="paymentMethod">Payment Method</Label>
                <Select
                  value={formData.paymentMethod}
                  onValueChange={(value) => setFormData({ ...formData, paymentMethod: value })}
                  required
                >
                  <SelectTrigger id="paymentMethod" className="bg-secondary/50">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="electronic-check">Electronic Check</SelectItem>
                    <SelectItem value="mailed-check">Mailed Check</SelectItem>
                    <SelectItem value="bank-transfer">Bank Transfer</SelectItem>
                    <SelectItem value="credit-card">Credit Card</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="internetService">Internet Service</Label>
                <Select
                  value={formData.internetService}
                  onValueChange={(value) => setFormData({ ...formData, internetService: value })}
                  required
                >
                  <SelectTrigger id="internetService" className="bg-secondary/50">
                    <SelectValue placeholder="Select service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dsl">DSL</SelectItem>
                    <SelectItem value="fiber-optic">Fiber Optic</SelectItem>
                    <SelectItem value="no">No Internet</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4">
              <Label className="text-base">Additional Services</Label>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { key: "onlineSecurity", label: "Online Security" },
                  { key: "techSupport", label: "Tech Support" },
                  { key: "streamingTV", label: "Streaming TV" },
                  { key: "streamingMovies", label: "Streaming Movies" },
                  { key: "paperlessBilling", label: "Paperless Billing" },
                  { key: "seniorCitizen", label: "Senior Citizen" },
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                    <Label htmlFor={item.key} className="cursor-pointer">
                      {item.label}
                    </Label>
                    <Switch
                      id={item.key}
                      checked={formData[item.key as keyof typeof formData] as boolean}
                      onCheckedChange={(checked) =>
                        setFormData({ ...formData, [item.key]: checked })
                      }
                    />
                  </div>
                ))}
              </div>
            </div>

            <Button type="submit" className="w-full h-12" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Analyzing Customer Data...
                </>
              ) : (
                "Predict Churn Probability"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingDown className="w-5 h-5 text-primary" />
            Prediction Result
          </CardTitle>
          <CardDescription>
            ML model analysis and recommendations
          </CardDescription>
        </CardHeader>
        <CardContent>
          {result ? (
            <div className="space-y-6">
              <div className="text-center p-6 rounded-xl bg-secondary/30">
                <div
                  className={cn(
                    "inline-flex items-center justify-center w-20 h-20 rounded-full mb-4",
                    result.riskLevel === "low"
                      ? "bg-primary/20"
                      : result.riskLevel === "medium"
                      ? "bg-warning/20"
                      : "bg-destructive/20"
                  )}
                >
                  {result.riskLevel === "low" ? (
                    <CheckCircle className="w-10 h-10 text-primary" />
                  ) : result.riskLevel === "medium" ? (
                    <AlertTriangle className="w-10 h-10 text-warning" />
                  ) : (
                    <TrendingDown className="w-10 h-10 text-destructive" />
                  )}
                </div>
                <h3
                  className={cn(
                    "text-4xl font-bold mb-2",
                    result.riskLevel === "low"
                      ? "text-primary"
                      : result.riskLevel === "medium"
                      ? "text-warning"
                      : "text-destructive"
                  )}
                >
                  {result.probability}%
                </h3>
                <p className="text-lg font-medium">
                  {result.willChurn ? "Likely to Churn" : "Likely to Stay"}
                </p>
                <p className="text-sm text-muted-foreground capitalize">
                  {result.riskLevel} Risk
                </p>
              </div>

              {result.factors.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-medium">Key Risk Factors:</h4>
                  <ul className="space-y-2">
                    {result.factors.map((factor, index) => (
                      <li
                        key={index}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-destructive" />
                        {factor}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-3">
                <h4 className="font-medium">Recommended Actions:</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {result.riskLevel === "high" ? (
                    <>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                        Offer contract upgrade with discount
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                        Provide free tech support for 3 months
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                        Schedule a customer satisfaction call
                      </li>
                    </>
                  ) : result.riskLevel === "medium" ? (
                    <>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                        Send loyalty rewards email
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                        Offer bundle discount
                      </li>
                    </>
                  ) : (
                    <>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                        Continue standard engagement
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                        Consider for referral program
                      </li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-80 text-muted-foreground">
              <div className="w-16 h-16 rounded-full bg-secondary/50 flex items-center justify-center mb-4">
                <TrendingUp className="w-8 h-8 opacity-50" />
              </div>
              <p className="text-center">
                Enter customer data and click predict to see the churn analysis
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
