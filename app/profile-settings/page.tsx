"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Separator } from "@/components/ui/separator"
import { Copy } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function ProfileSettingsPage() {
  const { toast } = useToast()
  const [twoFactorEnabled, setTwoFactorEnabled] = React.useState(false)

  const handleCopyApiKey = () => {
    navigator.clipboard.writeText("sk-curagenie-xxxxxxxxxxxxxxxxxxxx")
    toast({
      title: "API Key Copied!",
      description: "Your API key has been copied to the clipboard.",
    })
  }

  return (
    <div className="flex-1 p-4 md:p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Profile & Settings</h1>
        <p className="text-muted-foreground">Manage your account details and security settings.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>User Information</CardTitle>
            <CardDescription>Update your personal details.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" defaultValue="John Doe" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="john.doe@example.com" disabled />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" defaultValue="+1 (555) 123-4567" />
            </div>
            <Button>Save Changes</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Security</CardTitle>
            <CardDescription>Manage your account security settings.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <Label htmlFor="two-factor">Two-Factor Authentication (2FA)</Label>
              <Switch
                id="two-factor"
                checked={twoFactorEnabled}
                onCheckedChange={setTwoFactorEnabled}
                aria-label="Toggle Two-Factor Authentication"
              />
            </div>
            <Separator />
            <div>
              <h3 className="mb-2 text-md font-semibold">Linked EHRs</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>MyHealth Portal (Connected)</li>
                <li>Epic MyChart (Connected)</li>
                <li>Cerner Patient Portal (Pending)</li>
              </ul>
              <Button variant="outline" size="sm" className="mt-4 bg-transparent">
                Manage EHR Connections
              </Button>
            </div>
            <Separator />
            <div>
              <h3 className="mb-2 text-md font-semibold">API Keys</h3>
              <p className="text-sm text-muted-foreground mb-2">
                Generate and manage API keys for programmatic access.
              </p>
              <div className="flex items-center gap-2">
                <Input value="sk-curagenie-xxxxxxxxxxxxxxxxxxxx" readOnly />
                <Button variant="outline" size="icon" onClick={handleCopyApiKey} aria-label="Copy API Key">
                  <Copy className="size-4" />
                </Button>
              </div>
              <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                Generate New Key
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-red-500">Delete Account</CardTitle>
            <CardDescription>Permanently delete your CuraGenie account and all associated data.</CardDescription>
          </CardHeader>
          <CardContent>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive">Delete Account</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete your account and remove your data from
                    our servers.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction className="bg-red-500 hover:bg-red-600">Yes, delete my account</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
