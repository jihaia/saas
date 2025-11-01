"use client"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertCircle, Info } from "lucide-react"

export default function ComponentsPage() {
  return (
    <div className="space-y-12 pb-12">
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-2">Component Showcase</h1>
        <p className="text-muted-foreground">
          Browse all UI components and their variants to customize the design aesthetic.
        </p>
      </div>

      {/* Buttons Section */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight mb-2">Buttons</h2>
          <p className="text-muted-foreground">Primary interaction element with multiple variants and sizes.</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Variants</CardTitle>
          </CardHeader>
          <CardContent className="space-y-8">
            {/* Default Variant */}
            <div className="space-y-4">
              <h3 className="font-semibold text-sm">Default</h3>
              <div className="flex gap-4 flex-wrap">
                <Button>Default</Button>
                <Button disabled>Disabled</Button>
              </div>
            </div>

            {/* Destructive Variant */}
            <div className="space-y-4">
              <h3 className="font-semibold text-sm">Destructive</h3>
              <div className="flex gap-4 flex-wrap">
                <Button variant="destructive">Destructive</Button>
                <Button variant="destructive" disabled>
                  Disabled
                </Button>
              </div>
            </div>

            {/* Outline Variant */}
            <div className="space-y-4">
              <h3 className="font-semibold text-sm">Outline</h3>
              <div className="flex gap-4 flex-wrap">
                <Button variant="outline">Outline</Button>
                <Button variant="outline" disabled>
                  Disabled
                </Button>
              </div>
            </div>

            {/* Secondary Variant */}
            <div className="space-y-4">
              <h3 className="font-semibold text-sm">Secondary</h3>
              <div className="flex gap-4 flex-wrap">
                <Button variant="secondary">Secondary</Button>
                <Button variant="secondary" disabled>
                  Disabled
                </Button>
              </div>
            </div>

            {/* Ghost Variant */}
            <div className="space-y-4">
              <h3 className="font-semibold text-sm">Ghost</h3>
              <div className="flex gap-4 flex-wrap">
                <Button variant="ghost">Ghost</Button>
                <Button variant="ghost" disabled>
                  Disabled
                </Button>
              </div>
            </div>

            {/* Link Variant */}
            <div className="space-y-4">
              <h3 className="font-semibold text-sm">Link</h3>
              <div className="flex gap-4 flex-wrap">
                <Button variant="link">Link</Button>
                <Button variant="link" disabled>
                  Disabled
                </Button>
              </div>
            </div>

            {/* Sizes */}
            <div className="space-y-4 border-t pt-4">
              <h3 className="font-semibold text-sm">Sizes</h3>
              <div className="flex gap-4 flex-wrap items-center">
                <Button size="sm">Small</Button>
                <Button size="default">Default</Button>
                <Button size="lg">Large</Button>
                <Button size="icon">🔍</Button>
                <Button size="icon-sm">🔍</Button>
                <Button size="icon-lg">🔍</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Badges Section */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight mb-2">Badges</h2>
          <p className="text-muted-foreground">Small labels for categorization and status indication.</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Variants</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-sm">Default</h3>
              <div className="flex gap-2 flex-wrap">
                <Badge>Default</Badge>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-sm">Secondary</h3>
              <div className="flex gap-2 flex-wrap">
                <Badge variant="secondary">Secondary</Badge>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-sm">Destructive</h3>
              <div className="flex gap-2 flex-wrap">
                <Badge variant="destructive">Destructive</Badge>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-sm">Outline</h3>
              <div className="flex gap-2 flex-wrap">
                <Badge variant="outline">Outline</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Alerts Section */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight mb-2">Alerts</h2>
          <p className="text-muted-foreground">Alert containers for important messages.</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Variants</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <h3 className="font-semibold text-sm">Default</h3>
              <Alert>
                <Info className="h-4 w-4" />
                <AlertTitle>Alert Title</AlertTitle>
                <AlertDescription>This is an informational alert with a title and description.</AlertDescription>
              </Alert>
            </div>

            <div className="space-y-2">
              <h3 className="font-semibold text-sm">Destructive</h3>
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error Alert</AlertTitle>
                <AlertDescription>This is a destructive alert indicating an error or warning.</AlertDescription>
              </Alert>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Form Elements Section */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight mb-2">Form Elements</h2>
          <p className="text-muted-foreground">Input fields and form controls.</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Inputs & Controls</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Input */}
            <div className="space-y-2">
              <Label htmlFor="input">Text Input</Label>
              <Input id="input" placeholder="Enter text..." />
            </div>

            {/* Textarea */}
            <div className="space-y-2">
              <Label htmlFor="textarea">Textarea</Label>
              <Textarea id="textarea" placeholder="Enter multiple lines..." />
            </div>

            {/* Checkbox */}
            <div className="flex items-center gap-2">
              <Checkbox id="checkbox" />
              <Label htmlFor="checkbox">Checkbox option</Label>
            </div>

            {/* Radio Group */}
            <div className="space-y-2">
              <Label>Radio Group</Label>
              <RadioGroup defaultValue="option1">
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="option1" id="radio1" />
                  <Label htmlFor="radio1">Option 1</Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="option2" id="radio2" />
                  <Label htmlFor="radio2">Option 2</Label>
                </div>
              </RadioGroup>
            </div>

            {/* Switch */}
            <div className="flex items-center justify-between">
              <Label htmlFor="switch">Toggle Switch</Label>
              <Switch id="switch" />
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Tabs Section */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight mb-2">Tabs</h2>
          <p className="text-muted-foreground">Tabbed content navigation.</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Tab Navigation</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="tab1">
              <TabsList>
                <TabsTrigger value="tab1">Tab 1</TabsTrigger>
                <TabsTrigger value="tab2">Tab 2</TabsTrigger>
                <TabsTrigger value="tab3">Tab 3</TabsTrigger>
              </TabsList>
              <TabsContent value="tab1" className="mt-4">
                <p className="text-muted-foreground">Content for tab 1</p>
              </TabsContent>
              <TabsContent value="tab2" className="mt-4">
                <p className="text-muted-foreground">Content for tab 2</p>
              </TabsContent>
              <TabsContent value="tab3" className="mt-4">
                <p className="text-muted-foreground">Content for tab 3</p>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </section>

      {/* Cards Section */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight mb-2">Cards</h2>
          <p className="text-muted-foreground">Container component for content grouping.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Card Title</CardTitle>
              <CardDescription>Card description goes here</CardDescription>
            </CardHeader>
            <CardContent>
              <p>This is the card content area.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Another Card</CardTitle>
              <CardDescription>With different content</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Multiple cards can be displayed together.</p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
