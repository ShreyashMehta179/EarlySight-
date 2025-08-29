import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, ZoomIn, ZoomOut } from "lucide-react"

export default function DataVisualizationPage() {
  return (
    <div className="flex-1 p-4 md:p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Genomic Data Visualization</h1>
        <p className="text-muted-foreground">Explore your genomic data visually.</p>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Genome Browser</CardTitle>
          <CardDescription>Interactive view of your chromosomes, genes, and variants.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <ZoomIn className="size-4 mr-2" /> Zoom In
              </Button>
              <Button variant="outline" size="sm">
                <ZoomOut className="size-4 mr-2" /> Zoom Out
              </Button>
            </div>
            <Button variant="outline" size="sm">
              <Download className="size-4 mr-2" /> Export Chart
            </Button>
          </div>
          <div className="flex h-[400px] items-center justify-center rounded-lg border border-dashed bg-muted/50 text-muted-foreground">
            <p className="text-center">
              Genome Browser visualization would go here.
              <br />
              (Requires D3.js or similar library, which is not available in this environment.)
            </p>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            **Note:** A full D3.js-powered genome browser is complex and requires the D3.js library to be installed.
            This environment does not support custom npm package installations.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Risk Marker Heatmaps</CardTitle>
          <CardDescription>Visualize the density and correlation of your risk markers.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-[300px] items-center justify-center rounded-lg border border-dashed bg-muted/50 text-muted-foreground">
            <p className="text-center">
              Heatmap visualization would go here.
              <br />
              (Requires D3.js or similar library, which is not available in this environment.)
            </p>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            **Note:** Similar to the genome browser, interactive heatmaps for genomic data typically rely on libraries
            like D3.js.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
