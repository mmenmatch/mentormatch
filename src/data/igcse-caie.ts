// // Built from the Cambridge question bank files (Maths, Physics 0625, Chemistry 0620, Biology 0610).

// export type PaperCount = {
//   paper: string // 'Paper 1'
//   questions: number
// }

// export type TopicDetails = {
//   name: string
//   slug: string // used in the URL: /igcse/caie/maths/numbers
//   totalQuestions: number
//   papers: PaperCount[]
// }

// export type SubjectDetails = {
//   id: number
//   subjectName: string
//   slug: string
//   totalTopics: number
//   totalQuestions: number
//   papers: string[]
//   topics: TopicDetails[]
// }

// export type CurriculumDetails = {
//   id: number
//   subjectDetails: SubjectDetails[]
// }

// export type CurriculumBasedCardData = Record<string, CurriculumDetails>

// export const curriculumBasedCardData: CurriculumBasedCardData = {
//   caie: {
//     id: 1,
//     subjectDetails: [
//       {
//         id: 1,
//         subjectName: 'Mathematics',
//         slug: 'maths',
//         totalTopics: 8,
//         totalQuestions: 3242,
//         papers: ['Paper 1', 'Paper 2', 'Paper 3', 'Paper 4'],
//         topics: [
//           {
//             name: 'Numbers',
//             slug: 'numbers',
//             totalQuestions: 1041,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 315,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 524,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 120,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 82,
//               },
//             ],
//           },
//           {
//             name: 'Algebra and Sequence',
//             slug: 'algebra-and-sequence',
//             totalQuestions: 224,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 149,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 75,
//               },
//             ],
//           },
//           {
//             name: 'Algebra, Graphs and Coordinate Geometry',
//             slug: 'algebra-graphs-and-coordinate-geometry',
//             totalQuestions: 578,
//             papers: [
//               {
//                 paper: 'Paper 2',
//                 questions: 478,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 100,
//               },
//             ],
//           },
//           {
//             name: 'Coordinate Geometry and Graphs',
//             slug: 'coordinate-geometry-and-graphs',
//             totalQuestions: 58,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 30,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 28,
//               },
//             ],
//           },
//           {
//             name: 'Geometry and Trigonometry',
//             slug: 'geometry-and-trigonometry',
//             totalQuestions: 405,
//             papers: [
//               {
//                 paper: 'Paper 2',
//                 questions: 308,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 97,
//               },
//             ],
//           },
//           {
//             name: 'Geometry, Trigonometry and Transformation Geometry',
//             slug: 'geometry-trigonometry-and-transformation-geometry',
//             totalQuestions: 469,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 216,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 253,
//               },
//             ],
//           },
//           {
//             name: 'Vectors & Transformations',
//             slug: 'vectors-and-transformations',
//             totalQuestions: 219,
//             papers: [
//               {
//                 paper: 'Paper 2',
//                 questions: 154,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 65,
//               },
//             ],
//           },
//           {
//             name: 'Statistics and Probability',
//             slug: 'statistics-and-probability',
//             totalQuestions: 248,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 46,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 88,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 64,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 50,
//               },
//             ],
//           },
//         ],
//       },
//       {
//         id: 2,
//         subjectName: 'Physics',
//         slug: 'physics',
//         totalTopics: 6,
//         totalQuestions: 1967,
//         papers: ['Paper 1', 'Paper 2', 'Paper 3', 'Paper 4', 'Paper 5', 'Paper 6'],
//         topics: [
//           {
//             name: 'Motion, Forces and Energy',
//             slug: 'motion-forces-and-energy',
//             totalQuestions: 655,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 232,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 240,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 77,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 65,
//               },
//               {
//                 paper: 'Paper 5',
//                 questions: 20,
//               },
//               {
//                 paper: 'Paper 6',
//                 questions: 21,
//               },
//             ],
//           },
//           {
//             name: 'Thermal Physics',
//             slug: 'thermal-physics',
//             totalQuestions: 199,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 80,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 63,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 14,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 9,
//               },
//               {
//                 paper: 'Paper 5',
//                 questions: 17,
//               },
//               {
//                 paper: 'Paper 6',
//                 questions: 16,
//               },
//             ],
//           },
//           {
//             name: 'Waves',
//             slug: 'waves',
//             totalQuestions: 359,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 131,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 128,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 35,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 31,
//               },
//               {
//                 paper: 'Paper 5',
//                 questions: 17,
//               },
//               {
//                 paper: 'Paper 6',
//                 questions: 17,
//               },
//             ],
//           },
//           {
//             name: 'Electricity and Magnetism',
//             slug: 'electricity-and-magnetism',
//             totalQuestions: 429,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 159,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 155,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 40,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 39,
//               },
//               {
//                 paper: 'Paper 5',
//                 questions: 18,
//               },
//               {
//                 paper: 'Paper 6',
//                 questions: 18,
//               },
//             ],
//           },
//           {
//             name: 'Nuclear Physics',
//             slug: 'nuclear-physics',
//             totalQuestions: 194,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 72,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 85,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 18,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 19,
//               },
//             ],
//           },
//           {
//             name: 'Space Physics',
//             slug: 'space-physics',
//             totalQuestions: 131,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 46,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 48,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 17,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 20,
//               },
//             ],
//           },
//         ],
//       },
//       {
//         id: 3,
//         subjectName: 'Chemistry',
//         slug: 'chemistry',
//         totalTopics: 12,
//         totalQuestions: 6816,
//         papers: ['Paper 1', 'Paper 2', 'Paper 3', 'Paper 4'],
//         topics: [
//           {
//             name: 'States of Matter',
//             slug: 'states-of-matter',
//             totalQuestions: 165,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 45,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 47,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 54,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 19,
//               },
//             ],
//           },
//           {
//             name: 'Atoms, Elements and Compounds',
//             slug: 'atoms-elements-and-compounds',
//             totalQuestions: 753,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 198,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 177,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 186,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 192,
//               },
//             ],
//           },
//           {
//             name: 'Stoichiometry',
//             slug: 'stoichiometry',
//             totalQuestions: 592,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 62,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 98,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 210,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 222,
//               },
//             ],
//           },
//           {
//             name: 'Electrochemistry',
//             slug: 'electrochemistry',
//             totalQuestions: 401,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 80,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 86,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 115,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 120,
//               },
//             ],
//           },
//           {
//             name: 'Chemical Energetics',
//             slug: 'chemical-energetics',
//             totalQuestions: 194,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 29,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 45,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 55,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 65,
//               },
//             ],
//           },
//           {
//             name: 'Chemical Reactions',
//             slug: 'chemical-reactions',
//             totalQuestions: 641,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 112,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 169,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 194,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 166,
//               },
//             ],
//           },
//           {
//             name: 'Acids, Bases and Salts',
//             slug: 'acids-bases-and-salts',
//             totalQuestions: 472,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 124,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 120,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 136,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 92,
//               },
//             ],
//           },
//           {
//             name: 'The Periodic Table',
//             slug: 'the-periodic-table',
//             totalQuestions: 660,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 150,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 112,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 200,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 198,
//               },
//             ],
//           },
//           {
//             name: 'Metals',
//             slug: 'metals',
//             totalQuestions: 710,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 186,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 155,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 252,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 117,
//               },
//             ],
//           },
//           {
//             name: 'Chemistry of the Environment',
//             slug: 'chemistry-of-the-environment',
//             totalQuestions: 589,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 141,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 154,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 219,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 75,
//               },
//             ],
//           },
//           {
//             name: 'Organic Chemistry',
//             slug: 'organic-chemistry',
//             totalQuestions: 1289,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 270,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 293,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 454,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 272,
//               },
//             ],
//           },
//           {
//             name: 'Experimental Techniques and Chemical Analysis',
//             slug: 'experimental-techniques-and-chemical-analysis',
//             totalQuestions: 350,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 65,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 67,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 127,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 91,
//               },
//             ],
//           },
//         ],
//       },
//       {
//         id: 4,
//         subjectName: 'Biology',
//         slug: 'biology',
//         totalTopics: 21,
//         totalQuestions: 4710,
//         papers: ['Paper 1', 'Paper 2', 'Paper 3', 'Paper 4', 'Paper 5', 'Paper 6'],
//         topics: [
//           {
//             name: 'Characteristics and Classification of Living Organisms',
//             slug: 'characteristics-and-classification-of-living-organisms',
//             totalQuestions: 429,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 46,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 39,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 131,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 71,
//               },
//               {
//                 paper: 'Paper 5',
//                 questions: 70,
//               },
//               {
//                 paper: 'Paper 6',
//                 questions: 72,
//               },
//             ],
//           },
//           {
//             name: 'Organisation of the Organism',
//             slug: 'organisation-of-the-organism',
//             totalQuestions: 476,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 97,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 98,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 78,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 66,
//               },
//               {
//                 paper: 'Paper 5',
//                 questions: 68,
//               },
//               {
//                 paper: 'Paper 6',
//                 questions: 69,
//               },
//             ],
//           },
//           {
//             name: 'Movement into and out of Cells',
//             slug: 'movement-into-and-out-of-cells',
//             totalQuestions: 244,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 53,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 50,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 28,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 34,
//               },
//               {
//                 paper: 'Paper 5',
//                 questions: 39,
//               },
//               {
//                 paper: 'Paper 6',
//                 questions: 40,
//               },
//             ],
//           },
//           {
//             name: 'Biological Molecules',
//             slug: 'biological-molecules',
//             totalQuestions: 430,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 88,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 90,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 49,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 51,
//               },
//               {
//                 paper: 'Paper 5',
//                 questions: 76,
//               },
//               {
//                 paper: 'Paper 6',
//                 questions: 76,
//               },
//             ],
//           },
//           {
//             name: 'Enzymes',
//             slug: 'enzymes',
//             totalQuestions: 201,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 41,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 48,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 33,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 30,
//               },
//               {
//                 paper: 'Paper 5',
//                 questions: 25,
//               },
//               {
//                 paper: 'Paper 6',
//                 questions: 24,
//               },
//             ],
//           },
//           {
//             name: 'Plant Nutrition',
//             slug: 'plant-nutrition',
//             totalQuestions: 214,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 38,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 52,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 60,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 36,
//               },
//               {
//                 paper: 'Paper 5',
//                 questions: 14,
//               },
//               {
//                 paper: 'Paper 6',
//                 questions: 14,
//               },
//             ],
//           },
//           {
//             name: 'Human Nutrition',
//             slug: 'human-nutrition',
//             totalQuestions: 281,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 71,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 54,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 47,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 39,
//               },
//               {
//                 paper: 'Paper 5',
//                 questions: 34,
//               },
//               {
//                 paper: 'Paper 6',
//                 questions: 36,
//               },
//             ],
//           },
//           {
//             name: 'Transport in Plants',
//             slug: 'transport-in-plants',
//             totalQuestions: 179,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 34,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 51,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 43,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 36,
//               },
//               {
//                 paper: 'Paper 5',
//                 questions: 7,
//               },
//               {
//                 paper: 'Paper 6',
//                 questions: 8,
//               },
//             ],
//           },
//           {
//             name: 'Transport in Animals',
//             slug: 'transport-in-animals',
//             totalQuestions: 322,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 57,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 64,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 85,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 72,
//               },
//               {
//                 paper: 'Paper 5',
//                 questions: 22,
//               },
//               {
//                 paper: 'Paper 6',
//                 questions: 22,
//               },
//             ],
//           },
//           {
//             name: 'Diseases and Immunity',
//             slug: 'diseases-and-immunity',
//             totalQuestions: 120,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 34,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 36,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 22,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 28,
//               },
//             ],
//           },
//           {
//             name: 'Gas Exchange in Humans',
//             slug: 'gas-exchange-in-humans',
//             totalQuestions: 128,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 29,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 25,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 28,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 38,
//               },
//               {
//                 paper: 'Paper 5',
//                 questions: 4,
//               },
//               {
//                 paper: 'Paper 6',
//                 questions: 4,
//               },
//             ],
//           },
//           {
//             name: 'Respiration',
//             slug: 'respiration',
//             totalQuestions: 254,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 56,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 50,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 47,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 32,
//               },
//               {
//                 paper: 'Paper 5',
//                 questions: 34,
//               },
//               {
//                 paper: 'Paper 6',
//                 questions: 35,
//               },
//             ],
//           },
//           {
//             name: 'Excretion in Humans',
//             slug: 'excretion-in-humans',
//             totalQuestions: 121,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 33,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 19,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 15,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 8,
//               },
//               {
//                 paper: 'Paper 5',
//                 questions: 22,
//               },
//               {
//                 paper: 'Paper 6',
//                 questions: 24,
//               },
//             ],
//           },
//           {
//             name: 'Coordination and Response',
//             slug: 'coordination-and-response',
//             totalQuestions: 227,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 53,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 64,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 58,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 52,
//               },
//             ],
//           },
//           {
//             name: 'Drugs',
//             slug: 'drugs',
//             totalQuestions: 61,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 21,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 14,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 14,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 11,
//               },
//               {
//                 paper: 'Paper 6',
//                 questions: 1,
//               },
//             ],
//           },
//           {
//             name: 'Reproduction',
//             slug: 'reproduction',
//             totalQuestions: 241,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 59,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 56,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 62,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 62,
//               },
//               {
//                 paper: 'Paper 5',
//                 questions: 1,
//               },
//               {
//                 paper: 'Paper 6',
//                 questions: 1,
//               },
//             ],
//           },
//           {
//             name: 'Inheritance',
//             slug: 'inheritance',
//             totalQuestions: 190,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 54,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 60,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 39,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 37,
//               },
//             ],
//           },
//           {
//             name: 'Variation and Selection',
//             slug: 'variation-and-selection',
//             totalQuestions: 92,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 28,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 26,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 21,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 17,
//               },
//             ],
//           },
//           {
//             name: 'Organisms and their Environment',
//             slug: 'organisms-and-their-environment',
//             totalQuestions: 257,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 65,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 65,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 68,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 53,
//               },
//               {
//                 paper: 'Paper 5',
//                 questions: 3,
//               },
//               {
//                 paper: 'Paper 6',
//                 questions: 3,
//               },
//             ],
//           },
//           {
//             name: 'Human Influences on Ecosystems',
//             slug: 'human-influences-on-ecosystems',
//             totalQuestions: 115,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 26,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 17,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 46,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 26,
//               },
//             ],
//           },
//           {
//             name: 'Biotechnology and Genetic Modification',
//             slug: 'biotechnology-and-genetic-modification',
//             totalQuestions: 128,
//             papers: [
//               {
//                 paper: 'Paper 1',
//                 questions: 17,
//               },
//               {
//                 paper: 'Paper 2',
//                 questions: 22,
//               },
//               {
//                 paper: 'Paper 3',
//                 questions: 13,
//               },
//               {
//                 paper: 'Paper 4',
//                 questions: 34,
//               },
//               {
//                 paper: 'Paper 5',
//                 questions: 21,
//               },
//               {
//                 paper: 'Paper 6',
//                 questions: 21,
//               },
//             ],
//           },
//         ],
//       },
//     ],
//   },
// }

