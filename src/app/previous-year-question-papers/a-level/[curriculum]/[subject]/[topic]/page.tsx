import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import NavBar from '@/app/components/NavBar/NavBar'
import { MMFooter } from '@/app/components/MMFooter/MMFooter'
import CommonPypComponent from '../../../../../components/CommonPypComponent/CommonPypComponent'
import { readPublicJson } from '@/lib/pyq-store'

export const dynamicParams = false
export const dynamic = 'force-static'

type PageProps = {
  params: Promise<{ curriculum: string; subject: string; topic: string }>
}
type Topic = { name: string; slug: string; count: number; metaTitle: string; metaDescription: string }
type SubjectIndex = { total: number; topics: Topic[] }

const SUBJECTS: Record<string, string[]> = {
  caie: ['physics', 'biology', 'chemistry'],
  edexcel: ['physics', 'biology', 'chemistry'],
}
const dir = (c: string, s: string) => `pyq-data/a-level/${c}/${s}`

async function getIndex(curriculum: string, subject: string): Promise<SubjectIndex | null> {
  if (!SUBJECTS[curriculum]?.includes(subject)) return null
  try { return await readPublicJson<SubjectIndex>(`${dir(curriculum, subject)}/index.json`) }
  catch { return null }
}

async function getPage(curriculum: string, subject: string, topic: string) {
  const index = await getIndex(curriculum, subject)
  const current = index?.topics.find((t) => t.slug === topic)
  return index && current ? { index, current } : null
}

export async function generateStaticParams() {
  const params: { curriculum: string; subject: string; topic: string }[] = []
  for (const [curriculum, subjects] of Object.entries(SUBJECTS)) {
    for (const subject of subjects) {
      const index = await getIndex(curriculum, subject)
      index?.topics.forEach((t) => params.push({ curriculum, subject, topic: t.slug }))
    }
  }
  if (params.length === 0)
    throw new Error('A-level topics: 0 static params, index.json not readable')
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

  const questions = await readPublicJson<unknown[]>(`${dir(curriculum, subject)}/${topic}.json`).catch(() => [])

  return (
    <div>
      <NavBar whatsapp />
      <div className="w-full min-h-screen flex flex-col overflow-x-hidden">
        <main className="w-full flex flex-col flex-1 overflow-x-clip">
          <CommonPypComponent
            topics={page.index.topics}
            topic={topic}
            questions={questions}
            basePath={`/previous-year-question-papers/a-level/${curriculum}/${subject}`}
          />
        </main>
      </div>
      <MMFooter />
    </div>
  )
}
