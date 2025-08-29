import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { LinkIcon } from "lucide-react"
import Link from "next/link"

const insights = [
  {
    condition: "Coronary Artery Disease",
    insight: "Exercise 5x/week, reduce saturated fat intake, and maintain a healthy weight.",
    priority: "High",
    resources: [
      { name: "AHA: Heart-Healthy Living", url: "#" },
      { name: "Dietary Guidelines for Americans", url: "#" },
    ],
  },
  {
    condition: "Type 2 Diabetes",
    insight: "Routine screening every 2 years, monitor blood sugar, and adopt a balanced diet.",
    priority: "Medium",
    resources: [
      { name: "ADA: Living with Diabetes", url: "#" },
      { name: "Preventing Type 2 Diabetes", url: "#" },
    ],
  },
  {
    condition: "Breast Cancer",
    insight:
      "Annual mammogram starting at age 40, regular self-exams, and consult with your doctor about family history.",
    priority: "High",
    resources: [
      { name: "ACS: Breast Cancer Screening", url: "#" },
      { name: "BRCA Gene Mutations", url: "#" },
    ],
  },
  {
    condition: "Alzheimer's Disease",
    insight: "Engage in mentally stimulating activities, maintain social connections, and follow a brain-healthy diet.",
    priority: "Medium",
    resources: [
      { name: "Alzheimer's Association", url: "#" },
      { name: "Brain Health Tips", url: "#" },
    ],
  },
  {
    condition: "Osteoporosis",
    insight:
      "Ensure adequate calcium and Vitamin D intake, engage in weight-bearing exercises, and consider bone density screenings.",
    priority: "Low",
    resources: [{ name: "National Osteoporosis Foundation", url: "#" }],
  },
]

export default function HealthInsightsPage() {
  return (
    <div className="flex-1 p-4 md:p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Your Health Insights</h1>
        <p className="text-muted-foreground">Actionable tips and recommendations based on your genomic risks.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {insights.map((item, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-semibold">{item.condition}</CardTitle>
              <Badge
                variant={
                  item.priority === "High" ? "destructive" : item.priority === "Medium" ? "warning" : "secondary"
                }
              >
                Priority: {item.priority}
              </Badge>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm text-muted-foreground">{item.insight}</p>
              {item.resources && item.resources.length > 0 && (
                <div className="mt-4">
                  <h3 className="mb-2 text-sm font-medium">Trusted Resources:</h3>
                  <ul className="space-y-1 text-sm">
                    {item.resources.map((resource, resIndex) => (
                      <li key={resIndex} className="flex items-center gap-2">
                        <LinkIcon className="size-4 text-blue-500" />
                        <Link href={resource.url} className="text-blue-600 hover:underline" prefetch={false}>
                          {resource.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
