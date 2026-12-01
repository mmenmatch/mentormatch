import React from 'react'
import NavBar from '@/app/components/NavBar/NavBar'
import { MMFooter } from '@/app/components/MMFooter/MMFooter'
import TopicsHero from '../../../components/TopicsHero/TopicsHero'
import TopicsCardSection from '../../../components/TopicsCardSection/TopicsCardSection'

const page = () => {
  const chemistrySlHeader = {
    chip: 'STANDARD LEVEL',
    header: 'IB DP Chemistry SL past paper questions by topic',
    subheader: 'Choose a topic, then practise Paper 1 or Paper 2 questions with full mark schemes.',
    questionCount: '231',
    topic: '6',
    paper: '2',
    heroImage: 'https://dev.mentormatch.com/chemistry-hero-lab.webp',
  }

  const chemistrySlTopics = [
    {
      id: 'S1',
      title: 'Models of the particulate nature of matter',
      slug: 'models-of-the-particulate-nature-of-matter',
      total: 36,
      papers: [
        { id: 1, title: 'paper-1', papercount: 1 },
        { id: 2, title: 'paper-2', papercount: 35 },
      ],
    },
    {
      id: 'S2',
      title: 'Models of bonding and structure',
      slug: 'models-of-bonding-and-structure',
      total: 36,
      papers: [
        { id: 1, title: 'paper-1', papercount: 1 },
        { id: 2, title: 'paper-2', papercount: 35 },
      ],
    },
    {
      id: 'S3',
      title: 'Classification of matter',
      slug: 'classification-of-matter',
      total: 25,
      papers: [
        { id: 1, title: 'paper-1', papercount: 0 },
        { id: 2, title: 'paper-2', papercount: 25 },
      ],
    },
    {
      id: 'R1',
      title: 'What drives chemical reactions?',
      slug: 'what-drives-chemical-reactions',
      total: 24,
      papers: [
        { id: 1, title: 'paper-1', papercount: 0 },
        { id: 2, title: 'paper-2', papercount: 24 },
      ],
    },
    {
      id: 'R2',
      title: 'How much, how fast and how far?',
      slug: 'how-much-how-fast-and-how-far',
      total: 58,
      papers: [
        { id: 1, title: 'paper-1', papercount: 1 },
        { id: 2, title: 'paper-2', papercount: 57 },
      ],
    },
    {
      id: 'R3',
      title: 'What are the mechanisms of chemical change?',
      slug: 'what-are-the-mechanisms-of-chemical-change',
      total: 52,
      papers: [
        { id: 1, title: 'paper-1', papercount: 2 },
        { id: 2, title: 'paper-2', papercount: 50 },
      ],
    },
  ]

  return (
    <div className="w-full min-h-screen flex flex-col overflow-x-hidden">
      <NavBar whatsapp />
      <main className="w-full flex flex-col flex-1 overflow-x-clip">
        <TopicsHero data={chemistrySlHeader} />
        <TopicsCardSection data={chemistrySlTopics} type={'standard-level'} />
      </main>
      <MMFooter />
    </div>
  )
}

export default page
