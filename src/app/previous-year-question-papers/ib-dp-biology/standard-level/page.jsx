import React from 'react'
import NavBar from '@/app/components/NavBar/NavBar'
import { MMFooter } from '@/app/components/MMFooter/MMFooter'
import TopicsHero from '../../../components/TopicsHero/TopicsHero'
import TopicsCardSection from '../../../components/TopicsCardSection/TopicsCardSection'

const page = () => {
  const biologySlHeader = {
    chip: 'STANDARD LEVEL',
    header: 'IB DP Biology SL past paper questions by topic',
    subheader: 'Choose a topic, then practise Paper 1 or Paper 2 questions with full mark schemes.',
    questionCount: '1597',
    topic: '4',
    paper: '2',
    heroImage: 'https://dev.mentormatch.com/biology-hero-immune-scan.webp',
  }

  const biologySlTopics = [
    {
      id: 'A',
      title: 'Unity and diversity',
      slug: 'unity-and-diversity',
      total: 357,
      papers: [
        { id: 1, title: 'paper-1', papercount: 176 },
        { id: 2, title: 'paper-2', papercount: 181 },
      ],
    },
    {
      id: 'B',
      title: 'Form and function',
      slug: 'form-and-function',
      total: 414,
      papers: [
        { id: 1, title: 'paper-1', papercount: 177 },
        { id: 2, title: 'paper-2', papercount: 237 },
      ],
    },
    {
      id: 'C',
      title: 'Interaction and interdependence',
      slug: 'interaction-and-interdependence',
      total: 540,
      papers: [
        { id: 1, title: 'paper-1', papercount: 165 },
        { id: 2, title: 'paper-2', papercount: 375 },
      ],
    },
    {
      id: 'D',
      title: 'Continuity and change',
      slug: 'continuity-and-change',
      total: 286,
      papers: [
        { id: 1, title: 'paper-1', papercount: 117 },
        { id: 2, title: 'paper-2', papercount: 169 },
      ],
    },
  ]

  return (
    <div className="w-full min-h-screen flex flex-col overflow-x-hidden">
      <NavBar whatsapp />
      <main className="w-full flex flex-col flex-1 overflow-x-clip">
        <TopicsHero data={biologySlHeader} />
        <TopicsCardSection data={biologySlTopics} type={'standard-level'} />
      </main>
      <MMFooter />
    </div>
  )
}

export default page
