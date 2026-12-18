export const github = 'https://github.com/prosodylabs'
export const freehand = `${github}/FreeHand`
export type Resource = { label: string; href: string }

export const programmes = [
  {
    name: 'Wren', field: 'Language modelling', href: '/research/wren/',
    question: 'When does revising a hidden state across repeated passes help a language model more than adding extra layers?',
  },
  {
    name: 'Mimir', field: 'Speech coding', href: '/research/mimir/',
    question: 'Which cues of pitch, timing and emphasis survive neural speech compression, and when does losing them change what a listener hears?',
  },
]
