import React from 'react'
import NavBar from '@/app/components/NavBar/NavBar'
import { MMFooter } from '@/app/components/MMFooter/MMFooter'
import TopicsHero from '../../../components/TopicsHero/TopicsHero'
import TopicsCardSection from '../../../components/TopicsCardSection/TopicsCardSection'
const page = () => {
  const physicsSlHeader = {
    chip: 'STANDARD LEVEL',
    header: 'IB DP Physics SL past paper questions by topic',
    subheader: 'Choose a topic, then practise Paper 1 or Paper 2 questions with full mark schemes.',
    questionCount: '1,624',
    topic: '5',
    paper: '2',
    heroImage: 'https://dev.mentormatch.com/mentormatch-physics-hero-transparent.webp',
  }

  const physicsSlTopics = [
    {
      id: 'A',
      title: 'Space, time and motion',
      slug: 'space-time-and-motion',
      total: 488,
      papers: [
        { id: 1, title: 'paper-1', papercount: 177 },
        { id: 2, title: 'paper-2', papercount: 311 },
      ],
    },
    {
      id: 'B',
      title: 'The particulate nature of matter',
      slug: 'the-particulate-nature-of-matter',
      total: 405,
      papers: [
        { id: 1, title: 'paper-1', papercount: 153 },
        { id: 2, title: 'paper-2', papercount: 252 },
      ],
    },
    {
      id: 'C',
      title: 'Wave behaviour',
      slug: 'wave-behaviour',
      total: 319,
      papers: [
        { id: 1, title: 'paper-1', papercount: 111 },
        { id: 2, title: 'paper-2', papercount: 208 },
      ],
    },
    {
      id: 'D',
      title: 'Fields',
      slug: 'fields',
      total: 140,
      papers: [
        { id: 1, title: 'paper-1', papercount: 50 },
        { id: 2, title: 'paper-2', papercount: 90 },
      ],
    },
    {
      id: 'E',
      title: 'Nuclear and quantum physics',
      slug: 'nuclear-and-quantum-physics',
      total: 272,
      papers: [
        { id: 1, title: 'paper-1', papercount: 68 },
        { id: 2, title: 'paper-2', papercount: 204 },
      ],
    },
  ]
  return (
    <div className="w-full min-h-screen flex flex-col overflow-x-hidden">
      <NavBar whatsapp />
      <main className="w-full flex flex-col flex-1 overflow-x-clip">
        <TopicsHero data={physicsSlHeader} />
        <TopicsCardSection data={physicsSlTopics} type={'standard-level'} />
      </main>
      <MMFooter />
    </div>
  )
}

export default page
