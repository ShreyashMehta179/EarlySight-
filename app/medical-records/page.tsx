"use client"

import { Button } from "@/components/ui/button"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { CalendarIcon, Search } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { Calendar } from "@/components/ui/calendar"

const medicalRecords = [
  {
    test: "Lipid Profile",
    date: "Jan 15, 2024",
    facility: "CardioHealth Medical",
    value: "195 mg/dL",
    reference: "<200 mg/dL",
    status: "Normal",
    note: "Good lipid control.",
    genomicRelevance: "Correlates with PCSK9 → Recommend monitoring every 6 months.",
  },
  {
    test: "HbA1c",
    date: "Feb 01, 2024",
    facility: "Diabetic Care Clinic",
    value: "5.6%",
    reference: "<5.7%",
    status: "Normal",
    note: "Stable blood sugar levels.",
    genomicRelevance: "Associated with TCF7L2 gene → Continue regular monitoring.",
  },
  {
    test: "Complete Blood Count",
    date: "Mar 10, 2024",
    facility: "General Hospital Lab",
    value: "WBC: 7.2 K/uL",
    reference: "4.5-11.0 K/uL",
    status: "Normal",
    note: "All counts within normal range.",
    genomicRelevance: "No direct genomic correlation noted.",
  },
  {
    test: "Thyroid Panel",
    date: "Apr 05, 2024",
    facility: "Endocrine Health Center",
    value: "TSH: 2.1 mIU/L",
    reference: "0.4-4.0 mIU/L",
    status: "Normal",
    note: "Thyroid function is healthy.",
    genomicRelevance: "Genetic predisposition to thyroid issues (e.g., FOXE1) → Monitor annually.",
  },
]

export default function MedicalRecordsPage() {
  const [filterDate, setFilterDate] = React.useState<Date | undefined>(undefined)
  const [filterTest, setFilterTest] = React.useState<string>("All")
  const [searchTerm, setSearchTerm] = React.useState("")

  const filteredRecords = medicalRecords.filter((record) => {
    const matchesDate = filterDate ? new Date(record.date).toDateString() === filterDate.toDateString() : true
    const matchesTest = filterTest === "All" || record.test === filterTest
    const matchesSearch =
      record.test.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.note.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.genomicRelevance.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesDate && matchesTest && matchesSearch
  })

  const uniqueTests = ["All", ...new Set(medicalRecords.map((record) => record.test))]

  return (
    <div className="flex-1 p-4 md:p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Medical Records</h1>
        <p className="text-muted-foreground">View your lab test data with genomic correlations.</p>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Filter Records</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by keyword..."
              className="pl-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant={"outline"} className="w-full justify-start text-left font-normal">
                <CalendarIcon className="mr-2 size-4" />
                {filterDate ? format(filterDate, "PPP") : <span>Filter by date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar mode="single" selected={filterDate} onSelect={setFilterDate} initialFocus />
            </PopoverContent>
          </Popover>
          <Select value={filterTest} onValueChange={setFilterTest}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Filter by test type" />
            </SelectTrigger>
            <SelectContent>
              {uniqueTests.map((test) => (
                <SelectItem key={test} value={test}>
                  {test}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {filteredRecords.length > 0 ? (
          filteredRecords.map((record, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">{record.test}</CardTitle>
                <div className="text-sm text-muted-foreground">
                  Date: {record.date} | Facility: {record.facility}
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-2 text-sm">
                  <span className="font-medium">Value:</span> {record.value} |{" "}
                  <span className="font-medium">Reference:</span> {record.reference} |{" "}
                  <span className="font-medium">Status:</span>{" "}
                  <Badge variant={record.status === "Normal" ? "success" : "secondary"}>{record.status}</Badge>
                </div>
                {record.note && <p className="mb-2 text-sm italic text-muted-foreground">Note: {record.note}</p>}
                {record.genomicRelevance && (
                  <p className="text-sm font-medium text-blue-600">Genomic Relevance: {record.genomicRelevance}</p>
                )}
              </CardContent>
            </Card>
          ))
        ) : (
          <p className="col-span-full text-center text-muted-foreground">No records found matching your filters.</p>
        )}
      </div>
    </div>
  )
}
