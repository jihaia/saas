import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center gap-8 p-4"
    >
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Welcome to Bedrok</h1>
        <p className="text-lg text-muted-foreground">Get started by navigating to the dashboard</p>
      </div>
      <Link href="/dashboard">
        <Button size="lg">Go to Dashboard</Button>
      </Link>
    </div>
  )
}
