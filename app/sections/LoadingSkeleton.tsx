'use client'

import React from 'react'
import { Skeleton } from '@/components/ui/skeleton'
import { Separator } from '@/components/ui/separator'

export default function LoadingSkeleton() {
  return (
    <div className="flex-1 p-8 max-w-4xl mx-auto w-full">
      {/* Badge */}
      <Skeleton className="h-5 w-28 rounded-none mb-3" />

      {/* Title */}
      <Skeleton className="h-8 w-3/4 rounded-none mb-2" />
      <Skeleton className="h-3 w-48 rounded-none mb-8" />

      <Separator className="mb-8" />

      {/* Executive Summary */}
      <Skeleton className="h-6 w-48 rounded-none mb-4" />
      <div className="border border-border p-6 mb-8 space-y-3">
        <Skeleton className="h-4 w-full rounded-none" />
        <Skeleton className="h-4 w-full rounded-none" />
        <Skeleton className="h-4 w-5/6 rounded-none" />
        <Skeleton className="h-4 w-4/5 rounded-none" />
        <Skeleton className="h-4 w-3/4 rounded-none" />
      </div>

      <Separator className="mb-8" />

      {/* Key Findings */}
      <Skeleton className="h-6 w-36 rounded-none mb-4" />
      <div className="space-y-3 mb-8">
        {[1, 2, 3].map((n) => (
          <div key={n} className="flex items-start gap-3 p-4 border border-border">
            <Skeleton className="w-6 h-6 rounded-none shrink-0" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-full rounded-none" />
              <Skeleton className="h-4 w-3/4 rounded-none" />
            </div>
          </div>
        ))}
      </div>

      <Separator className="mb-8" />

      {/* Actionable Insights */}
      <Skeleton className="h-6 w-44 rounded-none mb-4" />
      <div className="space-y-3 mb-8">
        {[1, 2].map((n) => (
          <div key={n} className="flex items-start gap-3 p-4 border border-border">
            <Skeleton className="w-6 h-6 rounded-none shrink-0" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-full rounded-none" />
              <Skeleton className="h-4 w-2/3 rounded-none" />
            </div>
          </div>
        ))}
      </div>

      <Separator className="mb-8" />

      {/* Citations */}
      <Skeleton className="h-6 w-40 rounded-none mb-4" />
      <div className="space-y-2">
        {[1, 2, 3].map((n) => (
          <div key={n} className="flex items-start justify-between gap-4 p-4 border border-border">
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-3/4 rounded-none" />
              <Skeleton className="h-3 w-1/2 rounded-none" />
            </div>
            <Skeleton className="h-3 w-20 rounded-none" />
          </div>
        ))}
      </div>
    </div>
  )
}
