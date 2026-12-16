import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import NavBar from '@/app/components/NavBar/NavBar'
import { MMFooter } from '@/app/components/MMFooter/MMFooter'
import CommonPypComponent from '../../../../../components/CommonPypComponent/CommonPypComponent'
import { CAIE_PHYSICS_PYQ } from '../../../../../../data/as-level/caie-physics'
import { EDEXCEL_PHYSICS_PYQ } from '../../../../../../data/as-level/edexcel-physics'
import { CAIE_BIOLOGY_PYQ } from '../../../../../../data/as-level/caie-biology'
import { EDEXCEL_BIOLOGY_PYQ } from '../../../../../../data/as-level/edexcel-biology'
import { CAIE_CHEMISTRY_PYQ } from '../../../../../../data/as-level/caie-chemistry'
import { EDEXCEL_CHEMISTRY_PYQ } from '../../../../../../data/as-level/edexcel-chemistry'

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

// curriculum -> subject -> question bank (AS & A Level)
const BANKS: Record<string, Record<string, SubjectBank>> = {
  caie: {
    physics: CAIE_PHYSICS_PYQ,
    biology: CAIE_BIOLOGY_PYQ,
    chemistry: CAIE_CHEMISTRY_PYQ,
  },
  edexcel: {
    physics: EDEXCEL_PHYSICS_PYQ,
    biology: EDEXCEL_BIOLOGY_PYQ,
    chemistry: EDEXCEL_CHEMISTRY_PYQ,
  },
}

const getPage = (curriculum: string, subject: string, topic: string) => {
  const bank = BANKS[curriculum]?.[subject]
  const current = bank?.topics.find((t) => t.slug === topic)
  return bank && current ? { bank, current } : null
}

// Builds every /a-level/<curriculum>/<subject>/<topic> page at build time
export function generateStaticParams() {
  return Object.entries(BANKS).flatMap(([curriculum, subjects]) =>
    Object.entries(subjects).flatMap(([subject, bank]) =>
      bank.topics.map((t) => ({ curriculum, subject, topic: t.slug })),
    ),
  )
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { curriculum, subject, topic } = await params
  const page = getPage(curriculum, subject, topic)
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
  const page = getPage(curriculum, subject, topic)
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
