import { CAIE_PHYSICS_PYQ } from './caie-physics'
import { CAIE_BIOLOGY_PYQ } from './caie-biology'



// All Cambridge AS & A Level subjects, keyed by the subject slug in the URL:
// /previous-year-question-papers/a-level/caie/<subject>/<topic>
// Each subject: { total, topics: [...], questions: { [topicSlug]: [...] } }
// Add maths, chemistry and biology here as they are built.
export const CAIE_PYQ = {
  physics: CAIE_PHYSICS_PYQ,
  biology: CAIE_BIOLOGY_PYQ,
}
