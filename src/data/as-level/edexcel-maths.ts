// Edexcel International A Level Mathematics past-paper questions
// /previous-year-question-papers/a-level/edexcel/maths/<topic>
export const EDEXCEL_MATHS_PYQ = {
  total: 3,
  topics: [
    {
      name: 'Algebra and Functions',
      slug: 'algebra-and-functions',
      count: 2,
      paper1: 2,
      metaTitle: 'Edexcel IAL Maths Algebra and Functions Past Papers',
      metaDescription:
        'Practise Edexcel International A Level Mathematics Algebra and Functions past paper questions from Pure 1, with official mark schemes.',
    },
    {
      name: 'Coordinate Geometry in the (x, y) Plane',
      slug: 'coordinate-geometry-in-the-x-y-plane',
      count: 1,
      paper1: 1,
      metaTitle: 'IAL Maths Coordinate Geometry in the (x, y) Plane Questions',
      metaDescription:
        'Practise Edexcel International A Level Mathematics Coordinate Geometry in the (x, y) Plane past paper questions from Pure 1, with official mark schemes.',
    },
  ],
  questions: {
    'algebra-and-functions': [
      {
        id: 'maths-ial-wma11-01-m-25-q7',
        session: 'May/June 2025',
        source: 'WMA11/01/M/25 Q7',
        topic: 'Algebra and Functions',
        topicSlug: 'algebra-and-functions',
        paper: 'paper1',
        paperLabel: 'Pure 1',
        difficulty: 'Hard',
        marks: 10,
        calculator: true,
        questionType: 'Structured response',
        question:
          'The diagram shows a sketch of part of curve $C_1$. The curve has equation $y=f(x)$, where $f(x)$ is a cubic function, touches the $x$-axis at the origin, cuts the $x$-axis at $x=4$, and passes through $(10,120)$.',
        diagram: ['/app/pyq/a-level/edexcel/maths/maths-ial-wma11-01-m-25-q7-1.webp'],
        parts: [
          {
            label: '(a)',
            text: 'Find $f(x)$.\nCurve $C_2$ has equation $y=1.2x(8-x)$.',
            marks: 3,
            difficulty: 'Hard',
            diagrams: [],
            answer: '$f(x)=0.2x^2(x-4)$',
            markScheme: '$f(x)=0.2x^2(x-4)$',
            markSchemeDiagrams: [],
          },
          {
            label: '(b)',
            text: 'Sketch $C_2$ on the same axes as $C_1$.',
            marks: 2,
            difficulty: 'Hard',
            diagrams: [],
            answer: 'Downward-opening parabola through the origin and $(8,0)$.',
            markScheme: 'Downward-opening parabola through the origin and $(8,0)$.',
            markSchemeDiagrams: [],
          },
          {
            label: '(c)',
            text: 'Use algebra to find the coordinates of the points where $C_1$ and $C_2$ intersect. Show each stage of your working.',
            marks: 5,
            difficulty: 'Hard',
            diagrams: [],
            answer: '$(-8,-153.6),(0,0),(6,14.4)$',
            markScheme: '$(-8,-153.6),(0,0),(6,14.4)$',
            markSchemeDiagrams: [],
          },
        ],
      },
      {
        id: 'maths-ial-wma11-01-m-25-q10',
        session: 'May/June 2025',
        source: 'WMA11/01/M/25 Q10',
        topic: 'Algebra and Functions',
        topicSlug: 'algebra-and-functions',
        paper: 'paper1',
        paperLabel: 'Pure 1',
        difficulty: 'Hard',
        marks: 7,
        calculator: true,
        questionType: 'Structured response',
        question:
          'Show all stages of working; solutions relying on calculator technology are not acceptable.\n$(k-1)x^6+4x^3+(k-4)=0$, where $k$ is a constant.',
        diagram: [],
        parts: [
          {
            label: '(a)',
            text: 'Find the exact solutions of the equation for $k=4.5$.',
            marks: 3,
            difficulty: 'Hard',
            diagrams: [],
            answer:
              'Substitute $k=4.5$ and solve a quadratic in $x^3$: $7x^6+8x^3+1=0$ (M1); $x^3=-1,-\\frac17$ (A1); both exact real cube roots (A1).',
            markScheme:
              'Substitute $k=4.5$ and solve a quadratic in $x^3$: $7x^6+8x^3+1=0$ (M1); $x^3=-1,-\\frac17$ (A1); both exact real cube roots (A1).',
            markSchemeDiagrams: [],
          },
          {
            label: '(b)',
            text: 'Find the set of possible values of $k$ for which the equation has no real roots.',
            marks: 4,
            difficulty: 'Hard',
            diagrams: [],
            answer:
              'Use discriminant $16-4(k-1)(k-4)$ (M1); simplify to $20k-4k^2$ (A1); solve $4k(5-k)<0$ (dM1); $k<0$ or $k>5$ (A1).',
            markScheme:
              'Use discriminant $16-4(k-1)(k-4)$ (M1); simplify to $20k-4k^2$ (A1); solve $4k(5-k)<0$ (dM1); $k<0$ or $k>5$ (A1).',
            markSchemeDiagrams: [],
          },
        ],
      },
    ],
    'coordinate-geometry-in-the-x-y-plane': [
      {
        id: 'maths-ial-wma11-01-m-25-q5',
        session: 'May/June 2025',
        source: 'WMA11/01/M/25 Q5',
        topic: 'Coordinate Geometry in the (x, y) Plane',
        topicSlug: 'coordinate-geometry-in-the-x-y-plane',
        paper: 'paper1',
        paperLabel: 'Pure 1',
        difficulty: 'Medium',
        marks: 7,
        calculator: true,
        questionType: 'Structured response',
        question:
          'Show all stages of working; solutions relying on calculator technology are not acceptable.\nThe line $l_1$ has equation $x-2y+25=0$. The line $l_2$ passes through the origin and is perpendicular to $l_1$.',
        diagram: [],
        parts: [
          {
            label: '(a)',
            text: 'Find an equation for $l_2$.\nThe lines $l_1$ and $l_2$ intersect at the point $P$.',
            marks: 2,
            difficulty: 'Medium',
            diagrams: [],
            answer: '$y=-2x$',
            markScheme: '$y=-2x$',
            markSchemeDiagrams: [],
          },
          {
            label: '(b)',
            text: 'Use algebra to find the coordinates of $P$.',
            marks: 3,
            difficulty: 'Medium',
            diagrams: [],
            answer: '$(-5,10)$',
            markScheme: '$(-5,10)$',
            markSchemeDiagrams: [],
          },
          {
            label: '(c)',
            text: 'Hence find the shortest distance from $l_1$ to the origin. Give your answer as a fully simplified surd.',
            marks: 2,
            difficulty: 'Medium',
            diagrams: [],
            answer: '$5\\sqrt5$',
            markScheme: '$5\\sqrt5$',
            markSchemeDiagrams: [],
          },
        ],
      },
    ],
  },
}
