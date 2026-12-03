// "Why this works" cards (Appendix B). Findings are summarized in original words; the source
// link goes to the study or its official write-up.

export interface ResearchCard {
  id: string
  title: string
  finding: string
  /** What to do with it, in one line. */
  takeaway: string
  source: string
  url: string
}

export const RESEARCH_CARDS: readonly ResearchCard[] = [
  {
    id: 'liking-gap',
    title: 'The liking gap',
    finding:
      'After talking with someone new, people tend to underestimate how much the other person liked them.',
    takeaway: 'That “they thought I was boring” voice is usually wrong. Let it go.',
    source: 'Boothby, Cooney, Sandstrom and Clark, Psychological Science, 2018',
    url: 'https://pubmed.ncbi.nlm.nih.gov/30183512/',
  },
  {
    id: 'follow-up-questions',
    title: 'Questions make you likable',
    finding:
      'In studies of real conversations, people who asked more questions — especially follow-ups — were liked more by their partners.',
    takeaway: 'You don’t need clever lines. Ask about what they just said.',
    source:
      'Huang, Yeomans, Brooks, Minson and Gino, Journal of Personality and Social Psychology, 2017',
    url: 'https://dash.harvard.edu/handle/1/35647952',
  },
  {
    id: 'strangers-commute',
    title: 'Strangers are nicer than we predict',
    finding:
      'Commuters asked to talk with a stranger had a more pleasant ride than those who kept to themselves, even though most expected the opposite.',
    takeaway: 'Your prediction about how it’ll go is usually too gloomy.',
    source: 'Epley and Schroeder, Journal of Experimental Psychology: General, 2014',
    url: 'https://www.chicagobooth.edu/media-relations-and-communications/press-releases/mom-was-wrong-you-should-talk-to-strangers',
  },
  {
    id: 'deep-talk',
    title: 'Deeper talk goes better than expected',
    finding:
      'People expected deep conversations with strangers to feel awkward, but they were less awkward and more enjoyable than predicted, and left people feeling more connected.',
    takeaway: 'One step past small talk is usually welcome.',
    source: 'Kardas, Kumar and Epley, Journal of Personality and Social Psychology, 2021',
    url: 'https://www.apa.org/news/press/releases/2021/09/deep-conversations-strangers',
  },
  {
    id: 'friendship-hours',
    title: 'Friendship takes hours',
    finding:
      'One study estimated it takes about 50 hours together to become casual friends, around 90 to become friends, and over 200 to become close friends.',
    takeaway: 'Showing up again and again is the whole trick. Every rep adds hours.',
    source: 'Hall, Journal of Social and Personal Relationships, 2018',
    url: 'https://news.ku.edu/2018/03/06/study-reveals-number-hours-it-takes-make-friend',
  },
]
