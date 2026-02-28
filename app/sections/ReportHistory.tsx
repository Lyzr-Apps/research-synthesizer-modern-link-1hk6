'use client'

import React, { useState, useMemo } from 'react'
import { FiSearch, FiTrash2, FiChevronRight, FiClock, FiBookOpen } from 'react-icons/fi'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'

interface Citation {
  title: string
  url: string
  date: string
}

interface ResearchReport {
  id: string
  topic: string
  report_title: string
  executive_summary: string
  key_findings: string[]
  actionable_insights: string[]
  citations: Citation[]
  generated_at: string
}

interface ReportHistoryProps {
  reports: ResearchReport[]
  onSelectReport: (id: string) => void
  onDeleteReport: (id: string) => void
}

export default function ReportHistory({
  reports,
  onSelectReport,
  onDeleteReport,
}: ReportHistoryProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredReports = useMemo(() => {
    if (!searchQuery.trim()) return reports
    const query = searchQuery.toLowerCase()
    return reports.filter(
      (r) =>
        (r?.topic ?? '').toLowerCase().includes(query) ||
        (r?.report_title ?? '').toLowerCase().includes(query)
    )
  }, [reports, searchQuery])

  if (reports.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center max-w-sm">
          <FiBookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-serif text-lg font-bold tracking-tight text-foreground mb-2">
            No reports yet
          </h3>
          <p className="text-sm text-muted-foreground font-sans leading-relaxed">
            Generate your first research report to see it here. Your reports are saved locally for future reference.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="p-8 pb-4">
        <h2 className="font-serif text-xl font-bold tracking-tight text-foreground mb-1">
          Report History
        </h2>
        <p className="text-sm text-muted-foreground font-sans mb-4">
          {reports.length} report{reports.length !== 1 ? 's' : ''} saved locally
        </p>

        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search reports by topic or title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-10 rounded-none border-border font-sans text-sm shadow-none focus-visible:ring-1 focus-visible:ring-foreground"
          />
        </div>
      </div>

      <Separator />

      <ScrollArea className="flex-1 px-8 py-4">
        {filteredReports.length === 0 ? (
          <p className="text-sm text-muted-foreground font-sans py-8 text-center">
            No reports matching &ldquo;{searchQuery}&rdquo;
          </p>
        ) : (
          <div className="space-y-3">
            {filteredReports.map((report) => (
              <Card
                key={report.id}
                className="border border-border shadow-none rounded-none hover:bg-muted/50 transition-colors cursor-pointer"
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <button
                      onClick={() => onSelectReport(report.id)}
                      className="flex-1 text-left min-w-0"
                    >
                      <h3 className="font-serif text-base font-bold tracking-tight text-foreground mb-1 truncate">
                        {report?.report_title || report?.topic || 'Untitled Report'}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground font-sans mb-2">
                        <FiClock className="w-3 h-3" />
                        {report?.generated_at
                          ? new Date(report.generated_at).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                            })
                          : 'Unknown date'}
                      </div>
                      <p className="text-sm text-muted-foreground font-sans leading-relaxed line-clamp-2">
                        {(report?.executive_summary ?? '').substring(0, 150)}
                        {(report?.executive_summary ?? '').length > 150 ? '...' : ''}
                      </p>
                    </button>

                    <div className="flex items-center gap-2 shrink-0">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          onDeleteReport(report.id)
                        }}
                        className="rounded-none shadow-none text-muted-foreground hover:text-destructive h-8 w-8 p-0"
                      >
                        <FiTrash2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onSelectReport(report.id)}
                        className="rounded-none shadow-none text-muted-foreground h-8 w-8 p-0"
                      >
                        <FiChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  )
}
