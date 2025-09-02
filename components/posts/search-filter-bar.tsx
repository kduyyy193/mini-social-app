"use client"

import type React from "react"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Search, X } from "lucide-react"

export type SortOption = "newest" | "oldest" | "most-comments" | "least-comments" | "user-id"

interface SearchFilterBarProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  sortBy: SortOption
  onSortChange: (sort: SortOption) => void
  selectedUserId: number | null
  onUserIdChange: (userId: number | null) => void
  userOptions: Array<{ id: number; name: string }>
}

export const SearchFilterBar = ({
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  selectedUserId,
  onUserIdChange,
  userOptions,
}: SearchFilterBarProps) => {
  const [localSearch, setLocalSearch] = useState(searchQuery)

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearchChange(localSearch)
  }

  const handleClearFilters = () => {
    setLocalSearch("")
    onSearchChange("")
    onSortChange("newest")
    onUserIdChange(null)
  }

  const hasActiveFilters = searchQuery || sortBy !== "newest" || selectedUserId !== null

  return (
    <div className="space-y-4 p-4 bg-muted/50 rounded-lg">
      <div className="flex flex-col sm:flex-row gap-4">
        <form onSubmit={handleSearchSubmit} className="flex-1">
          <div className="space-y-2">
          <Label htmlFor="search-input" className="text-sm mb-2">
            Search posts by title or content...
          </Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search posts by title or content..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          </div>
        </form>

        <div className="flex flex-col sm:flex-row gap-4 sm:items-end">
          <div className="space-y-2">
            <Label htmlFor="sort-select" className="text-sm">
              Sort by
            </Label>
            <Select value={sortBy} onValueChange={onSortChange}>
              <SelectTrigger id="sort-select" className="w-full sm:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="oldest">Oldest First</SelectItem>
                <SelectItem value="most-comments">Most Comments</SelectItem>
                <SelectItem value="least-comments">Least Comments</SelectItem>
                <SelectItem value="user-id">By User ID</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="user-select" className="text-sm">
              Filter by User
            </Label>
            <Select
              value={selectedUserId?.toString() || "all"}
              onValueChange={(value) => onUserIdChange(value === "all" ? null : Number.parseInt(value))}
            >
              <SelectTrigger id="user-select" className="w-full sm:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Users</SelectItem>
                {userOptions.map((user) => (
                  <SelectItem key={user.id} value={user.id.toString()}>
                    {user.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="flex justify-end">
          <Button variant="outline" size="sm" onClick={handleClearFilters}>
            <X className="h-4 w-4 mr-2" />
            Clear Filters
          </Button>
        </div>
      )}

      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
          <span>Active filters:</span>
          {searchQuery && <span className="bg-primary/10 px-2 py-1 rounded">Search: "{searchQuery}"</span>}
          {sortBy !== "newest" && (
            <span className="bg-primary/10 px-2 py-1 rounded">
              Sort: {sortBy.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
            </span>
          )}
          {selectedUserId && (
            <span className="bg-primary/10 px-2 py-1 rounded">
              User: {userOptions.find((u) => u.id === selectedUserId)?.name}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
