import React from 'react'
import NavBar from '@/app/components/NavBar/NavBar'
import { MMFooter } from '@/app/components/MMFooter/MMFooter'
import TopicsHero from '../../../components/TopicsHero/TopicsHero'
import TopicsCardSection from '../../../components/TopicsCardSection/TopicsCardSection'

const page = () => {
  const biologyHlHeader = {
    chip: 'HIGHER LEVEL',
    header: 'IB DP Biology HL past paper questions by topic',
    subheader: 'Choose a topic, then practise Paper 1 or Paper 2 questions with full mark schemes.',
    questionCount: '1516',
    topic: '4',
    paper: '2',
    heroImage: 'https://dev.mentormatch.com/biology-hero-immune-scan.webp',
  }

  const biologyHlTopics = [
    {
      id: 'A',
      title: 'Unity and diversity',
      slug: 'unity-and-diversity',
      total: 283,
      papers: [
        { id: 1, title: 'paper-1', papercount: 131 },
        { id: 2, title: 'paper-2', papercount: 152 },
      ],
    },
    {
      id: 'B',
      title: 'Form and function',
      slug: 'form-and-function',
      total: 386,
      papers: [
        { id: 1, title: 'paper-1', papercount: 144 },
        { id: 2, title: 'paper-2', papercount: 242 },
      ],
    },
    {
      id: 'C',
      title: 'Interaction and interdependence',
      slug: 'interaction-and-interdependence',
      total: 483,
      papers: [
        { id: 1, title: 'paper-1', papercount: 117 },
        { id: 2, title: 'paper-2', papercount: 366 },
      ],
    },
    {
      id: 'D',
      title: 'Continuity and change',
      slug: 'continuity-and-change',
      total: 364,
      papers: [
        { id: 1, title: 'paper-1', papercount: 113 },
        { id: 2, title: 'paper-2', papercount: 251 },
      ],
    },
  ]

  return (
    <div className="w-full min-h-screen flex flex-col overflow-x-hidden">
      <NavBar whatsapp />
      <main className="w-full flex flex-col flex-1 overflow-x-clip">
        <TopicsHero data={biologyHlHeader} />
        <TopicsCardSection data={biologyHlTopics} type={'higher-level'} />
      </main>
      <MMFooter />
    </div>
  )
}

export default page
