"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Badge } from "@/components/ui/badge"

const riskData = [
  {
    condition: "Coronary Artery Disease",
    riskScore: 76,
    percentile: 85,
    confidence: 89,
    status: "High",
  },
  {
    condition: "Type 2 Diabetes",
    riskScore: 22,
    percentile: 15,
    confidence: 92,
    status: "Low",
  },
  {
    condition: "Breast Cancer",
    riskScore: 54,
    percentile: 70,
    confidence: 80,
    status: "Medium",
  },
  {
    condition: "Alzheimer's Disease",
    riskScore: 68,
    percentile: 90,
    confidence: 85,
    status: "High",
  },
  {
    condition: "Osteoporosis",
    riskScore: 35,
    percentile: 30,
    confidence: 95,
    status: "Low",
  },
]

export default function RiskAnalysisPage() {
  const chartData = riskData.map((item) => ({
    name: item.condition,
    "User Score": item.riskScore,
    "Population Average": 50, // Example population average
  }))

  return (
    <div className="flex-1 p-4 md:p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Your Genomic Risk Insights</h1>
        <p className="text-muted-foreground">Detailed polygenic risk scores based on your genetic data.</p>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Risk Score Overview</CardTitle>
          <CardDescription>A summary of your genetic risk for various conditions.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Condition</TableHead>
                <TableHead>Risk Score</TableHead>
                <TableHead>Percentile</TableHead>
                <TableHead>Confidence</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {riskData.map((item, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{item.condition}</TableCell>
                  <TableCell>{item.riskScore}</TableCell>
                  <TableCell>{item.percentile}th</TableCell>
                  <TableCell>{item.confidence}%</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        item.status === "High" ? "destructive" : item.status === "Medium" ? "warning" : "success"
                      }
                    >
                      {item.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Risk Score Comparison Chart</CardTitle>
          <CardDescription>Compare your risk scores against the population average.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              "User Score": {
                label: "User Score",
                color: "hsl(var(--primary))",
              },
              "Population Average": {
                label: "Population Average",
                color: "hsl(var(--muted-foreground))",
              },
            }}
            className="h-[300px] w-full"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} interval={0} />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar
                  dataKey="User Score"
                  fill="var(--color-User-Score)"
                  radius={[4, 4, 0, 0]}
                  isAnimationActive={true}
                />
                <Bar
                  dataKey="Population Average"
                  fill="var(--color-Population-Average)"
                  radius={[4, 4, 0, 0]}
                  isAnimationActive={true}
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
