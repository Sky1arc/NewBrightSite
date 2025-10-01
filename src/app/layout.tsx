// src/app/layout.tsx
import "../styles/globals.css"
import { ReactNode } from "react"
import Navbar from "@/components/Navbar"

export const metadata = {
  title: "ELMS Minigames",
  description: "Occupational Therapy Web Games",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <Navbar />
        <main className="container mx-auto p-4">{children}</main>
      </body>
    </html>
  )
}
