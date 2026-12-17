export const github = 'https://github.com/prosodylabs'
export const freehand = `${github}/FreeHand`
export type Resource = { label: string; href: string }

export const programmes = [
  {
    name: 'Wren', field: 'Language modelling', href: '/research/wren/',
    question: 'What can a language model work out by reading the same words again?',
  },
  {
    name: 'Mimir', field: 'Speech coding', href: '/research/mimir/',
    question: 'How much of a voice can we keep when we compress it?',
  },
  {
    name: 'Verse', field: 'Formal verification', href: '/verse/',
    question: 'If you ask for a pause after a particular word, how do you check that you got one?',
  },
]
