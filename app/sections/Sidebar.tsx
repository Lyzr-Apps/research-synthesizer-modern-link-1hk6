'use client'

import React from 'react'
import { FiHome, FiClock, FiFileText } from 'react-icons/fi'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'

interface ReportSummary {
  id: string
  topic: string
  report_title: string
  generated_at: string
}

interface SidebarProps {
  currentView: 'home' | 'history'
  onNavigate: (view: 'home' | 'history') => void
  recentReports: ReportSummary[]
  onSelectReport: (id: string) => void
  activeReportId: string | null
}

export default function Sidebar({
  currentView,
  onNavigate,
  recentReports,
  onSelectReport,
  activeReportId,
}: SidebarProps) {
  return (
    <div className="w-64 h-screen flex flex-col border-r border-border bg-[hsl(0,0%,96%)] shrink-0">
      <div className="px-6 pt-8 pb-6">
        <h1 className="font-serif text-xl font-bold tracking-tight text-foreground">
          AI Research Pulse
        </h1>
        <p className="text-xs text-muted-foreground mt-1 font-sans">
          Intelligent research assistant
        </p>
      </div>

      <Separator />

      <nav className="px-3 py-4 space-y-1">
        <button
          onClick={() => onNavigate('home')}
          className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-sans font-medium transition-colors ${currentView === 'home' ? 'bg-[hsl(0,0%,92%)] text-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-[hsl(0,0%,94%)]'}`}
        >
          <FiHome className="w-4 h-4" />
          Home
        </button>
        <button
          onClick={() => onNavigate('history')}
          className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-sans font-medium transition-colors ${currentView === 'history' ? 'bg-[hsl(0,0%,92%)] text-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-[hsl(0,0%,94%)]'}`}
        >
          <FiClock className="w-4 h-4" />
          Report History
        </button>
      </nav>

      <Separator />

      <div className="px-4 pt-4 pb-2">
        <p className="text-xs font-sans font-medium text-muted-foreground uppercase tracking-wider">
          Recent Reports
        </p>
      </div>

      <ScrollArea className="flex-1 px-3 pb-4">
        {recentReports.length === 0 ? (
          <p className="px-3 py-4 text-xs text-muted-foreground font-sans">
            No reports yet
          </p>
        ) : (
          <div className="space-y-1">
            {recentReports.slice(0, 5).map((report) => (
              <button
                key={report.id}
                onClick={() => onSelectReport(report.id)}
                className={`w-full text-left px-3 py-2.5 text-xs font-sans transition-colors ${activeReportId === report.id ? 'bg-[hsl(0,0%,92%)] text-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-[hsl(0,0%,94%)]'}`}
              >
                <div className="flex items-start gap-2">
                  <FiFileText className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="truncate font-medium">
                      {report.report_title || report.topic}
                    </p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">
                      {report.generated_at
                        ? new Date(report.generated_at).toLocaleDateString()
                        : ''}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  )
}
