"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

export default function PrivacyCenterPage() {
  const [consents, setConsents] = React.useState([
    {
      id: "research",
      name: "Research Sharing",
      enabled: true,
      description: "Allow your anonymized data to be used for scientific research.",
    },
    {
      id: "ehr",
      name: "EHR Integration",
      enabled: true,
      description: "Integrate your genomic data with your Electronic Health Records.",
    },
    {
      id: "third-party",
      name: "Third-Party App Access",
      enabled: false,
      description: "Allow approved third-party applications to access your data.",
    },
  ])

  const auditLog = [
    { timestamp: "2024-07-15 10:30 AM", event: "Dr. Smith accessed report", purpose: "Clinical Review" },
    { timestamp: "2024-07-14 03:15 PM", event: "Consent for Research Sharing changed", purpose: "User Action" },
    { timestamp: "2024-07-12 09:00 AM", event: "Data upload completed", purpose: "System Event" },
  ]

  const handleConsentToggle = (id: string, checked: boolean) => {
    setConsents((prev) => prev.map((consent) => (consent.id === id ? { ...consent, enabled: checked } : consent)))
  }

  return (
    <div className="flex-1 p-4 md:p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Privacy Center</h1>
        <p className="text-muted-foreground">Manage your data consent and sharing preferences.</p>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Active Consents</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Consent Type</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {consents.map((consent) => (
                <TableRow key={consent.id}>
                  <TableCell className="font-medium">{consent.name}</TableCell>
                  <TableCell className="text-muted-foreground">{consent.description}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <Switch
                        id={`consent-${consent.id}`}
                        checked={consent.enabled}
                        onCheckedChange={(checked) => handleConsentToggle(consent.id, checked)}
                        aria-label={`Toggle ${consent.name}`}
                      />
                      <Label htmlFor={`consent-${consent.id}`} className="sr-only">
                        {consent.enabled ? "Enabled" : "Disabled"}
                      </Label>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle>Audit Log</CardTitle>
          <Button variant="outline" size="sm">
            <Download className="mr-2 size-4" /> Download Log
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>Event</TableHead>
                <TableHead>Purpose</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {auditLog.map((log, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{log.timestamp}</TableCell>
                  <TableCell>{log.event}</TableCell>
                  <TableCell>{log.purpose}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
