import React from 'react'
import NavBar from '../components/NavBar/NavBar'
import { MMFooter } from '../components/MMFooter/MMFooter'
import IbStaticHeroBanner from '../components/IbStaticHeroBanner/IbStaticHeroBanner'
import StudentsGrowthCard from '../components/StudentsGrowthCard/StudentsGrowthCard'
import { SudentsWin } from '../components/StudentsWin/SudentsWin'
import DemoClass from '../components/DemoClass/DemoClass'
import AfterDemo from '../components/AfterDemo/AfterDemo'
import IbFooterCard from '../components/IbFooterCard/IbFooterCard'
import FloatingCTA from '../components/FloatingCTA/FloatingCTA'
export default function page() {
  return (
    <div className="w-full min-h-screen flex flex-col overflow-x-hidden">
      <NavBar />
      <main className="w-full flex flex-col flex-1 overflow-x-clip">
        <IbStaticHeroBanner />
        <SudentsWin />
        <DemoClass />
        <AfterDemo />
        <IbFooterCard />
      </main>
      <MMFooter />
      <FloatingCTA />
    </div>
  )
}
