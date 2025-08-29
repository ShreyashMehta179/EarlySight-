import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, ShieldCheck, UploadCloud, BarChart, Lightbulb, FileText, HeartPulse } from "lucide-react" // Import HeartPulse
import Link from "next/link"
import { TestimonialsCarousel } from "@/components/testimonials-carousel" // Import TestimonialsCarousel

export default function DashboardPage() {
  return (
    <div className="flex-1 p-4 md:p-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Genomic Health Dashboard</h1>
          <p className="text-muted-foreground">Your personalized genetic health insights</p>
        </div>
        <Badge variant="secondary" className="flex items-center gap-2">
          <CheckCircle className="size-4 text-green-500" />
          All pipelines operational
          <ShieldCheck className="size-4 text-blue-500" />
          Secure
          {/* Heartbeat animation for status badge */}
          <HeartPulse className="size-4 text-red-500 animate-pulse" />
        </Badge>
      </div>

      {/* Hero Animation: DNA Helix SVG */}
      <div className="relative mb-8 flex items-center justify-center h-32 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-950 dark:to-blue-950 rounded-lg overflow-hidden">
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="dnaGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="hsl(var(--primary-foreground))" />
            </linearGradient>
          </defs>
          <path
            d="M10 50 C 30 20, 70 80, 90 50 S 130 20, 170 80"
            fill="none"
            stroke="url(#dnaGradient)"
            strokeWidth="2"
            strokeLinecap="round"
            className="animate-dna-helix"
            style={{
              transformOrigin: "center",
              animation: "dnaHelix 8s linear infinite",
              strokeDasharray: "1000",
              strokeDashoffset: "0",
            }}
          >
            <animate attributeName="stroke-dashoffset" from="0" to="1000" dur="8s" repeatCount="indefinite" />
          </path>
          <path
            d="M10 50 C 30 80, 70 20, 90 50 S 130 80, 170 20"
            fill="none"
            stroke="url(#dnaGradient)"
            strokeWidth="2"
            strokeLinecap="round"
            className="animate-dna-helix"
            style={{
              transformOrigin: "center",
              animation: "dnaHelix 8s linear infinite reverse",
              strokeDasharray: "1000",
              strokeDashoffset: "0",
            }}
          >
            <animate attributeName="stroke-dashoffset" from="0" to="1000" dur="8s" repeatCount="indefinite" />
          </path>
        </svg>
        <h2 className="relative z-10 text-2xl font-bold text-black">Your Genomic Journey Starts Here</h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Files Processed</CardTitle>
            <UploadCloud className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">2 completed, 1 processing</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Risk Assessments</CardTitle>
            <BarChart className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3 conditions analyzed</div>
            <p className="text-xs text-muted-foreground">Coronary Artery Disease – High</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Health Recommendations</CardTitle>
            <Lightbulb className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4 insights</div>
            <p className="text-xs text-muted-foreground">2 high priority</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">EHR Records</CardTitle>
            <FileText className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5 medical history items</div>
            <p className="text-xs text-muted-foreground">Last sync: Today</p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Risk Assessment Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              <li>
                <span className="font-medium">Coronary Artery Disease:</span> 85th percentile → Risk Score 76 →{" "}
                <span className="font-semibold text-red-500">High risk</span>
              </li>
              <li>
                <span className="font-medium">Type 2 Diabetes:</span> 15th percentile → Risk Score 22 →{" "}
                <span className="font-semibold text-green-500">Low risk</span>
              </li>
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <Button asChild>
              <Link href="/upload">
                <UploadCloud className="mr-2 size-4" /> Upload Genomic Data
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/risk-analysis">
                <BarChart className="mr-2 size-4" /> View Risk Analysis
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/health-insights">
                <Lightbulb className="mr-2 size-4" /> Health Insights
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4 text-center">What Our Users Say</h2>
        <TestimonialsCarousel />
      </div>

      {/* Onboarding Tour Placeholder */}
      <div className="mt-8 p-4 border rounded-lg bg-muted/50 text-muted-foreground text-center">
        <h3 className="font-semibold mb-2">Onboarding Tour Placeholder</h3>
        <p>
          A step-by-step guided tour (e.g., using `react-joyride`) would be implemented here to highlight key features
          for new users. This functionality requires an external library not available in this environment.
        </p>
      </div>
    </div>
  )
}
