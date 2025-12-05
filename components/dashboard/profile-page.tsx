"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"

export default function ProfilePage({
  user,
  setUser,
}: {
  user: any
  setUser: (user: any) => void
}) {
  const [editMode, setEditMode] = useState(false)
  const [name, setName] = useState(user.name)
  const [email, setEmail] = useState(user.email)

  const handleSave = () => {
    const users = JSON.parse(localStorage.getItem("users") || "[]")
    const updatedUsers = users.map((u: any) => (u.id === user.id ? { ...u, name, email } : u))
    localStorage.setItem("users", JSON.stringify(updatedUsers))
    localStorage.setItem("currentUser", JSON.stringify({ ...user, name, email }))
    setUser({ ...user, name, email })
    setEditMode(false)
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
      <Card>
        <CardHeader>
          <CardTitle>Profile Settings</CardTitle>
          <CardDescription>Manage your account information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Avatar Section */}
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <Avatar className="h-24 w-24">
              <AvatarImage src={user?.avatar || "/placeholder.svg"} />
              <AvatarFallback>{user?.name?.[0]}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold text-lg">{user?.name}</h3>
              <p className="text-sm text-muted-foreground">{user?.email}</p>
            </div>
          </div>

          {/* Profile Info Section */}
          <div className="space-y-4 border-t pt-6">
            {editMode ? (
              <>
                <div>
                  <label className="text-sm font-medium">Full Name</label>
                  <Input value={name} onChange={(e) => setName(e.target.value)} className="mt-2" />
                </div>
                <div>
                  <label className="text-sm font-medium">Email</label>
                  <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2" />
                </div>
                <div className="flex gap-2 pt-2">
                  <Button onClick={handleSave}>Save Changes</Button>
                  <Button variant="outline" onClick={() => setEditMode(false)}>
                    Cancel
                  </Button>
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                  <p className="mt-1">{name}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Email Address</label>
                  <p className="mt-1">{email}</p>
                </div>
                <Button onClick={() => setEditMode(true)} className="mt-4">
                  Edit Profile
                </Button>
              </>
            )}
          </div>

          {/* Account Stats */}
          <div className="border-t pt-6">
            <h4 className="font-semibold mb-4">Account Statistics</h4>
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-4">
                <p className="text-sm text-muted-foreground">Member Since</p>
                <p className="text-lg font-semibold mt-1">2024</p>
              </Card>
              <Card className="p-4">
                <p className="text-sm text-muted-foreground">Account ID</p>
                <p className="text-sm font-semibold mt-1 truncate">{user?.id}</p>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
