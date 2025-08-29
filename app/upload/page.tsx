"use client"

import { Badge } from "@/components/ui/badge"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { UploadCloud, FileText, CheckCircle, Loader2 } from "lucide-react"
import { Progress } from "@/components/ui/progress"

export default function UploadDataPage() {
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null)
  const [uploadProgress, setUploadProgress] = React.useState(0)
  const [isUploading, setIsUploading] = React.useState(false)
  const [consentGiven, setConsentGiven] = React.useState(false)
  const [uploadHistory, setUploadHistory] = React.useState([
    { name: "sample_genome1.vcf", format: "VCF", size: "1.2 GB", status: "Completed" },
    { name: "rawdata_2024.fastq", format: "FASTQ", size: "5.8 GB", status: "Processing" },
  ])

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setSelectedFile(event.target.files[0])
      setUploadProgress(0)
    }
  }

  const handleUpload = () => {
    if (selectedFile && consentGiven) {
      setIsUploading(true)
      let progress = 0
      const interval = setInterval(() => {
        progress += 10
        setUploadProgress(progress)
        if (progress >= 100) {
          clearInterval(interval)
          setIsUploading(false)
          setUploadHistory((prev) => [
            ...prev,
            {
              name: selectedFile.name,
              format: selectedFile.name.split(".").pop()?.toUpperCase() || "N/A",
              size: `${(selectedFile.size / (1024 * 1024 * 1024)).toFixed(2)} GB`,
              status: "Completed",
            },
          ])
          setSelectedFile(null)
          setUploadProgress(0)
        }
      }, 200) // Simulate upload progress
    }
  }

  return (
    <div className="flex-1 p-4 md:p-8">
      <h1 className="mb-6 text-3xl font-bold">Upload Genomic Data</h1>
      <p className="mb-6 text-muted-foreground">Securely upload your genomic files for analysis.</p>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Upload Files</CardTitle>
        </CardHeader>
        <CardContent>
          <div
            className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 p-8 text-center transition-colors hover:border-gray-400"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault()
              if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                setSelectedFile(e.dataTransfer.files[0])
                setUploadProgress(0)
              }
            }}
          >
            <UploadCloud className="mb-4 size-12 text-muted-foreground" />
            <p className="text-lg font-medium">Drag & drop your .vcf or .fastq files here</p>
            <p className="text-sm text-muted-foreground">or</p>
            <Label htmlFor="file-upload" className="cursor-pointer text-blue-600 hover:underline">
              click to select files
            </Label>
            <Input id="file-upload" type="file" accept=".vcf,.fastq" className="sr-only" onChange={handleFileChange} />
          </div>

          {selectedFile && (
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between rounded-md border p-4">
                <div className="flex items-center gap-3">
                  <FileText className="size-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{selectedFile.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Format: {selectedFile.name.split(".").pop()?.toUpperCase()} | Size:{" "}
                      {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                  </div>
                </div>
                {isUploading ? (
                  <Progress value={uploadProgress} className="w-[150px]" />
                ) : uploadProgress === 100 ? (
                  <CheckCircle className="size-5 text-green-500" />
                ) : null}
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="consent"
                  checked={consentGiven}
                  onCheckedChange={(checked) => setConsentGiven(!!checked)}
                />
                <label
                  htmlFor="consent"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  I consent to the processing of my genomic data for health analysis.
                </label>
              </div>
              <Button onClick={handleUpload} disabled={!selectedFile || !consentGiven || isUploading}>
                {isUploading ? (
                  <>
                    <Loader2 className="mr-2 size-4 animate-spin" /> Uploading...
                  </>
                ) : (
                  "Start Upload"
                )}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Upload History</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>File Name</TableHead>
                <TableHead>Format</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {uploadHistory.map((entry, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{entry.name}</TableCell>
                  <TableCell>{entry.format}</TableCell>
                  <TableCell>{entry.size}</TableCell>
                  <TableCell>
                    <Badge variant={entry.status === "Completed" ? "success" : "secondary"}>{entry.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
