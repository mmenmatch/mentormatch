import React from 'react'
import NavBar from '@/app/components/NavBar/NavBar'
import { MMFooter } from '@/app/components/MMFooter/MMFooter'
import TopicsHero from '../../../components/TopicsHero/TopicsHero'
import TopicsCardSection from '../../../components/TopicsCardSection/TopicsCardSection'
const page = () => {
  const physicsHlHeader = {
    chip: 'HIGHER LEVEL',
    header: 'IB DP Physics HL past paper questions by topic',
    subheader: 'Choose a topic, then practise Paper 1 or Paper 2 questions with full mark schemes.',
    questionCount: '727',
    topic: '5',
    paper: '2',
    heroImage: 'https://dev.mentormatch.com/mentormatch-physics-hero-transparent.webp',
  }

  const physicsHlTopics = [
    {
      id: 'A',
      title: 'Space, time and motion',
      slug: 'space-time-and-motion',
      total: 133,
      papers: [
        { id: 1, title: 'paper-1', papercount: 60 },
        { id: 2, title: 'paper-2', papercount: 73 },
      ],
    },
    {
      id: 'B',
      title: 'The particulate nature of matter',
      slug: 'the-particulate-nature-of-matter',
      total: 126,
      papers: [
        { id: 1, title: 'paper-1', papercount: 69 },
        { id: 2, title: 'paper-2', papercount: 57 },
      ],
    },
    {
      id: 'C',
      title: 'Wave behaviour',
      slug: 'wave-behaviour',
      total: 172,
      papers: [
        { id: 1, title: 'paper-1', papercount: 90 },
        { id: 2, title: 'paper-2', papercount: 82 },
      ],
    },
    {
      id: 'D',
      title: 'Fields',
      slug: 'fields',
      total: 148,
      papers: [
        { id: 1, title: 'paper-1', papercount: 95 },
        { id: 2, title: 'paper-2', papercount: 53 },
      ],
    },
    {
      id: 'E',
      title: 'Nuclear and quantum physics',
      slug: 'nuclear-and-quantum-physics',
      total: 148,
      papers: [
        { id: 1, title: 'paper-1', papercount: 75 },
        { id: 2, title: 'paper-2', papercount: 73 },
      ],
    },
  ]
  return (
    <div className="w-full min-h-screen flex flex-col overflow-x-hidden">
      <NavBar whatsapp />
      <main className="w-full flex flex-col flex-1 overflow-x-clip">
        <TopicsHero data={physicsHlHeader} />
        <TopicsCardSection data={physicsHlTopics} type={'higher-level'} />
      </main>
      <MMFooter />
    </div>
  )
}

export default page
