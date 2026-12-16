import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import NavBar from '@/app/components/NavBar/NavBar'
import { MMFooter } from '@/app/components/MMFooter/MMFooter'
import CommonPypComponent from '../../../../../components/CommonPypComponent/CommonPypComponent'
import { loadData } from '@/lib/load-data'

// Every page is prebuilt; unknown URLs return 404 and are never server-rendered
export const dynamicParams = false
export const dynamic = 'force-static'

type PageProps = {
  params: Promise<{ curriculum: string; subject: string; topic: string }>
}

type Topic = {
  name: string
  slug: string
  count: number
  metaTitle: string
  metaDescription: string
}
type SubjectBank = { total: number; topics: Topic[]; questions: Record<string, unknown[]> }

// curriculum -> subject -> [JSON file in content/data, export name inside it]
const BANK_FILES: Record<string, Record<string, [string, string]>> = {
  caie: {
    physics: ['as-level/caie-physics', 'CAIE_PHYSICS_PYQ'],
    biology: ['as-level/caie-biology', 'CAIE_BIOLOGY_PYQ'],
    chemistry: ['as-level/caie-chemistry', 'CAIE_CHEMISTRY_PYQ'],
  },
  edexcel: {
    physics: ['as-level/edexcel-physics', 'EDEXCEL_PHYSICS_PYQ'],
    biology: ['as-level/edexcel-biology', 'EDEXCEL_BIOLOGY_PYQ'],
    chemistry: ['as-level/edexcel-chemistry', 'EDEXCEL_CHEMISTRY_PYQ'],
  },
}

// Reads one subject's question bank from JSON (at build time only)
async function getBank(curriculum: string, subject: string): Promise<SubjectBank | null> {
  const entry = BANK_FILES[curriculum]?.[subject]
  if (!entry) return null
  const [file, exportName] = entry
  const data = await loadData<Record<string, SubjectBank>>(file)
  return data[exportName] ?? null
}

async function getPage(curriculum: string, subject: string, topic: string) {
  const bank = await getBank(curriculum, subject)
  const current = bank?.topics.find((t) => t.slug === topic)
  return bank && current ? { bank, current } : null
}

// Builds every /a-level/<curriculum>/<subject>/<topic> page at build time
export async function generateStaticParams() {
  const params: { curriculum: string; subject: string; topic: string }[] = []
  for (const [curriculum, subjects] of Object.entries(BANK_FILES)) {
    for (const subject of Object.keys(subjects)) {
      const bank = await getBank(curriculum, subject)
      bank?.topics.forEach((t) => params.push({ curriculum, subject, topic: t.slug }))
    }
  }
  return params
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { curriculum, subject, topic } = await params
  const page = await getPage(curriculum, subject, topic)
  if (!page) return {}
  const { metaTitle: title, metaDescription: description } = page.current
  return {
    title,
    description,
    openGraph: { title, description, type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export default async function Page({ params }: PageProps) {
  const { curriculum, subject, topic } = await params
  const page = await getPage(curriculum, subject, topic)
  if (!page) notFound()

  return (
    <div>
      <NavBar whatsapp />
      <div className="w-full min-h-screen flex flex-col overflow-x-hidden">
        <main className="w-full flex flex-col flex-1 overflow-x-clip">
          <CommonPypComponent
            topics={page.bank.topics}
            topic={topic}
            questions={page.bank.questions[topic] ?? []}
            basePath={`/previous-year-question-papers/a-level/${curriculum}/${subject}`}
          />
        </main>
      </div>
      <MMFooter />
    </div>
  )
}
