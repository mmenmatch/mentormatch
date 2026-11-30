import NavBar from '@/app/components/NavBar/NavBar'
import { MMFooter } from '@/app/components/MMFooter/MMFooter'
import PhysicsTopicQuestionSection from '../../../../components/PhysicsTopicQuestionSection/PhysicsTopicQuestionSection'
import { PHYSICS_HL_PYQ } from '../../../../../data/ib-dp-physics'
export default async function Page({ params }: any) {
  const { topic } = await params

  return (
    <div className="">
      <NavBar />
      <div className="w-full min-h-screen flex flex-col overflow-x-hidden">
        <main className="w-full flex flex-col flex-1 overflow-x-clip">
          <PhysicsTopicQuestionSection data={PHYSICS_HL_PYQ} subject="ib-dp-physics" />
        </main>
      </div>
      <MMFooter />
    </div>
  )
}
