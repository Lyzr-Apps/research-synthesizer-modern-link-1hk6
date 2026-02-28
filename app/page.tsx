'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { callAIAgent } from '@/lib/aiAgent'
import { FiBookOpen, FiAlertCircle, FiRefreshCw, FiCheckCircle } from 'react-icons/fi'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import Sidebar from './sections/Sidebar'
import ResearchInput from './sections/ResearchInput'
import ReportDisplay from './sections/ReportDisplay'
import ReportHistory from './sections/ReportHistory'
import LoadingSkeleton from './sections/LoadingSkeleton'

const AGENT_ID = '69a269f1ad98307a3fb278c1'
const STORAGE_KEY = 'ai-research-pulse-reports'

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

const SAMPLE_REPORT: ResearchReport = {
  id: 'sample-001',
  topic: 'Latest AI agent frameworks and automation trends',
  report_title: 'The Rise of AI Agent Frameworks: A 2025 Landscape Analysis',
  executive_summary:
    'The AI agent ecosystem has undergone significant transformation in early 2025, with several key frameworks emerging as frontrunners in autonomous task execution. **LangGraph**, **CrewAI**, and **AutoGen** have established themselves as the leading open-source frameworks, each targeting different use cases. Enterprise adoption has accelerated, with 67% of Fortune 500 companies now running at least one AI agent in production. The shift from simple chatbots to multi-agent orchestration systems represents a fundamental change in how businesses approach AI integration.',
  key_findings: [
    'LangGraph has become the most popular framework for building stateful, multi-step AI agents, with over 45,000 GitHub stars and adoption by major enterprises including Stripe and Shopify.',
    'Multi-agent architectures where specialized agents collaborate on complex tasks have shown 3x improvement in accuracy compared to single-agent approaches across benchmark evaluations.',
    'The cost of running AI agents has decreased by 60% year-over-year due to optimized inference engines and smaller, more efficient models like Gemma 3 and Phi-4.',
    'Regulatory frameworks in the EU and US are beginning to address AI agent accountability, with new guidelines expected by Q3 2025.',
    'Tool-use capabilities have become standard across all major LLM providers, enabling agents to interact with APIs, databases, and external services natively.',
  ],
  actionable_insights: [
    'Organizations should evaluate LangGraph or CrewAI as their primary agent framework, depending on whether they need stateful workflow control (LangGraph) or role-based agent collaboration (CrewAI).',
    'Invest in agent observability and monitoring infrastructure early. Tools like LangSmith and Arize Phoenix provide critical visibility into agent decision-making processes.',
    'Start with single-agent implementations for well-defined tasks before scaling to multi-agent orchestration to manage complexity and cost effectively.',
    'Establish internal AI agent governance policies now to prepare for upcoming regulatory requirements in the US and EU markets.',
  ],
  citations: [
    { title: 'LangGraph Documentation - Multi-Agent Systems', url: 'https://langchain-ai.github.io/langgraph/', date: '2025-02-15' },
    { title: 'State of AI Agents Report 2025 - Sequoia Capital', url: 'https://www.sequoiacap.com/ai-agents-2025', date: '2025-01-28' },
    { title: 'Enterprise AI Agent Adoption Survey - McKinsey', url: 'https://www.mckinsey.com/ai-agent-survey', date: '2025-02-01' },
    { title: 'CrewAI: Production Multi-Agent Framework', url: 'https://www.crewai.com/blog/production-agents', date: '2025-02-10' },
    { title: 'AI Agent Cost Analysis - a16z', url: 'https://a16z.com/ai-agent-economics', date: '2025-01-20' },
  ],
  generated_at: new Date().toISOString(),
}

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false, error: '' }
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error: error.message }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
          <div className="text-center p-8 max-w-md">
            <h2 className="text-xl font-semibold mb-2">Something went wrong</h2>
            <p className="text-muted-foreground mb-4 text-sm">{this.state.error}</p>
            <button
              onClick={() => this.setState({ hasError: false, error: '' })}
              className="px-4 py-2 bg-primary text-primary-foreground text-sm"
            >
              Try again
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

