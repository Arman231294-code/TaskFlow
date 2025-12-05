"use client"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function TaskFilters({
  filter,
  setFilter,
  sortBy,
  setSortBy,
}: {
  filter: "all" | "completed" | "pending"
  setFilter: (filter: "all" | "completed" | "pending") => void
  sortBy: "deadline" | "priority"
  setSortBy: (sort: "deadline" | "priority") => void
}) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
      <Select value={filter} onValueChange={(value: any) => setFilter(value)}>
        <SelectTrigger className="w-full sm:w-40">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Tasks</SelectItem>
          <SelectItem value="pending">Pending</SelectItem>
          <SelectItem value="completed">Completed</SelectItem>
        </SelectContent>
      </Select>
      <Select value={sortBy} onValueChange={(value: any) => setSortBy(value)}>
        <SelectTrigger className="w-full sm:w-40">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="deadline">Sort by Deadline</SelectItem>
          <SelectItem value="priority">Sort by Priority</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
