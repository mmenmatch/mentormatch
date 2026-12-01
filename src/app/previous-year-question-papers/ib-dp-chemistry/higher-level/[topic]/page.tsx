import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import NavBar from '@/app/components/NavBar/NavBar'
import { MMFooter } from '@/app/components/MMFooter/MMFooter'
import PhysicsTopicQuestionSection from '../../../../components/PhysicsTopicQuestionSection/PhysicsTopicQuestionSection'
import { CHEMISTRY_HL_PYQ } from '../../../../../data/ib-dp-chemistry'

type PageProps = {
  params: Promise<{ topic: string }>
}

const HL_TOPICS = CHEMISTRY_HL_PYQ?.['higher-level']?.topics ?? []

// Normalise any string into a URL-style slug: "Thermal Energy" -> "thermal-energy"
const normalise = (value?: string) =>
  decodeURIComponent(String(value ?? ''))
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')

const getTopic = (slug: string) => {
  const target = normalise(slug)
  return HL_TOPICS.find(
    (t: any) =>
      normalise(t.slug) === target ||
      normalise(t.id) === target ||
      normalise(t.name ?? t.title) === target,
  )
}

// Keep true so slugs not pre-rendered at build still render on demand
export const dynamicParams = true

export function generateStaticParams() {
  return HL_TOPICS.filter((t: any) => t.slug).map((t: any) => ({
    topic: normalise(t.slug),
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { topic } = await params
  const current = getTopic(topic)
  if (!current) return {}

  return {
    title: current.metaTitle,
    description: current.metaDescription,
    openGraph: {
      title: current.metaTitle,
      description: current.metaDescription,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: current.metaTitle,
      description: current.metaDescription,
    },
  }
}

export default async function Page({ params }: PageProps) {
  const { topic } = await params
  const current = getTopic(topic)

  if (!current) {
    console.error('[HL topic 404]', {
      requested: topic,
      available: HL_TOPICS.map((t: any) => t.slug),
    })
    notFound()
  }

  return (
    <div>
      <NavBar whatsapp />
      <div className="w-full min-h-screen flex flex-col overflow-x-hidden">
        <main className="w-full flex flex-col flex-1 overflow-x-clip">
          <PhysicsTopicQuestionSection data={CHEMISTRY_HL_PYQ} subject="ib-dp-chemistry" />
        </main>
      </div>
      <MMFooter />
    </div>
  )
}
