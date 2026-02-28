'use client'

import React, { useState } from 'react'
import { FiCopy, FiCheckCircle, FiExternalLink, FiPlus } from 'react-icons/fi'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { copyToClipboard } from '@/lib/clipboard'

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

interface ReportDisplayProps {
  report: ResearchReport
  onNewResearch: () => void
}

function renderMarkdown(text: string) {
  if (!text) return null
  return (
    <div className="space-y-2">
      {text.split('\n').map((line, i) => {
        if (line.startsWith('### '))
          return (
            <h4 key={i} className="font-serif font-semibold text-sm mt-3 mb-1 tracking-tight">
              {line.slice(4)}
            </h4>
          )
        if (line.startsWith('## '))
          return (
            <h3 key={i} className="font-serif font-semibold text-base mt-3 mb-1 tracking-tight">
              {line.slice(3)}
            </h3>
          )
        if (line.startsWith('# '))
          return (
            <h2 key={i} className="font-serif font-bold text-lg mt-4 mb-2 tracking-tight">
              {line.slice(2)}
            </h2>
          )
        if (line.startsWith('- ') || line.startsWith('* '))
          return (
            <li key={i} className="ml-4 list-disc text-sm font-sans leading-relaxed">
              {formatInline(line.slice(2))}
            </li>
          )
        if (/^\d+\.\s/.test(line))
          return (
            <li key={i} className="ml-4 list-decimal text-sm font-sans leading-relaxed">
              {formatInline(line.replace(/^\d+\.\s/, ''))}
            </li>
          )
        if (!line.trim()) return <div key={i} className="h-1" />
        return (
          <p key={i} className="text-sm font-sans leading-relaxed">
            {formatInline(line)}
          </p>
        )
      })}
    </div>
  )
}

function formatInline(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g)
  if (parts.length === 1) return text
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold">
        {part}
      </strong>
    ) : (
      part
    )
  )
}

export default function ReportDisplay({ report, onNewResearch }: ReportDisplayProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    const findings = Array.isArray(report?.key_findings)
      ? report.key_findings.map((f) => `- ${f}`).join('\n')
      : ''
    const insights = Array.isArray(report?.actionable_insights)
      ? report.actionable_insights.map((i) => `- ${i}`).join('\n')
      : ''
    const citations = Array.isArray(report?.citations)
      ? report.citations.map((c) => `- ${c?.title ?? 'Untitled'} (${c?.url ?? ''}) - ${c?.date ?? ''}`).join('\n')
      : ''

    const text = `${report?.report_title ?? 'Untitled Report'}\n\nExecutive Summary:\n${report?.executive_summary ?? ''}\n\nKey Findings:\n${findings}\n\nActionable Insights:\n${insights}\n\nCitations:\n${citations}`

    const success = await copyToClipboard(text)
    if (success) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const keyFindings = Array.isArray(report?.key_findings) ? report.key_findings : []
  const actionableInsights = Array.isArray(report?.actionable_insights) ? report.actionable_insights : []
  const citations = Array.isArray(report?.citations) ? report.citations : []

  return (
    <ScrollArea className="flex-1">
      <div className="p-8 max-w-4xl mx-auto">
        <div className="flex items-start justify-between gap-4 mb-8">
          <div className="flex-1">
            <Badge variant="secondary" className="rounded-none mb-3 font-sans text-xs">
              Research Report
            </Badge>
            <h1 className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-foreground leading-tight">
              {report?.report_title ?? 'Untitled Report'}
            </h1>
            <p className="text-xs text-muted-foreground font-sans mt-2">
              Generated on{' '}
              {report?.generated_at
                ? new Date(report.generated_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })
                : 'Unknown date'}
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopy}
              className="rounded-none shadow-none font-sans text-xs"
            >
              {copied ? (
                <>
                  <FiCheckCircle className="w-3.5 h-3.5 mr-1.5" />
                  Copied
                </>
              ) : (
                <>
                  <FiCopy className="w-3.5 h-3.5 mr-1.5" />
                  Copy Report
                </>
              )}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onNewResearch}
              className="rounded-none shadow-none font-sans text-xs"
            >
              <FiPlus className="w-3.5 h-3.5 mr-1.5" />
              New Research
            </Button>
          </div>
        </div>

        <Separator className="mb-8" />

        {/* Executive Summary */}
        <section className="mb-8">
          <h2 className="font-serif text-lg font-bold tracking-tight text-foreground mb-4">
            Executive Summary
          </h2>
          <Card className="border border-border shadow-none rounded-none">
            <CardContent className="p-6">
              <div className="font-sans text-sm leading-[1.7] text-foreground/90">
                {renderMarkdown(report?.executive_summary ?? '')}
              </div>
            </CardContent>
          </Card>
        </section>

        <Separator className="mb-8" />

        {/* Key Findings */}
        {keyFindings.length > 0 && (
          <section className="mb-8">
            <h2 className="font-serif text-lg font-bold tracking-tight text-foreground mb-4">
              Key Findings
            </h2>
            <div className="space-y-3">
              {keyFindings.map((finding, index) => (
                <div key={index} className="flex items-start gap-3 p-4 border border-border bg-card">
                  <span className="inline-flex items-center justify-center w-6 h-6 bg-[hsl(0,80%,45%)] text-white text-xs font-sans font-bold shrink-0 mt-0.5">
                    {index + 1}
                  </span>
                  <p className="font-sans text-sm leading-[1.7] text-foreground/90">
                    {typeof finding === 'string' ? formatInline(finding) : String(finding ?? '')}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        <Separator className="mb-8" />

        {/* Actionable Insights */}
        {actionableInsights.length > 0 && (
          <section className="mb-8">
            <h2 className="font-serif text-lg font-bold tracking-tight text-foreground mb-4">
              Actionable Insights
            </h2>
            <div className="space-y-3">
              {actionableInsights.map((insight, index) => (
                <div key={index} className="flex items-start gap-3 p-4 border border-border bg-card">
                  <span className="text-[hsl(0,80%,45%)] font-serif font-bold text-lg leading-none mt-0.5 shrink-0">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <p className="font-sans text-sm leading-[1.7] text-foreground/90">
                    {typeof insight === 'string' ? formatInline(insight) : String(insight ?? '')}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        <Separator className="mb-8" />

        {/* Citations */}
        {citations.length > 0 && (
          <section className="mb-8">
            <h2 className="font-serif text-lg font-bold tracking-tight text-foreground mb-4">
              Citations & Sources
            </h2>
            <div className="space-y-2">
              {citations.map((citation, index) => (
                <div key={index} className="flex items-start justify-between gap-4 p-4 border border-border bg-card">
                  <div className="min-w-0 flex-1">
                    <p className="font-sans text-sm font-medium text-foreground truncate">
                      {citation?.title ?? 'Untitled Source'}
                    </p>
                    {citation?.url && (
                      <a
                        href={citation.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-[hsl(0,80%,45%)] hover:underline font-sans inline-flex items-center gap-1 mt-1"
                      >
                        <FiExternalLink className="w-3 h-3" />
                        {citation.url.length > 60
                          ? citation.url.substring(0, 60) + '...'
                          : citation.url}
                      </a>
                    )}
                  </div>
                  {citation?.date && (
                    <span className="text-xs text-muted-foreground font-sans shrink-0">
                      {citation.date}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </ScrollArea>
  )
}
