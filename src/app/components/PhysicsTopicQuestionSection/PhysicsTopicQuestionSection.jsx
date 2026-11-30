'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useMemo, useState } from 'react'
import { MathText } from '../MathText/MathText'

/**
 * Reusable past-paper question section.
 *
 * Props
 *  - data     The subject's generated PYQ object, e.g. PHYSICS_PYQ, CHEMISTRY_PYQ
 *  - subject  The URL segment for the subject, e.g. 'ib-dp-physics', 'ib-dp-chemistry'
 *
 * Expects URLs shaped like  .../<subject>/<level>/<topic>
 * where <level> is a key of data (e.g. 'standard-level', 'higher-level')
 * and <topic> is a topic slug inside that level.
 *
 * Paper filters (Paper 1 / 2 / 3 …) are built from the data automatically.
 */

// Diagram images (one or several)
const QuestionDiagrams = ({ images, onOpen }) => {
  if (!images?.length) return null
  return (
    <div
      className={`w-full grid gap-4 ${images.length > 1 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}
    >
      {images.map((src, i) => (
        <button
          key={src}
          type="button"
          onClick={() => onOpen(src)}
          className="w-full bg-white border-2 border-(--softblue) rounded-2xl p-3 flex justify-center items-center cursor-zoom-in"
        >
          <img
            src={src}
            alt={`Diagram ${i + 1}`}
            loading="lazy"
            className="max-h-[360px] w-auto max-w-full object-contain"
          />
        </button>
      ))}
    </div>
  )
}

// Text split into paragraphs ("\n\n"); lines inside a paragraph (MCQ options) stay tight
const Paragraphs = ({ text }) => {
  const paras = (text ?? '').split(/\n\s*\n/).filter((p) => p.trim())
  if (!paras.length) return null
  return (
    <div className="flex flex-col gap-4">
      {paras.map((p, i) => (
        <MathText key={i} text={p} compact />
      ))}
    </div>
  )
}

// One part of a question: "(a) text ........ [2]"
const PartRow = ({ part, onOpen }) => (
  <div className="w-full flex flex-col gap-4">
    <div className="w-full flex justify-between items-start gap-6">
      <div className="flex gap-2 items-start">
        {part.label && (
          <span className="shrink-0 text-[4vw] lg:text-[1rem] leading-[150%]">{part.label}</span>
        )}
        <Paragraphs text={part.text} />
      </div>
      {part.marks != null && (
        <span className="shrink-0 text-[4vw] lg:text-[1rem] leading-[150%] font-semibold">
          [{part.marks}]
        </span>
      )}
    </div>
    <QuestionDiagrams images={part.diagrams} onOpen={onOpen} />
  </div>
)

const TopicList = ({ topics, topic, sectionPath }) => (
  <>
    <p className="font-bold text-[1rem]">Topics</p>
    <div className="flex flex-col gap-6 mt-6">
      {topics.map((t) => (
        <Link
          key={t.slug}
          href={`${sectionPath}/${t.slug}`}
          scroll={false}
          className={`flex justify-between items-center gap-4 cursor-pointer rounded-xl px-3 py-2 -mx-3 ${
            topic === t.slug ? 'bg-blue-500 text-white' : ''
          }`}
        >
          <p className="text-[1rem]">{t.name}</p>
          <p className="text-[1rem] font-bold">{t.count}</p>
        </Link>
      ))}
    </div>
  </>
)

const PyqQuestionSection = ({ data, subject }) => {
  // Paper filter: 'all' | 'paper1' | 'paper2' | …
  const [selectedPaper, setSelectedPaper] = useState('all')
  // Difficulty filter: 'all' | 'Easy' | 'Medium' | 'Hard' …
  const [selectedDifficulty, setSelectedDifficulty] = useState('all')
  // Ids of the questions whose mark scheme is open
  const [openIds, setOpenIds] = useState([])
  // Diagram shown full-size (null = closed)
  const [zoomSrc, setZoomSrc] = useState(null)

  const pathname = usePathname()
  const router = useRouter()
  const segments = pathname?.split('/') ?? []
  const subjectIdx = segments.indexOf(subject)
  const level = segments[subjectIdx + 1] // e.g. 'standard-level'
  const topic = segments[subjectIdx + 2] // e.g. 'wave-behaviour'
  // URL up to and including the level, used to build topic links
  const sectionPath = segments.slice(0, subjectIdx + 2).join('/')

  const levelData = subjectIdx === -1 ? undefined : data?.[level]
  const topics = levelData?.topics ?? []
  const currentTopic = topics.find((t) => t.slug === topic)
  const questionSection = levelData?.questions?.[topic] ?? []

  // Paper pills built from the data, so Paper 3 etc. appear automatically
  const papers = useMemo(() => {
    const found = new Map()
    Object.values(levelData?.questions ?? {}).forEach((qs) =>
      qs.forEach(
        (q) => q.paper && !found.has(q.paper) && found.set(q.paper, q.paperLabel || q.paper),
      ),
    )
    const list = [...found].sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    return [{ label: 'All', value: 'all' }, ...list.map(([value, label]) => ({ label, value }))]
  }, [levelData])

  // Difficulty options built from the data, in Easy → Medium → Hard order
  const difficulties = useMemo(() => {
    const ORDER = ['Easy', 'Medium', 'Hard']
    const found = new Set()
    Object.values(levelData?.questions ?? {}).forEach((qs) =>
      qs.forEach((q) => q.difficulty && found.add(q.difficulty)),
    )
    const rank = (d) => (ORDER.includes(d) ? ORDER.indexOf(d) : ORDER.length)
    return ['all', ...[...found].sort((a, b) => rank(a) - rank(b) || a.localeCompare(b))]
  }, [levelData])

  const matchesPaper = (q, paper = selectedPaper) => paper === 'all' || q.paper === paper
  const matchesDifficulty = (q, difficulty = selectedDifficulty) =>
    difficulty === 'all' || q.difficulty === difficulty

  // Counts respect the other filter, so the numbers match what you'll see
  const paperCount = (value) =>
    questionSection.filter((q) => matchesPaper(q, value) && matchesDifficulty(q)).length
  const difficultyCount = (value) =>
    questionSection.filter((q) => matchesPaper(q) && matchesDifficulty(q, value)).length

  const filteredQuestions = questionSection.filter((q) => matchesPaper(q) && matchesDifficulty(q))

  const toggleAnswer = (id) => {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const handlePaper = (value) => {
    setSelectedPaper(value)
    setOpenIds([])
  }

  const handleDifficulty = (value) => {
    setSelectedDifficulty(value)
    setOpenIds([])
  }

  const difficultyLabel = (d) => (d === 'all' ? 'All difficulties' : d)

  return (
    <div className="w-full bg-white py-8 lg:py-16">
      <div className=" max-w-7xl mx-auto">
        <div className="w-full flex flex-col lg:flex-row justify-between items-baseline gap-0 lg:gap-8">
          {/* Desktop: topic list */}
          <div className="hidden w-full lg:block lg:w-[30%] border-2 border-[var(--softblue)] rounded-2xl p-8">
            <TopicList topics={topics} topic={topic} sectionPath={sectionPath} />
          </div>

          {/* Mobile: dropdowns */}
          <div className=" lg:hidden w-full flex flex-col gap-4 rounded-2xl p-4">
            <div className="flex flex-col gap-4">
              <label htmlFor="topic" className="text-[4vw]">
                Select topic
              </label>
              <select
                id="topic"
                value={topic}
                onChange={(e) => router.push(`${sectionPath}/${e.target.value}`, { scroll: false })}
                className="w-full rounded-md border border-gray-300 bg-white px-3 py-4 text-sm shadow-sm focus:border-blue-500 focus:outline-none"
              >
                {topics.map((t) => (
                  <option key={t.slug} value={t.slug}>
                    {t.name} ({t.count})
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-4">
              <label htmlFor="paper" className="text-[4vw]">
                Select paper
              </label>
              <select
                id="paper"
                value={selectedPaper}
                onChange={(e) => handlePaper(e.target.value)}
                className="w-full rounded-md border border-gray-300 bg-white px-3 py-4 text-sm shadow-sm focus:border-blue-500 focus:outline-none"
              >
                {papers.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label} ({paperCount(p.value)})
                  </option>
                ))}
              </select>
            </div>
            {difficulties.length > 1 && (
              <div className="flex flex-col gap-4">
                <label htmlFor="difficulty" className="text-[4vw]">
                  Select difficulty
                </label>
                <select
                  id="difficulty"
                  value={selectedDifficulty}
                  onChange={(e) => handleDifficulty(e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-4 text-sm shadow-sm focus:border-blue-500 focus:outline-none"
                >
                  {difficulties.map((d) => (
                    <option key={d} value={d}>
                      {difficultyLabel(d)} ({difficultyCount(d)})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="w-full lg:w-[70%] p-2">
            {/* Desktop: paper pills + count */}
            <div className="flex justify-between items-center gap-4">
              <div className=" gap-4 hidden lg:flex">
                {papers.map((p) => (
                  <p
                    key={p.value}
                    onClick={() => handlePaper(p.value)}
                    className={`text-[1rem] font-bold border-2 border-(--softblue) px-6 py-2 rounded-4xl cursor-pointer ${
                      selectedPaper === p.value ? 'bg-blue-500 text-white border-blue-500' : ''
                    }`}
                  >
                    {p.label}
                  </p>
                ))}
              </div>
              <div className="hidden lg:flex items-center gap-4">
                {difficulties.length > 1 && (
                  <select
                    aria-label="Difficulty"
                    value={selectedDifficulty}
                    onChange={(e) => handleDifficulty(e.target.value)}
                    className="rounded-4xl border-2 border-(--softblue) bg-white px-4 py-2 text-[1rem] font-semibold cursor-pointer focus:border-blue-500 focus:outline-none"
                  >
                    {difficulties.map((d) => (
                      <option key={d} value={d}>
                        {difficultyLabel(d)} ({difficultyCount(d)})
                      </option>
                    ))}
                  </select>
                )}
                <p className="text-[1rem] whitespace-nowrap">
                  Showing {filteredQuestions.length} of {questionSection.length}
                </p>
              </div>
            </div>

            <div className="w-full mt-4 lg:mt-8 flex flex-col gap-8">
              {filteredQuestions.map((ele) => {
                const show = openIds.includes(ele.id)
                const multiPart = ele.parts.some((p) => p.label)

                return (
                  <div
                    key={ele.id}
                    className="w-full border-2 border-(--softblue) p-4 rounded-2xl flex flex-col items-start"
                  >
                    {/* Chips */}
                    <div className=" w-full flex justify-between items-center gap-4">
                      <div className="w-full flex flex-wrap gap-4 font-semibold items-center">
                        <span className="bg-blue-500 text-[3.25vw] lg:text-[1rem] text-white py-2 px-4 rounded-4xl">
                          {ele.paperLabel}
                        </span>
                        {ele.difficulty && (
                          <span className="text-(--darkblue) text-[3.25vw] lg:text-[1rem] bg-[#d9e2f4] py-2 px-4 rounded-4xl">
                            {ele.difficulty}
                          </span>
                        )}
                        <span className="text-(--darkblue) text-[4vw] lg:text-[1rem] bg-[#d9e2f4] py-2 px-4 rounded-4xl lg:block hidden">
                          {ele.marks} {ele.marks === 1 ? 'mark' : 'marks'}
                        </span>
                      </div>
                      <span className="whitespace-nowrap text-[3vw] lg:text-[1rem] lg:block hidden">
                        {ele.session}
                      </span>
                    </div>

                    {/* Question: stem → diagram(s) → parts */}
                    <div className="mt-4 w-full flex flex-col gap-6">
                      <Paragraphs text={ele.question} />
                      <QuestionDiagrams images={ele.diagram} onOpen={setZoomSrc} />
                      {multiPart &&
                        ele.parts.map((part, i) => (
                          <PartRow key={i} part={part} onOpen={setZoomSrc} />
                        ))}
                      {!multiPart && ele.parts[0]?.text && <Paragraphs text={ele.parts[0].text} />}
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleAnswer(ele.id)}
                      className={`p-3 rounded font-semibold mt-4 cursor-pointer ${
                        show
                          ? 'border-2 border-(--secondary) text-(--secondary) bg-white'
                          : 'border-0 text-white bg-(--secondary)'
                      }`}
                    >
                      {show ? 'Hide answer' : 'Show mark scheme'}
                    </button>

                    {show && (
                      <div className="mt-4 w-full bg-(--softyellow) flex flex-col gap-8 p-4 rounded-2xl">
                        {ele.parts.map((part, i) => (
                          <div key={i} className="flex flex-col gap-4">
                            {part.label && (
                              <span className="font-bold text-[4vw] lg:text-[1.1rem]">
                                {part.label}
                              </span>
                            )}
                            {part.answer && (
                              <div className="flex flex-col gap-2 font-semibold">
                                <span className="tracking-[1px]">ANSWER</span>
                                <MathText text={part.answer} compact />
                              </div>
                            )}
                            {part.markScheme && part.markScheme !== part.answer && (
                              <div className="flex flex-col gap-2">
                                <span className="font-semibold tracking-[1px]">MARK SCHEME</span>
                                <MathText text={part.markScheme} compact />
                              </div>
                            )}
                            <QuestionDiagrams
                              images={part.markSchemeDiagrams}
                              onOpen={setZoomSrc}
                            />
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Mobile footer */}
                    <div className="flex mt-4 text-[3.25vw] lg:text-[1rem] justify-between items-center w-full font-semibold lg:hidden">
                      <span className="text-(--darkblue) bg-[#d9e2f4] py-2 px-4 rounded-4xl">
                        {ele.marks} {ele.marks === 1 ? 'mark' : 'marks'}
                      </span>
                      <span className="whitespace-nowrap">{ele.session}</span>
                    </div>
                  </div>
                )
              })}

              {!currentTopic && (
                <p className="text-center text-gray-500 border-2 border-dashed border-(--softblue) rounded-2xl p-8">
                  Topic not found.
                </p>
              )}
              {currentTopic && filteredQuestions.length === 0 && (
                <p className="text-center text-gray-500 border-2 border-dashed border-(--softblue) rounded-2xl p-8">
                  No questions match this filter.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Full-size diagram viewer */}
      {zoomSrc && (
        <div
          onClick={() => setZoomSrc(null)}
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-6 cursor-zoom-out"
        >
          <img
            src={zoomSrc}
            alt="Diagram"
            className="max-h-[90vh] max-w-[90vw] bg-white rounded-2xl p-4 object-contain"
          />
        </div>
      )}
    </div>
  )
}

export default PyqQuestionSection
