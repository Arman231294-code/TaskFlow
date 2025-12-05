"use client"

import { useState } from "react"
import Navbar from "@/components/dashboard/navbar"
import TaskDashboard from "@/components/dashboard/task-dashboard"
import ProfilePage from "@/components/dashboard/profile-page"

export default function Dashboard({ user, setUser }: { user: any; setUser: (user: any) => void }) {
  const [currentPage, setCurrentPage] = useState("dashboard")

  const handleLogout = () => {
    localStorage.removeItem("currentUser")
    setUser(null)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={user} currentPage={currentPage} setCurrentPage={setCurrentPage} onLogout={handleLogout} />
      <main className="pt-16 md:pt-20">
        {currentPage === "dashboard" && <TaskDashboard user={user} />}
        {currentPage === "profile" && <ProfilePage user={user} setUser={setUser} />}
      </main>
    </div>
  )
}
