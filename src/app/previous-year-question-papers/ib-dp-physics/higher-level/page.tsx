import React from 'react'
import NavBar from '@/app/components/NavBar/NavBar'
import { MMFooter } from '@/app/components/MMFooter/MMFooter'
const page = () => {
  const physicsSlTopics = [
    {
      id: 'A',
      title: 'Space, time and motion',
      slug: 'space-time-and-motion',
      total: 488,
      papers: { 'paper-1': 177, 'paper-2': 311 },
    },
    {
      id: 'B',
      title: 'The particulate nature of matter',
      slug: 'the-particulate-nature-of-matter',
      total: 405,
      papers: { 'paper-1': 153, 'paper-2': 252 },
    },
    {
      id: 'C',
      title: 'Wave behaviour',
      slug: 'wave-behaviour',
      total: 319,
      papers: { 'paper-1': 111, 'paper-2': 208 },
    },
    {
      id: 'D',
      title: 'Fields',
      slug: 'fields',
      total: 140,
      papers: { 'paper-1': 50, 'paper-2': 90 },
    },
    {
      id: 'E',
      title: 'Nuclear and quantum physics',
      slug: 'nuclear-and-quantum-physics',
      total: 272,
      papers: { 'paper-1': 68, 'paper-2': 204 },
    },
  ]
  return (
    <div className="w-full min-h-screen flex flex-col overflow-x-hidden">
      <NavBar />
      <main className="w-full flex flex-col flex-1 overflow-x-clip"></main>
      <MMFooter />
    </div>
  )
}

export default page
