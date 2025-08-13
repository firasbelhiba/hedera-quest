'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { QuestFilter, QuestCategory } from '@/types'
import { Search, Filter, X } from 'lucide-react'

interface QuestFilterProps {
  filter: QuestFilter
  onFilterChange: (filter: QuestFilter) => void
}

const categories = [
  { value: 'REGISTRATION', label: '🧢 Registration' },
  { value: 'CERTIFICATION', label: '📜 Certification' },
  { value: 'IDENTITY_VERIFICATION', label: '🛡 Identity Verification' },
  { value: 'BUILDER', label: '🛠 Builder' },
  { value: 'SOCIAL_MEDIA', label: '🎤 Social Media' },
  { value: 'EVENT_PARTICIPATION', label: '🎫 Event Participation' },
  { value: 'COMMUNITY', label: '🌟 Community' },
]

const statusOptions = [
  { value: 'available', label: 'Available' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
  { value: 'locked', label: 'Locked' },
]

export function QuestFilter({ filter, onFilterChange }: QuestFilterProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const handleSearchChange = (search: string) => {
    onFilterChange({ ...filter, search })
  }

  const handleCategoryChange = (category: string) => {
    onFilterChange({ 
      ...filter, 
      category: category === 'all' ? undefined : category as QuestCategory 
    })
  }

  const handleStatusChange = (status: string) => {
    onFilterChange({ 
      ...filter, 
      status: status === 'all' ? undefined : status as any 
    })
  }

  const handleDifficultyChange = (difficulty: string) => {
    onFilterChange({ 
      ...filter, 
      difficulty: difficulty === 'all' ? undefined : parseInt(difficulty) 
    })
  }

  const handlePointRangeChange = (field: 'min' | 'max', value: string) => {
    const numValue = value === '' ? undefined : parseInt(value)
    onFilterChange({
      ...filter,
      pointRange: {
        min: field === 'min' ? numValue : filter.pointRange?.min,
        max: field === 'max' ? numValue : filter.pointRange?.max,
      }
    })
  }

  const clearFilters = () => {
    onFilterChange({})
  }

  const hasActiveFilters = filter.category || filter.status || filter.difficulty || filter.pointRange?.min || filter.pointRange?.max

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center">
            <Filter className="mr-2 h-5 w-5" />
            Filter Quests
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? 'Collapse' : 'Expand'}
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Search */}
          <div>
            <Label htmlFor="search">Search</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="search"
                placeholder="Search quests..."
                value={filter.search || ''}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {isExpanded && (
            <>
              {/* Category */}
              <div>
                <Label>Category</Label>
                <Select 
                  value={filter.category || 'all'} 
                  onValueChange={handleCategoryChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Status */}
              <div>
                <Label>Status</Label>
                <Select 
                  value={filter.status || 'all'} 
                  onValueChange={handleStatusChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All statuses" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    {statusOptions.map((status) => (
                      <SelectItem key={status.value} value={status.value}>
                        {status.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Difficulty */}
              <div>
                <Label>Difficulty</Label>
                <Select 
                  value={filter.difficulty?.toString() || 'all'} 
                  onValueChange={handleDifficultyChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All difficulties" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Difficulties</SelectItem>
                    <SelectItem value="1">⭐ Easy</SelectItem>
                    <SelectItem value="2">⭐⭐ Medium</SelectItem>
                    <SelectItem value="3">⭐⭐⭐ Hard</SelectItem>
                    <SelectItem value="4">⭐⭐⭐⭐ Expert</SelectItem>
                    <SelectItem value="5">⭐⭐⭐⭐⭐ Master</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Point Range */}
              <div>
                <Label>Point Range</Label>
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    type="number"
                    placeholder="Min points"
                    value={filter.pointRange?.min || ''}
                    onChange={(e) => handlePointRangeChange('min', e.target.value)}
                  />
                  <Input
                    type="number"
                    placeholder="Max points"
                    value={filter.pointRange?.max || ''}
                    onChange={(e) => handlePointRangeChange('max', e.target.value)}
                  />
                </div>
              </div>
            </>
          )}

          {/* Active Filters & Clear */}
          {hasActiveFilters && (
            <div className="flex items-center justify-between pt-4 border-t">
              <div className="flex flex-wrap gap-2">
                {filter.category && (
                  <Badge variant="secondary">
                    {categories.find(c => c.value === filter.category)?.label}
                  </Badge>
                )}
                {filter.status && (
                  <Badge variant="secondary">
                    {statusOptions.find(s => s.value === filter.status)?.label}
                  </Badge>
                )}
                {filter.difficulty && (
                  <Badge variant="secondary">
                    Difficulty: {filter.difficulty}⭐
                  </Badge>
                )}
                {filter.pointRange && (
                  <Badge variant="secondary">
                    Points: {filter.pointRange.min || 0}-{filter.pointRange.max || '∞'}
                  </Badge>
                )}
              </div>
              <Button variant="outline" size="sm" onClick={clearFilters}>
                <X className="mr-1 h-3 w-3" />
                Clear
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}