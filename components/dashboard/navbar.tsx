"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"

export default function Navbar({
  user,
  currentPage,
  setCurrentPage,
  onLogout,
}: {
  user: any
  currentPage: string
  setCurrentPage: (page: string) => void
  onLogout: () => void
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 bg-background border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex-shrink-0 font-bold text-xl md:text-2xl text-primary">TaskFlow</div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            <Button
              variant={currentPage === "dashboard" ? "default" : "ghost"}
              onClick={() => setCurrentPage("dashboard")}
            >
              Dashboard
            </Button>
            <Button variant={currentPage === "profile" ? "default" : "ghost"} onClick={() => setCurrentPage("profile")}>
              Profile
            </Button>
          </div>

          {/* Desktop Right Menu */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Avatar className="h-9 w-9">
                <AvatarImage src={user?.avatar || "/placeholder.svg"} />
                <AvatarFallback>{user?.name?.[0]}</AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium truncate">{user?.name}</span>
            </div>
            <Button variant="outline" size="sm" onClick={onLogout}>
              Logout
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-border">
            <Button
              variant={currentPage === "dashboard" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => {
                setCurrentPage("dashboard")
                setMobileMenuOpen(false)
              }}
            >
              Dashboard
            </Button>
            <Button
              variant={currentPage === "profile" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => {
                setCurrentPage("profile")
                setMobileMenuOpen(false)
              }}
            >
              Profile
            </Button>
            <div className="pt-2 space-y-2 border-t border-border">
              <div className="flex items-center gap-2 px-2 py-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user?.avatar || "/placeholder.svg"} />
                  <AvatarFallback>{user?.name?.[0]}</AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium">{user?.name}</span>
              </div>
              <Button variant="outline" className="w-full bg-transparent" onClick={onLogout}>
                Logout
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