// Built from the Cambridge (CAIE) and Pearson Edexcel IGCSE question bank files.

export type PaperCount = {
  paper: string // 'Paper 1'
  questions: number
}

export type TopicDetails = {
  name: string
  slug: string // used in the URL: /igcse/caie/maths/numbers
  totalQuestions: number
  papers: PaperCount[]
}

export type SubjectDetails = {
  id: number
  subjectName: string
  slug: string
  totalTopics: number
  totalQuestions: number
  papers: string[]
  topics: TopicDetails[]
}

export type CurriculumDetails = {
  id: number
  subjectDetails: SubjectDetails[]
}

export type CurriculumBasedCardData = Record<string, CurriculumDetails>

export const curriculumBasedCardData: CurriculumBasedCardData = {
  caie: {
    id: 1,
    subjectDetails: [
      {
        id: 1,
        subjectName: 'Mathematics',
        slug: 'maths',
        totalTopics: 8,
        totalQuestions: 3242,
        papers: ['Paper 1', 'Paper 2', 'Paper 3', 'Paper 4'],
        topics: [
          {
            name: 'Numbers',
            slug: 'numbers',
            totalQuestions: 1041,
            papers: [
              {
                paper: 'Paper 1',
                questions: 315,
              },
              {
                paper: 'Paper 2',
                questions: 524,
              },
              {
                paper: 'Paper 3',
                questions: 120,
              },
              {
                paper: 'Paper 4',
                questions: 82,
              },
            ],
          },
          {
            name: 'Algebra and Sequence',
            slug: 'algebra-and-sequence',
            totalQuestions: 224,
            papers: [
              {
                paper: 'Paper 1',
                questions: 149,
              },
              {
                paper: 'Paper 3',
                questions: 75,
              },
            ],
          },
          {
            name: 'Algebra, Graphs and Coordinate Geometry',
            slug: 'algebra-graphs-and-coordinate-geometry',
            totalQuestions: 578,
            papers: [
              {
                paper: 'Paper 2',
                questions: 478,
              },
              {
                paper: 'Paper 4',
                questions: 100,
              },
            ],
          },
          {
            name: 'Coordinate Geometry and Graphs',
            slug: 'coordinate-geometry-and-graphs',
            totalQuestions: 58,
            papers: [
              {
                paper: 'Paper 1',
                questions: 30,
              },
              {
                paper: 'Paper 3',
                questions: 28,
              },
            ],
          },
          {
            name: 'Geometry and Trigonometry',
            slug: 'geometry-and-trigonometry',
            totalQuestions: 405,
            papers: [
              {
                paper: 'Paper 2',
                questions: 308,
              },
              {
                paper: 'Paper 4',
                questions: 97,
              },
            ],
          },
          {
            name: 'Geometry, Trigonometry and Transformation Geometry',
            slug: 'geometry-trigonometry-and-transformation-geometry',
            totalQuestions: 469,
            papers: [
              {
                paper: 'Paper 1',
                questions: 216,
              },
              {
                paper: 'Paper 3',
                questions: 253,
              },
            ],
          },
          {
            name: 'Vectors & Transformations',
            slug: 'vectors-and-transformations',
            totalQuestions: 219,
            papers: [
              {
                paper: 'Paper 2',
                questions: 154,
              },
              {
                paper: 'Paper 4',
                questions: 65,
              },
            ],
          },
          {
            name: 'Statistics and Probability',
            slug: 'statistics-and-probability',
            totalQuestions: 248,
            papers: [
              {
                paper: 'Paper 1',
                questions: 46,
              },
              {
                paper: 'Paper 2',
                questions: 88,
              },
              {
                paper: 'Paper 3',
                questions: 64,
              },
              {
                paper: 'Paper 4',
                questions: 50,
              },
            ],
          },
        ],
      },
      {
        id: 2,
        subjectName: 'Physics',
        slug: 'physics',
        totalTopics: 6,
        totalQuestions: 1967,
        papers: ['Paper 1', 'Paper 2', 'Paper 3', 'Paper 4', 'Paper 5', 'Paper 6'],
        topics: [
          {
            name: 'Motion, Forces and Energy',
            slug: 'motion-forces-and-energy',
            totalQuestions: 655,
            papers: [
              {
                paper: 'Paper 1',
                questions: 232,
              },
              {
                paper: 'Paper 2',
                questions: 240,
              },
              {
                paper: 'Paper 3',
                questions: 77,
              },
              {
                paper: 'Paper 4',
                questions: 65,
              },
              {
                paper: 'Paper 5',
                questions: 20,
              },
              {
                paper: 'Paper 6',
                questions: 21,
              },
            ],
          },
          {
            name: 'Thermal Physics',
            slug: 'thermal-physics',
            totalQuestions: 199,
            papers: [
              {
                paper: 'Paper 1',
                questions: 80,
              },
              {
                paper: 'Paper 2',
                questions: 63,
              },
              {
                paper: 'Paper 3',
                questions: 14,
              },
              {
                paper: 'Paper 4',
                questions: 9,
              },
              {
                paper: 'Paper 5',
                questions: 17,
              },
              {
                paper: 'Paper 6',
                questions: 16,
              },
            ],
          },
          {
            name: 'Waves',
            slug: 'waves',
            totalQuestions: 359,
            papers: [
              {
                paper: 'Paper 1',
                questions: 131,
              },
              {
                paper: 'Paper 2',
                questions: 128,
              },
              {
                paper: 'Paper 3',
                questions: 35,
              },
              {
                paper: 'Paper 4',
                questions: 31,
              },
              {
                paper: 'Paper 5',
                questions: 17,
              },
              {
                paper: 'Paper 6',
                questions: 17,
              },
            ],
          },
          {
            name: 'Electricity and Magnetism',
            slug: 'electricity-and-magnetism',
            totalQuestions: 429,
            papers: [
              {
                paper: 'Paper 1',
                questions: 159,
              },
              {
                paper: 'Paper 2',
                questions: 155,
              },
              {
                paper: 'Paper 3',
                questions: 40,
              },
              {
                paper: 'Paper 4',
                questions: 39,
              },
              {
                paper: 'Paper 5',
                questions: 18,
              },
              {
                paper: 'Paper 6',
                questions: 18,
              },
            ],
          },
          {
            name: 'Nuclear Physics',
            slug: 'nuclear-physics',
            totalQuestions: 194,
            papers: [
              {
                paper: 'Paper 1',
                questions: 72,
              },
              {
                paper: 'Paper 2',
                questions: 85,
              },
              {
                paper: 'Paper 3',
                questions: 18,
              },
              {
                paper: 'Paper 4',
                questions: 19,
              },
            ],
          },
          {
            name: 'Space Physics',
            slug: 'space-physics',
            totalQuestions: 131,
            papers: [
              {
                paper: 'Paper 1',
                questions: 46,
              },
              {
                paper: 'Paper 2',
                questions: 48,
              },
              {
                paper: 'Paper 3',
                questions: 17,
              },
              {
                paper: 'Paper 4',
                questions: 20,
              },
            ],
          },
        ],
      },
      {
        id: 3,
        subjectName: 'Chemistry',
        slug: 'chemistry',
        totalTopics: 12,
        totalQuestions: 6816,
        papers: ['Paper 1', 'Paper 2', 'Paper 3', 'Paper 4'],
        topics: [
          {
            name: 'States of Matter',
            slug: 'states-of-matter',
            totalQuestions: 165,
            papers: [
              {
                paper: 'Paper 1',
                questions: 45,
              },
              {
                paper: 'Paper 2',
                questions: 47,
              },
              {
                paper: 'Paper 3',
                questions: 54,
              },
              {
                paper: 'Paper 4',
                questions: 19,
              },
            ],
          },
          {
            name: 'Atoms, Elements and Compounds',
            slug: 'atoms-elements-and-compounds',
            totalQuestions: 753,
            papers: [
              {
                paper: 'Paper 1',
                questions: 198,
              },
              {
                paper: 'Paper 2',
                questions: 177,
              },
              {
                paper: 'Paper 3',
                questions: 186,
              },
              {
                paper: 'Paper 4',
                questions: 192,
              },
            ],
          },
          {
            name: 'Stoichiometry',
            slug: 'stoichiometry',
            totalQuestions: 592,
            papers: [
              {
                paper: 'Paper 1',
                questions: 62,
              },
              {
                paper: 'Paper 2',
                questions: 98,
              },
              {
                paper: 'Paper 3',
                questions: 210,
              },
              {
                paper: 'Paper 4',
                questions: 222,
              },
            ],
          },
          {
            name: 'Electrochemistry',
            slug: 'electrochemistry',
            totalQuestions: 401,
            papers: [
              {
                paper: 'Paper 1',
                questions: 80,
              },
              {
                paper: 'Paper 2',
                questions: 86,
              },
              {
                paper: 'Paper 3',
                questions: 115,
              },
              {
                paper: 'Paper 4',
                questions: 120,
              },
            ],
          },
          {
            name: 'Chemical Energetics',
            slug: 'chemical-energetics',
            totalQuestions: 194,
            papers: [
              {
                paper: 'Paper 1',
                questions: 29,
              },
              {
                paper: 'Paper 2',
                questions: 45,
              },
              {
                paper: 'Paper 3',
                questions: 55,
              },
              {
                paper: 'Paper 4',
                questions: 65,
              },
            ],
          },
          {
            name: 'Chemical Reactions',
            slug: 'chemical-reactions',
            totalQuestions: 641,
            papers: [
              {
                paper: 'Paper 1',
                questions: 112,
              },
              {
                paper: 'Paper 2',
                questions: 169,
              },
              {
                paper: 'Paper 3',
                questions: 194,
              },
              {
                paper: 'Paper 4',
                questions: 166,
              },
            ],
          },
          {
            name: 'Acids, Bases and Salts',
            slug: 'acids-bases-and-salts',
            totalQuestions: 472,
            papers: [
              {
                paper: 'Paper 1',
                questions: 124,
              },
              {
                paper: 'Paper 2',
                questions: 120,
              },
              {
                paper: 'Paper 3',
                questions: 136,
              },
              {
                paper: 'Paper 4',
                questions: 92,
              },
            ],
          },
          {
            name: 'The Periodic Table',
            slug: 'the-periodic-table',
            totalQuestions: 660,
            papers: [
              {
                paper: 'Paper 1',
                questions: 150,
              },
              {
                paper: 'Paper 2',
                questions: 112,
              },
              {
                paper: 'Paper 3',
                questions: 200,
              },
              {
                paper: 'Paper 4',
                questions: 198,
              },
            ],
          },
          {
            name: 'Metals',
            slug: 'metals',
            totalQuestions: 710,
            papers: [
              {
                paper: 'Paper 1',
                questions: 186,
              },
              {
                paper: 'Paper 2',
                questions: 155,
              },
              {
                paper: 'Paper 3',
                questions: 252,
              },
              {
                paper: 'Paper 4',
                questions: 117,
              },
            ],
          },
          {
            name: 'Chemistry of the Environment',
            slug: 'chemistry-of-the-environment',
            totalQuestions: 589,
            papers: [
              {
                paper: 'Paper 1',
                questions: 141,
              },
              {
                paper: 'Paper 2',
                questions: 154,
              },
              {
                paper: 'Paper 3',
                questions: 219,
              },
              {
                paper: 'Paper 4',
                questions: 75,
              },
            ],
          },
          {
            name: 'Organic Chemistry',
            slug: 'organic-chemistry',
            totalQuestions: 1289,
            papers: [
              {
                paper: 'Paper 1',
                questions: 270,
              },
              {
                paper: 'Paper 2',
                questions: 293,
              },
              {
                paper: 'Paper 3',
                questions: 454,
              },
              {
                paper: 'Paper 4',
                questions: 272,
              },
            ],
          },
          {
            name: 'Experimental Techniques and Chemical Analysis',
            slug: 'experimental-techniques-and-chemical-analysis',
            totalQuestions: 350,
            papers: [
              {
                paper: 'Paper 1',
                questions: 65,
              },
              {
                paper: 'Paper 2',
                questions: 67,
              },
              {
                paper: 'Paper 3',
                questions: 127,
              },
              {
                paper: 'Paper 4',
                questions: 91,
              },
            ],
          },
        ],
      },
      {
        id: 4,
        subjectName: 'Biology',
        slug: 'biology',
        totalTopics: 21,
        totalQuestions: 4710,
        papers: ['Paper 1', 'Paper 2', 'Paper 3', 'Paper 4', 'Paper 5', 'Paper 6'],
        topics: [
          {
            name: 'Characteristics and Classification of Living Organisms',
            slug: 'characteristics-and-classification-of-living-organisms',
            totalQuestions: 429,
            papers: [
              {
                paper: 'Paper 1',
                questions: 46,
              },
              {
                paper: 'Paper 2',
                questions: 39,
              },
              {
                paper: 'Paper 3',
                questions: 131,
              },
              {
                paper: 'Paper 4',
                questions: 71,
              },
              {
                paper: 'Paper 5',
                questions: 70,
              },
              {
                paper: 'Paper 6',
                questions: 72,
              },
            ],
          },
          {
            name: 'Organisation of the Organism',
            slug: 'organisation-of-the-organism',
            totalQuestions: 476,
            papers: [
              {
                paper: 'Paper 1',
                questions: 97,
              },
              {
                paper: 'Paper 2',
                questions: 98,
              },
              {
                paper: 'Paper 3',
                questions: 78,
              },
              {
                paper: 'Paper 4',
                questions: 66,
              },
              {
                paper: 'Paper 5',
                questions: 68,
              },
              {
                paper: 'Paper 6',
                questions: 69,
              },
            ],
          },
          {
            name: 'Movement into and out of Cells',
            slug: 'movement-into-and-out-of-cells',
            totalQuestions: 244,
            papers: [
              {
                paper: 'Paper 1',
                questions: 53,
              },
              {
                paper: 'Paper 2',
                questions: 50,
              },
              {
                paper: 'Paper 3',
                questions: 28,
              },
              {
                paper: 'Paper 4',
                questions: 34,
              },
              {
                paper: 'Paper 5',
                questions: 39,
              },
              {
                paper: 'Paper 6',
                questions: 40,
              },
            ],
          },
          {
            name: 'Biological Molecules',
            slug: 'biological-molecules',
            totalQuestions: 430,
            papers: [
              {
                paper: 'Paper 1',
                questions: 88,
              },
              {
                paper: 'Paper 2',
                questions: 90,
              },
              {
                paper: 'Paper 3',
                questions: 49,
              },
              {
                paper: 'Paper 4',
                questions: 51,
              },
              {
                paper: 'Paper 5',
                questions: 76,
              },
              {
                paper: 'Paper 6',
                questions: 76,
              },
            ],
          },
          {
            name: 'Enzymes',
            slug: 'enzymes',
            totalQuestions: 201,
            papers: [
              {
                paper: 'Paper 1',
                questions: 41,
              },
              {
                paper: 'Paper 2',
                questions: 48,
              },
              {
                paper: 'Paper 3',
                questions: 33,
              },
              {
                paper: 'Paper 4',
                questions: 30,
              },
              {
                paper: 'Paper 5',
                questions: 25,
              },
              {
                paper: 'Paper 6',
                questions: 24,
              },
            ],
          },
          {
            name: 'Plant Nutrition',
            slug: 'plant-nutrition',
            totalQuestions: 214,
            papers: [
              {
                paper: 'Paper 1',
                questions: 38,
              },
              {
                paper: 'Paper 2',
                questions: 52,
              },
              {
                paper: 'Paper 3',
                questions: 60,
              },
              {
                paper: 'Paper 4',
                questions: 36,
              },
              {
                paper: 'Paper 5',
                questions: 14,
              },
              {
                paper: 'Paper 6',
                questions: 14,
              },
            ],
          },
          {
            name: 'Human Nutrition',
            slug: 'human-nutrition',
            totalQuestions: 281,
            papers: [
              {
                paper: 'Paper 1',
                questions: 71,
              },
              {
                paper: 'Paper 2',
                questions: 54,
              },
              {
                paper: 'Paper 3',
                questions: 47,
              },
              {
                paper: 'Paper 4',
                questions: 39,
              },
              {
                paper: 'Paper 5',
                questions: 34,
              },
              {
                paper: 'Paper 6',
                questions: 36,
              },
            ],
          },
          {
            name: 'Transport in Plants',
            slug: 'transport-in-plants',
            totalQuestions: 179,
            papers: [
              {
                paper: 'Paper 1',
                questions: 34,
              },
              {
                paper: 'Paper 2',
                questions: 51,
              },
              {
                paper: 'Paper 3',
                questions: 43,
              },
              {
                paper: 'Paper 4',
                questions: 36,
              },
              {
                paper: 'Paper 5',
                questions: 7,
              },
              {
                paper: 'Paper 6',
                questions: 8,
              },
            ],
          },
          {
            name: 'Transport in Animals',
            slug: 'transport-in-animals',
            totalQuestions: 322,
            papers: [
              {
                paper: 'Paper 1',
                questions: 57,
              },
              {
                paper: 'Paper 2',
                questions: 64,
              },
              {
                paper: 'Paper 3',
                questions: 85,
              },
              {
                paper: 'Paper 4',
                questions: 72,
              },
              {
                paper: 'Paper 5',
                questions: 22,
              },
              {
                paper: 'Paper 6',
                questions: 22,
              },
            ],
          },
          {
            name: 'Diseases and Immunity',
            slug: 'diseases-and-immunity',
            totalQuestions: 120,
            papers: [
              {
                paper: 'Paper 1',
                questions: 34,
              },
              {
                paper: 'Paper 2',
                questions: 36,
              },
              {
                paper: 'Paper 3',
                questions: 22,
              },
              {
                paper: 'Paper 4',
                questions: 28,
              },
            ],
          },
          {
            name: 'Gas Exchange in Humans',
            slug: 'gas-exchange-in-humans',
            totalQuestions: 128,
            papers: [
              {
                paper: 'Paper 1',
                questions: 29,
              },
              {
                paper: 'Paper 2',
                questions: 25,
              },
              {
                paper: 'Paper 3',
                questions: 28,
              },
              {
                paper: 'Paper 4',
                questions: 38,
              },
              {
                paper: 'Paper 5',
                questions: 4,
              },
              {
                paper: 'Paper 6',
                questions: 4,
              },
            ],
          },
          {
            name: 'Respiration',
            slug: 'respiration',
            totalQuestions: 254,
            papers: [
              {
                paper: 'Paper 1',
                questions: 56,
              },
              {
                paper: 'Paper 2',
                questions: 50,
              },
              {
                paper: 'Paper 3',
                questions: 47,
              },
              {
                paper: 'Paper 4',
                questions: 32,
              },
              {
                paper: 'Paper 5',
                questions: 34,
              },
              {
                paper: 'Paper 6',
                questions: 35,
              },
            ],
          },
          {
            name: 'Excretion in Humans',
            slug: 'excretion-in-humans',
            totalQuestions: 121,
            papers: [
              {
                paper: 'Paper 1',
                questions: 33,
              },
              {
                paper: 'Paper 2',
                questions: 19,
              },
              {
                paper: 'Paper 3',
                questions: 15,
              },
              {
                paper: 'Paper 4',
                questions: 8,
              },
              {
                paper: 'Paper 5',
                questions: 22,
              },
              {
                paper: 'Paper 6',
                questions: 24,
              },
            ],
          },
          {
            name: 'Coordination and Response',
            slug: 'coordination-and-response',
            totalQuestions: 227,
            papers: [
              {
                paper: 'Paper 1',
                questions: 53,
              },
              {
                paper: 'Paper 2',
                questions: 64,
              },
              {
                paper: 'Paper 3',
                questions: 58,
              },
              {
                paper: 'Paper 4',
                questions: 52,
              },
            ],
          },
          {
            name: 'Drugs',
            slug: 'drugs',
            totalQuestions: 61,
            papers: [
              {
                paper: 'Paper 1',
                questions: 21,
              },
              {
                paper: 'Paper 2',
                questions: 14,
              },
              {
                paper: 'Paper 3',
                questions: 14,
              },
              {
                paper: 'Paper 4',
                questions: 11,
              },
              {
                paper: 'Paper 6',
                questions: 1,
              },
            ],
          },
          {
            name: 'Reproduction',
            slug: 'reproduction',
            totalQuestions: 241,
            papers: [
              {
                paper: 'Paper 1',
                questions: 59,
              },
              {
                paper: 'Paper 2',
                questions: 56,
              },
              {
                paper: 'Paper 3',
                questions: 62,
              },
              {
                paper: 'Paper 4',
                questions: 62,
              },
              {
                paper: 'Paper 5',
                questions: 1,
              },
              {
                paper: 'Paper 6',
                questions: 1,
              },
            ],
          },
          {
            name: 'Inheritance',
            slug: 'inheritance',
            totalQuestions: 190,
            papers: [
              {
                paper: 'Paper 1',
                questions: 54,
              },
              {
                paper: 'Paper 2',
                questions: 60,
              },
              {
                paper: 'Paper 3',
                questions: 39,
              },
              {
                paper: 'Paper 4',
                questions: 37,
              },
            ],
          },
          {
            name: 'Variation and Selection',
            slug: 'variation-and-selection',
            totalQuestions: 92,
            papers: [
              {
                paper: 'Paper 1',
                questions: 28,
              },
              {
                paper: 'Paper 2',
                questions: 26,
              },
              {
                paper: 'Paper 3',
                questions: 21,
              },
              {
                paper: 'Paper 4',
                questions: 17,
              },
            ],
          },
          {
            name: 'Organisms and their Environment',
            slug: 'organisms-and-their-environment',
            totalQuestions: 257,
            papers: [
              {
                paper: 'Paper 1',
                questions: 65,
              },
              {
                paper: 'Paper 2',
                questions: 65,
              },
              {
                paper: 'Paper 3',
                questions: 68,
              },
              {
                paper: 'Paper 4',
                questions: 53,
              },
              {
                paper: 'Paper 5',
                questions: 3,
              },
              {
                paper: 'Paper 6',
                questions: 3,
              },
            ],
          },
          {
            name: 'Human Influences on Ecosystems',
            slug: 'human-influences-on-ecosystems',
            totalQuestions: 115,
            papers: [
              {
                paper: 'Paper 1',
                questions: 26,
              },
              {
                paper: 'Paper 2',
                questions: 17,
              },
              {
                paper: 'Paper 3',
                questions: 46,
              },
              {
                paper: 'Paper 4',
                questions: 26,
              },
            ],
          },
          {
            name: 'Biotechnology and Genetic Modification',
            slug: 'biotechnology-and-genetic-modification',
            totalQuestions: 128,
            papers: [
              {
                paper: 'Paper 1',
                questions: 17,
              },
              {
                paper: 'Paper 2',
                questions: 22,
              },
              {
                paper: 'Paper 3',
                questions: 13,
              },
              {
                paper: 'Paper 4',
                questions: 34,
              },
              {
                paper: 'Paper 5',
                questions: 21,
              },
              {
                paper: 'Paper 6',
                questions: 21,
              },
            ],
          },
        ],
      },
    ],
  },
  edexcel: {
    id: 2,
    subjectDetails: [
      {
        id: 1,
        subjectName: 'Mathematics',
        slug: 'maths',
        totalTopics: 8,
        totalQuestions: 1693,
        papers: ['Paper 1F', 'Paper 1H', 'Paper 2F', 'Paper 2H'],
        topics: [
          {
            name: 'Numbers and the Number System',
            slug: 'numbers-and-the-number-system',
            totalQuestions: 559,
            papers: [
              {
                paper: 'Paper 1F',
                questions: 167,
              },
              {
                paper: 'Paper 1H',
                questions: 108,
              },
              {
                paper: 'Paper 2F',
                questions: 176,
              },
              {
                paper: 'Paper 2H',
                questions: 108,
              },
            ],
          },
          {
            name: 'Equations, Formulae and Identities',
            slug: 'equations-formulae-and-identities',
            totalQuestions: 320,
            papers: [
              {
                paper: 'Paper 1F',
                questions: 76,
              },
              {
                paper: 'Paper 1H',
                questions: 93,
              },
              {
                paper: 'Paper 2F',
                questions: 65,
              },
              {
                paper: 'Paper 2H',
                questions: 86,
              },
            ],
          },
          {
            name: 'Sequences, Functions and Graphs',
            slug: 'sequences-functions-and-graphs',
            totalQuestions: 45,
            papers: [
              {
                paper: 'Paper 1F',
                questions: 20,
              },
              {
                paper: 'Paper 2F',
                questions: 25,
              },
            ],
          },
          {
            name: 'Functions and Graphs',
            slug: 'functions-and-graphs',
            totalQuestions: 105,
            papers: [
              {
                paper: 'Paper 1H',
                questions: 50,
              },
              {
                paper: 'Paper 2H',
                questions: 55,
              },
            ],
          },
          {
            name: 'Geometry, Trigonometry and Transformation Geometry',
            slug: 'geometry-trigonometry-and-transformation-geometry',
            totalQuestions: 205,
            papers: [
              {
                paper: 'Paper 1F',
                questions: 101,
              },
              {
                paper: 'Paper 2F',
                questions: 104,
              },
            ],
          },
          {
            name: 'Geometry and Trigonometry',
            slug: 'geometry-and-trigonometry',
            totalQuestions: 176,
            papers: [
              {
                paper: 'Paper 1H',
                questions: 80,
              },
              {
                paper: 'Paper 2H',
                questions: 96,
              },
            ],
          },
          {
            name: 'Vectors and Transformation Geometry',
            slug: 'vectors-and-transformation-geometry',
            totalQuestions: 26,
            papers: [
              {
                paper: 'Paper 1H',
                questions: 13,
              },
              {
                paper: 'Paper 2H',
                questions: 13,
              },
            ],
          },
          {
            name: 'Statistics and Probability',
            slug: 'statistics-and-probability',
            totalQuestions: 257,
            papers: [
              {
                paper: 'Paper 1F',
                questions: 64,
              },
              {
                paper: 'Paper 1H',
                questions: 63,
              },
              {
                paper: 'Paper 2F',
                questions: 70,
              },
              {
                paper: 'Paper 2H',
                questions: 60,
              },
            ],
          },
        ],
      },
      {
        id: 2,
        subjectName: 'Physics',
        slug: 'physics',
        totalTopics: 8,
        totalQuestions: 735,
        papers: ['Paper 1', 'Paper 2'],
        topics: [
          {
            name: 'Forces and Motion',
            slug: 'forces-and-motion',
            totalQuestions: 141,
            papers: [
              {
                paper: 'Paper 1',
                questions: 77,
              },
              {
                paper: 'Paper 2',
                questions: 64,
              },
            ],
          },
          {
            name: 'Electricity',
            slug: 'electricity',
            totalQuestions: 105,
            papers: [
              {
                paper: 'Paper 1',
                questions: 70,
              },
              {
                paper: 'Paper 2',
                questions: 35,
              },
            ],
          },
          {
            name: 'Waves',
            slug: 'waves',
            totalQuestions: 122,
            papers: [
              {
                paper: 'Paper 1',
                questions: 72,
              },
              {
                paper: 'Paper 2',
                questions: 50,
              },
            ],
          },
          {
            name: 'Energy Resources and Transfers',
            slug: 'energy-resources-and-transfers',
            totalQuestions: 82,
            papers: [
              {
                paper: 'Paper 1',
                questions: 49,
              },
              {
                paper: 'Paper 2',
                questions: 33,
              },
            ],
          },
          {
            name: 'Solids, Liquids and Gases',
            slug: 'solids-liquids-and-gases',
            totalQuestions: 103,
            papers: [
              {
                paper: 'Paper 1',
                questions: 61,
              },
              {
                paper: 'Paper 2',
                questions: 42,
              },
            ],
          },
          {
            name: 'Magnetism and Electromagnetism',
            slug: 'magnetism-and-electromagnetism',
            totalQuestions: 51,
            papers: [
              {
                paper: 'Paper 1',
                questions: 28,
              },
              {
                paper: 'Paper 2',
                questions: 23,
              },
            ],
          },
          {
            name: 'Radioactivity and Particles',
            slug: 'radioactivity-and-particles',
            totalQuestions: 75,
            papers: [
              {
                paper: 'Paper 1',
                questions: 45,
              },
              {
                paper: 'Paper 2',
                questions: 30,
              },
            ],
          },
          {
            name: 'Astrophysics',
            slug: 'astrophysics',
            totalQuestions: 56,
            papers: [
              {
                paper: 'Paper 1',
                questions: 36,
              },
              {
                paper: 'Paper 2',
                questions: 20,
              },
            ],
          },
        ],
      },
      {
        id: 3,
        subjectName: 'Chemistry',
        slug: 'chemistry',
        totalTopics: 8,
        totalQuestions: 573,
        papers: ['Paper 1', 'Paper 2'],
        topics: [
          {
            name: 'Principles of Chemistry 1',
            slug: 'principles-of-chemistry-1',
            totalQuestions: 191,
            papers: [
              {
                paper: 'Paper 1',
                questions: 115,
              },
              {
                paper: 'Paper 2',
                questions: 76,
              },
            ],
          },
          {
            name: 'Inorganic Chemistry 1',
            slug: 'inorganic-chemistry-1',
            totalQuestions: 167,
            papers: [
              {
                paper: 'Paper 1',
                questions: 125,
              },
              {
                paper: 'Paper 2',
                questions: 42,
              },
            ],
          },
          {
            name: 'Physical Chemistry 1',
            slug: 'physical-chemistry-1',
            totalQuestions: 9,
            papers: [
              {
                paper: 'Paper 1',
                questions: 2,
              },
              {
                paper: 'Paper 2',
                questions: 7,
              },
            ],
          },
          {
            name: 'Organic Chemistry 1',
            slug: 'organic-chemistry-1',
            totalQuestions: 39,
            papers: [
              {
                paper: 'Paper 1',
                questions: 2,
              },
              {
                paper: 'Paper 2',
                questions: 37,
              },
            ],
          },
          {
            name: 'Principles of Chemistry 2',
            slug: 'principles-of-chemistry-2',
            totalQuestions: 45,
            papers: [
              {
                paper: 'Paper 1',
                questions: 29,
              },
              {
                paper: 'Paper 2',
                questions: 16,
              },
            ],
          },
          {
            name: 'Inorganic Chemistry 2',
            slug: 'inorganic-chemistry-2',
            totalQuestions: 73,
            papers: [
              {
                paper: 'Paper 1',
                questions: 24,
              },
              {
                paper: 'Paper 2',
                questions: 49,
              },
            ],
          },
          {
            name: 'Physical Chemistry 2',
            slug: 'physical-chemistry-2',
            totalQuestions: 33,
            papers: [
              {
                paper: 'Paper 1',
                questions: 26,
              },
              {
                paper: 'Paper 2',
                questions: 7,
              },
            ],
          },
          {
            name: 'Organic Chemistry 2',
            slug: 'organic-chemistry-2',
            totalQuestions: 16,
            papers: [
              {
                paper: 'Paper 1',
                questions: 2,
              },
              {
                paper: 'Paper 2',
                questions: 14,
              },
            ],
          },
        ],
      },
      {
        id: 4,
        subjectName: 'Biology',
        slug: 'biology',
        totalTopics: 6,
        totalQuestions: 777,
        papers: ['Paper 1', 'Paper 2'],
        topics: [
          {
            name: 'The Nature and Variety of Living Organisms',
            slug: 'the-nature-and-variety-of-living-organisms',
            totalQuestions: 51,
            papers: [
              {
                paper: 'Paper 1',
                questions: 27,
              },
              {
                paper: 'Paper 2',
                questions: 24,
              },
            ],
          },
          {
            name: 'Structures and Functions in Living Organisms',
            slug: 'structures-and-functions-in-living-organisms',
            totalQuestions: 361,
            papers: [
              {
                paper: 'Paper 1',
                questions: 241,
              },
              {
                paper: 'Paper 2',
                questions: 120,
              },
            ],
          },
          {
            name: 'Reproduction and Inheritance',
            slug: 'reproduction-and-inheritance',
            totalQuestions: 135,
            papers: [
              {
                paper: 'Paper 1',
                questions: 94,
              },
              {
                paper: 'Paper 2',
                questions: 41,
              },
            ],
          },
          {
            name: 'Ecology and the Environment',
            slug: 'ecology-and-the-environment',
            totalQuestions: 76,
            papers: [
              {
                paper: 'Paper 1',
                questions: 55,
              },
              {
                paper: 'Paper 2',
                questions: 21,
              },
            ],
          },
          {
            name: 'Use of Biological Resources',
            slug: 'use-of-biological-resources',
            totalQuestions: 72,
            papers: [
              {
                paper: 'Paper 1',
                questions: 39,
              },
              {
                paper: 'Paper 2',
                questions: 33,
              },
            ],
          },
          {
            name: 'Practical Skills',
            slug: 'practical-skills',
            totalQuestions: 82,
            papers: [
              {
                paper: 'Paper 1',
                questions: 47,
              },
              {
                paper: 'Paper 2',
                questions: 35,
              },
            ],
          },
        ],
      },
    ],
  },
}


