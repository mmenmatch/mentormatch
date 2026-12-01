import React from 'react'
import NavBar from '@/app/components/NavBar/NavBar'
import { MMFooter } from '@/app/components/MMFooter/MMFooter'
import TopicsHero from '../../../components/TopicsHero/TopicsHero'
import TopicsCardSection from '../../../components/TopicsCardSection/TopicsCardSection'

const page = () => {
  const chemistryHlHeader = {
    chip: 'HIGHER LEVEL',
    header: 'IB DP Chemistry HL past paper questions by topic',
    subheader: 'Choose a topic, then practise Paper 1 or Paper 2 questions with full mark schemes.',
    questionCount: '1290',
    topic: '6',
    paper: '2',
    heroImage: 'https://dev.mentormatch.com/chemistry-hero-lab.webp',
  }

  const chemistryHlTopics = [
    {
      id: 'S1',
      title: 'Models of the particulate nature of matter',
      slug: 'models-of-the-particulate-nature-of-matter',
      total: 91,
      papers: [
        { id: 1, title: 'paper-1', papercount: 20 },
        { id: 2, title: 'paper-2', papercount: 71 },
      ],
    },
    {
      id: 'S2',
      title: 'Models of bonding and structure',
      slug: 'models-of-bonding-and-structure',
      total: 212,
      papers: [
        { id: 1, title: 'paper-1', papercount: 53 },
        { id: 2, title: 'paper-2', papercount: 159 },
      ],
    },
    {
      id: 'S3',
      title: 'Classification of matter',
      slug: 'classification-of-matter',
      total: 164,
      papers: [
        { id: 1, title: 'paper-1', papercount: 57 },
        { id: 2, title: 'paper-2', papercount: 107 },
      ],
    },
    {
      id: 'R1',
      title: 'What drives chemical reactions?',
      slug: 'what-drives-chemical-reactions',
      total: 243,
      papers: [
        { id: 1, title: 'paper-1', papercount: 112 },
        { id: 2, title: 'paper-2', papercount: 131 },
      ],
    },
    {
      id: 'R2',
      title: 'How much, how fast and how far?',
      slug: 'how-much-how-fast-and-how-far',
      total: 209,
      papers: [
        { id: 1, title: 'paper-1', papercount: 58 },
        { id: 2, title: 'paper-2', papercount: 151 },
      ],
    },
    {
      id: 'R3',
      title: 'What are the mechanisms of chemical change?',
      slug: 'what-are-the-mechanisms-of-chemical-change',
      total: 371,
      papers: [
        { id: 1, title: 'paper-1', papercount: 117 },
        { id: 2, title: 'paper-2', papercount: 254 },
      ],
    },
  ]

  return (
    <div className="w-full min-h-screen flex flex-col overflow-x-hidden">
      <NavBar whatsapp />
      <main className="w-full flex flex-col flex-1 overflow-x-clip">
        <TopicsHero data={chemistryHlHeader} />
        <TopicsCardSection data={chemistryHlTopics} type={'higher-level'} />
      </main>
      <MMFooter />
    </div>
  )
}

export default page