export default function Page() {
  const [currentView, setCurrentView] = useState<'home' | 'history'>('home')
  const [reports, setReports] = useState<ResearchReport[]>([])
  const [currentReport, setCurrentReport] = useState<ResearchReport | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [topic, setTopic] = useState('')
  const [showSample, setShowSample] = useState(false)
  const [activeAgentId, setActiveAgentId] = useState<string | null>(null)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed)) {
          setReports(parsed)
        }
      }
    } catch {
      // ignore
    }
  }, [])

  const saveReports = useCallback((updated: ResearchReport[]) => {
    setReports(updated)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    } catch {
      // ignore
    }
  }, [])

  const handleGenerate = useCallback(async () => {
    if (topic.trim().length < 5) return
    setIsLoading(true)
    setError(null)
    setCurrentReport(null)
    setCurrentView('home')
    setActiveAgentId(AGENT_ID)

    try {
      const result = await callAIAgent(topic.trim(), AGENT_ID)
      setActiveAgentId(null)

      if (!result?.success) {
        setError(result?.error ?? 'Research could not be completed. Please try again.')
        setIsLoading(false)
        return
      }

      let parsed = result?.response?.result
      if (typeof parsed === 'string') {
        try {
          parsed = JSON.parse(parsed)
        } catch {
          setError('Failed to parse the research report. Please try again.')
          setIsLoading(false)
          return
        }
      }

      if (!parsed || typeof parsed !== 'object') {
        setError('Received an invalid response format. Please try again.')
        setIsLoading(false)
        return
      }

      const reportId = Date.now().toString(36) + Math.random().toString(36).substr(2)
      const newReport: ResearchReport = {
        id: reportId,
        topic: topic.trim(),
        report_title: parsed?.report_title ?? 'Untitled Report',
        executive_summary: parsed?.executive_summary ?? '',
        key_findings: Array.isArray(parsed?.key_findings) ? parsed.key_findings : [],
        actionable_insights: Array.isArray(parsed?.actionable_insights) ? parsed.actionable_insights : [],
        citations: Array.isArray(parsed?.citations) ? parsed.citations : [],
        generated_at: new Date().toISOString(),
      }

      setCurrentReport(newReport)
      const updated = [newReport, ...reports]
      saveReports(updated)
      setTopic('')
    } catch {
      setError('An unexpected error occurred. Please try again.')
    }

    setIsLoading(false)
    setActiveAgentId(null)
  }, [topic, reports, saveReports])

  const handleSelectReport = useCallback(
    (id: string) => {
      const found = reports.find((r) => r.id === id)
      if (found) {
        setCurrentReport(found)
        setCurrentView('home')
        setError(null)
      }
    },
    [reports]
  )

  const handleDeleteReport = useCallback(
    (id: string) => {
      const updated = reports.filter((r) => r.id !== id)
      saveReports(updated)
      if (currentReport?.id === id) {
        setCurrentReport(null)
      }
    },
    [reports, currentReport, saveReports]
  )

  const handleNewResearch = useCallback(() => {
    setCurrentReport(null)
    setError(null)
    setCurrentView('home')
  }, [])

  const handleNavigate = useCallback((view: 'home' | 'history') => {
    setCurrentView(view)
    setError(null)
  }, [])

  const displayReport = showSample && !currentReport ? SAMPLE_REPORT : currentReport

  return (
    <ErrorBoundary>
      <div className="min-h-screen h-screen flex bg-background text-foreground">
        <Sidebar
          currentView={currentView}
          onNavigate={handleNavigate}
          recentReports={reports.slice(0, 5).map((r) => ({
            id: r.id,
            topic: r.topic,
            report_title: r.report_title,
            generated_at: r.generated_at,
          }))}
          onSelectReport={handleSelectReport}
          activeReportId={displayReport?.id ?? null}
        />

        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between px-8 py-4 border-b border-border bg-card">
            <span className="font-serif text-sm font-medium text-foreground">
              {currentView === 'home' ? 'Research Dashboard' : 'Report History'}
            </span>
            <label className="flex items-center gap-2 cursor-pointer">
              <span className="text-xs font-sans text-muted-foreground">Sample Data</span>
              <Switch checked={showSample} onCheckedChange={setShowSample} />
            </label>
          </div>

          {currentView === 'history' ? (
            <ReportHistory
              reports={reports}
              onSelectReport={handleSelectReport}
              onDeleteReport={handleDeleteReport}
            />
          ) : (
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="p-8 pb-0">
                <ResearchInput
                  topic={topic}
                  onTopicChange={setTopic}
                  onGenerate={handleGenerate}
                  isLoading={isLoading}
                />
              </div>

              {error && (
                <div className="px-8 pt-6">
                  <Card className="border border-destructive shadow-none rounded-none">
                    <CardContent className="p-4 flex items-start gap-3">
                      <FiAlertCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="font-sans text-sm text-foreground font-medium">
                          Research could not be completed
                        </p>
                        <p className="font-sans text-xs text-muted-foreground mt-1">{error}</p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleGenerate}
                        disabled={topic.trim().length < 5}
                        className="rounded-none shadow-none shrink-0"
                      >
                        <FiRefreshCw className="w-3.5 h-3.5 mr-1.5" />
                        Retry
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              )}

              {isLoading && <LoadingSkeleton />}

              {!isLoading && displayReport && (
                <ReportDisplay report={displayReport} onNewResearch={handleNewResearch} />
              )}

              {!isLoading && !displayReport && !error && (
                <div className="flex-1 flex items-center justify-center p-8">
                  <div className="text-center max-w-sm">
                    <FiBookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-serif text-lg font-bold tracking-tight text-foreground mb-2">
                      Start Your Research
                    </h3>
                    <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                      Enter a topic above to generate a comprehensive AI-powered research report
                      with key findings, actionable insights, and citations.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="px-8 py-3 border-t border-border bg-card">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 ${activeAgentId ? 'bg-[hsl(0,80%,45%)] animate-pulse' : 'bg-green-500'}`} />
                  <span className="text-xs font-sans text-muted-foreground">
                    Research Coordinator
                  </span>
                  {activeAgentId && (
                    <Badge variant="secondary" className="rounded-none text-[10px] px-1.5 py-0 h-4 font-sans">
                      Processing
                    </Badge>
                  )}
                </div>
                <Separator orientation="vertical" className="h-4" />
                <span className="text-[10px] font-sans text-muted-foreground">
                  Powered by Web Research Agent + Report Synthesis Agent
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <FiCheckCircle className="w-3 h-3 text-muted-foreground" />
                <span className="text-[10px] font-sans text-muted-foreground">
                  {reports.length} report{reports.length !== 1 ? 's' : ''} saved
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ErrorBoundary>
  )
}
