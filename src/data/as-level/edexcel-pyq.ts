import { EDEXCEL_PHYSICS_PYQ } from './edexcel-physics'
import {EDEXCEL_BIOLOGY_PYQ} from './edexcel-biology'

// All Edexcel International A Level subjects, keyed by the subject slug in the URL:
// /previous-year-question-papers/a-level/edexcel/<subject>/<topic>
// Each subject: { total, topics: [...], questions: { [topicSlug]: [...] } }
// Add maths, chemistry and biology here as they are built.
export const EDEXCEL_PYQ = {
  physics: EDEXCEL_PHYSICS_PYQ,
  biology: EDEXCEL_BIOLOGY_PYQ,
}
