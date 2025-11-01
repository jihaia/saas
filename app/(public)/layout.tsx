import type React from "react"

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div>
      {/* Public layout - no sidebar, for SSO/login pages */}
      {children}
    </div>
  )
}
