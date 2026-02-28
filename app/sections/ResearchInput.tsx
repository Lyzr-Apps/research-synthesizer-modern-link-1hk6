'use client'

import React from 'react'
import { FiSearch, FiRefreshCw } from 'react-icons/fi'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface ResearchInputProps {
  topic: string
  onTopicChange: (value: string) => void
  onGenerate: () => void
  isLoading: boolean
}

export default function ResearchInput({
  topic,
  onTopicChange,
  onGenerate,
  isLoading,
}: ResearchInputProps) {
  const isValid = topic.trim().length >= 5

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && isValid && !isLoading) {
      onGenerate()
    }
  }

  return (
    <Card className="border border-border shadow-none rounded-none">
      <CardContent className="p-6">
        <div className="flex flex-col gap-4">
          <div>
            <h2 className="font-serif text-lg font-bold tracking-tight text-foreground">
              Research Topic
            </h2>
            <p className="text-sm text-muted-foreground font-sans mt-1 leading-relaxed">
              Enter a topic and our AI agents will research it across the web and synthesize a comprehensive report.
            </p>
          </div>

          <div className="flex gap-3">
            <div className="relative flex-1">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="e.g., Latest AI agent frameworks and automation trends..."
                value={topic}
                onChange={(e) => onTopicChange(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isLoading}
                className="pl-10 h-11 rounded-none border-border font-sans text-sm shadow-none focus-visible:ring-1 focus-visible:ring-foreground"
              />
            </div>
            <Button
              onClick={onGenerate}
              disabled={!isValid || isLoading}
              className="h-11 px-6 rounded-none shadow-none bg-foreground text-background font-sans font-medium hover:bg-foreground/90 disabled:opacity-40"
            >
              {isLoading ? (
                <>
                  <FiRefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                'Generate Report'
              )}
            </Button>
          </div>

          {topic.length > 0 && topic.trim().length < 5 && (
            <p className="text-xs text-destructive font-sans">
              Please enter at least 5 characters for a meaningful research topic.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
