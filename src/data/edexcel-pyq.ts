import { EDEXCEL_MATHS_PYQ } from './edexcel-maths'
import { EDEXCEL_PHYSICS_PYQ } from './edexcel-physics'
import { EDEXCEL_CHEMISTRY_PYQ } from './edexcel-chemistry'
import { EDEXCEL_BIOLOGY_PYQ } from './edexcel-biology'

// All Edexcel IGCSE subjects, keyed by the subject slug in the URL:
// /previous-year-question-papers/igcse/edexcel/<subject>/<topic>
// Each subject: { total, topics: [...], questions: { [topicSlug]: [...] } }
export const EDEXCEL_PYQ = {
  maths: EDEXCEL_MATHS_PYQ,
  physics: EDEXCEL_PHYSICS_PYQ,
  chemistry: EDEXCEL_CHEMISTRY_PYQ,
  biology: EDEXCEL_BIOLOGY_PYQ,
}