// data/igcse-subject-hero.ts
export type SubjectHero = {
  chip: string
  header: string
  subheader: string
  questionCount: string
  topic: string
  paper: string
  heroImage: string
}

// const HERO_IMAGE = 'https://dev.mentormatch.com/IGCSE%20subjects%20hero.webp'

export const subjectHeroData: Record<string, Record<string, SubjectHero>> = {
  caie: {
    maths: {
      chip: 'Cambridge (CAIE)',
      header: 'Cambridge IGCSE Maths Past Paper Questions',
      subheader:
        'Numbers, algebra, geometry, statistics and more — topic-wise, with answers and mark schemes',
      questionCount: '3242',
      topic: '8',
      paper: '4',
      heroImage: 'https://dev.mentormatch.com/math-igcse-img.webp',
    },
    physics: {
      chip: 'Cambridge (CAIE)',
      header: 'Cambridge IGCSE Physics Past Paper Questions',
      subheader:
        'Motion, waves, electricity, nuclear and space physics — topic-wise, with answers and mark schemes',
      questionCount: '1967',
      topic: '6',
      paper: '6',
      heroImage: 'https://dev.mentormatch.com/mentormatch-physics-hero-transparent.webp',
    },
    chemistry: {
      chip: 'Cambridge (CAIE)',
      header: 'Cambridge IGCSE Chemistry Past Paper Questions',
      subheader:
        'Stoichiometry, electrochemistry, organic chemistry and more — topic-wise, with answers and mark schemes',
      questionCount: '6816',
      topic: '12',
      paper: '4',
      heroImage: 'https://dev.mentormatch.com/chemistry-hero-lab.webp',
    },
    biology: {
      chip: 'Cambridge (CAIE)',
      header: 'Cambridge IGCSE Biology Past Paper Questions',
      subheader:
        'Cells, nutrition, transport, inheritance, ecology and more — topic-wise, with answers and mark schemes',
      questionCount: '4710',
      topic: '21',
      paper: '6',
      heroImage: 'https://dev.mentormatch.com/biology-hero-immune-scan.webp',
    },
  },
  edexcel: {
    maths: {
      chip: 'Pearson Edexcel',
      header: 'Edexcel IGCSE Maths Past Paper Questions',
      subheader:
        'Foundation and Higher tiers, Papers 1F, 1H, 2F and 2H — topic-wise, with answers and mark schemes',
      questionCount: '1693',
      topic: '8',
      paper: '4',
      heroImage: 'https://dev.mentormatch.com/math-igcse-img.webp',
    },
    physics: {
      chip: 'Pearson Edexcel',
      header: 'Edexcel IGCSE Physics Past Paper Questions',
      subheader:
        'Forces, electricity, waves, energy, radioactivity and astrophysics — topic-wise, with answers and mark schemes',
      questionCount: '735',
      topic: '8',
      paper: '2',
      heroImage: 'https://dev.mentormatch.com/mentormatch-physics-hero-transparent.webp',
    },
    chemistry: {
      chip: 'Pearson Edexcel',
      header: 'Edexcel Chemistry Past Paper Questions',
      subheader:
        'Principles, inorganic, physical and organic chemistry — topic-wise, with answers and mark schemes',
      questionCount: '573',
      topic: '8',
      paper: '2',
      heroImage: 'https://dev.mentormatch.com/chemistry-hero-lab.webp',
    },
    biology: {
      chip: 'Pearson Edexcel',
      header: 'Edexcel IGCSE Biology Past Paper Questions',
      subheader:
        'Living organisms, reproduction, ecology and biological resources — topic-wise, with answers and mark schemes',
      questionCount: '777',
      topic: '6',
      paper: '2',
      heroImage: 'https://dev.mentormatch.com/biology-hero-immune-scan.webp',
    },
  },
}