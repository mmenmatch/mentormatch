import { CAIE_MATHS_PYQ } from './caie-maths'
import { CAIE_PHYSICS_PYQ } from './caie-physics'
import { CAIE_CHEMISTRY_PYQ } from './caie-chemistry'
import { CAIE_BIOLOGY_PYQ } from './caie-biology'

// All Cambridge IGCSE subjects, keyed by the subject slug in the URL:
// /previous-year-question-papers/igcse/caie/<subject>/<topic>
// Each subject: { total, topics: [...], questions: { [topicSlug]: [...] } }
export const CAIE_PYQ = {
  maths: CAIE_MATHS_PYQ,
  physics: CAIE_PHYSICS_PYQ,
  chemistry: CAIE_CHEMISTRY_PYQ,
  biology: CAIE_BIOLOGY_PYQ,
}
