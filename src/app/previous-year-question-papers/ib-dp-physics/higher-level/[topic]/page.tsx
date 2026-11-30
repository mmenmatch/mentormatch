// import NavBar from '@/app/components/NavBar/NavBar'
// import { MMFooter } from '@/app/components/MMFooter/MMFooter'
// import PhysicsTopicQuestionSection from '../../../../components/PhysicsTopicQuestionSection/PhysicsTopicQuestionSection'
// import { PHYSICS_HL_PYQ } from '../../../../../data/ib-dp-physics'
// export default async function Page({ params }: any) {
//   const { topic } = await params

//   return (
//     <div className="">
//       <NavBar />
//       <div className="w-full min-h-screen flex flex-col overflow-x-hidden">
//         <main className="w-full flex flex-col flex-1 overflow-x-clip">
//           <PhysicsTopicQuestionSection data={PHYSICS_HL_PYQ} subject="ib-dp-physics" />
//         </main>
//       </div>
//       <MMFooter />
//     </div>
//   )
// }
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import NavBar from '@/app/components/NavBar/NavBar'
import { MMFooter } from '@/app/components/MMFooter/MMFooter'
import PhysicsTopicQuestionSection from '../../../../components/PhysicsTopicQuestionSection/PhysicsTopicQuestionSection'
import { PHYSICS_HL_PYQ } from '../../../../../data/ib-dp-physics'

type PageProps = {
  params: Promise<{ topic: string }>
}

const HL_TOPICS = PHYSICS_HL_PYQ['higher-level'].topics

const getTopic = (slug: string) => HL_TOPICS.find((t) => t.slug === slug)

// Pre-render one page per topic; any other slug returns 404
// export const dynamicParams = false

export function generateStaticParams() {
  return HL_TOPICS.map((t) => ({ topic: t.slug }))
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

  if (!current) notFound()

  return (
    <div className="">
      <NavBar whatsapp />
      <div className="w-full min-h-screen flex flex-col overflow-x-hidden">
        <main className="w-full flex flex-col flex-1 overflow-x-clip">
          <PhysicsTopicQuestionSection data={PHYSICS_HL_PYQ} subject="ib-dp-physics" />
        </main>
      </div>
      <MMFooter />
    </div>
  )
}
