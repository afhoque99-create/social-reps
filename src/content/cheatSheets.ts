// Big-text cards for the moment you need them. {name} is your own name, filled in at runtime.

export interface CheatCard {
  title: string
  lines: readonly string[]
}

export interface CheatDeck {
  id: string
  title: string
  blurb: string
  cards: readonly CheatCard[]
}

export const CHEAT_DECKS: readonly CheatDeck[] = [
  {
    id: 'openers',
    title: 'Openers',
    blurb: 'Ways in that work almost anywhere.',
    cards: [
      {
        title: 'Situation + question',
        lines: [
          'Say what you both notice, then ask.',
          '“This line’s wild for a Tuesday — is it always like this?”',
        ],
      },
      {
        title: 'Name + context',
        lines: ['“Hey, I’m {name} — how do you know the host?”', '“I’m {name}. First time here?”'],
      },
      {
        title: 'Shared task',
        lines: [
          'Doing something side by side is an easy way in.',
          '“Want a hand with those chairs?”',
          '“Do you know if we pair up for this?”',
        ],
      },
      {
        title: 'Compliment a choice',
        lines: [
          'Something they picked, never their looks.',
          '“Great sticker — is that from a game?”',
        ],
      },
      {
        title: 'Small counts',
        lines: [
          'A smile and “hey, how’s it going?” is a full rep.',
          'A 20-second chat is a complete conversation.',
        ],
      },
    ],
  },
  {
    id: 'keep-going',
    title: 'Keeping it going',
    blurb: 'Follow-ups, threads and FORD.',
    cards: [
      {
        title: 'Follow up',
        lines: [
          '“How’d you get into that?”',
          '“What’s the hardest part?”',
          '“Wait, what happened next?”',
        ],
      },
      {
        title: 'Pull a thread',
        lines: [
          'Listen for free information: a place, a plan, a feeling.',
          '“Just back from Austin” → “What took you there?”',
        ],
      },
      {
        title: 'Share, then hand it back',
        lines: [
          'Give a little of your own answer, then return the question.',
          '“I’m terrible at that. How did you learn?”',
        ],
      },
      {
        title: 'Blank? Use FORD',
        lines: [
          'Family · Occupation · Recreation · Dreams',
          '“What do you get up to on weekends?”',
          '“Anything you’re looking forward to?”',
        ],
      },
    ],
  },
  {
    id: 'lost-place',
    title: 'When you lose your place',
    blurb: 'Recover without a fuss.',
    cards: [
      {
        title: 'Pause',
        lines: ['A pause looks calm from the outside.', 'Breathe out, then keep going.'],
      },
      { title: 'Jump to the point', lines: ['“Anyway, the point is…”'] },
      {
        title: 'Ask for help',
        lines: ['“Where was I?”', 'People like helping you find it.'],
      },
      {
        title: 'Hand it over',
        lines: ['Turn it into a question.', '“Has that ever happened to you?”'],
      },
    ],
  },
  {
    id: 'story',
    title: 'Story template',
    blurb: 'Hook, stakes, turn, point. Under 2 minutes.',
    cards: [
      {
        title: 'Hook',
        lines: ['Start in the action.', '“So I’m standing in the wrong line at the DMV…”'],
      },
      { title: 'Stakes', lines: ['Why it mattered, or what could go wrong.'] },
      {
        title: 'Turn',
        lines: ['The 5-second moment something changed.', 'Slow down here.'],
      },
      {
        title: 'Point',
        lines: ['What changed for you, in one line.', 'Then stop. Ask them a question.'],
      },
    ],
  },
  {
    id: 'banter',
    title: 'Banter moves',
    blurb: 'Play, not performance.',
    cards: [
      {
        title: 'Observation',
        lines: ['Say the funny thing you both noticed.', '“That printer has a personal grudge.”'],
      },
      {
        title: 'Exaggeration',
        lines: ['Make it bigger.', '“Day 400 of waiting for this elevator.”'],
      },
      {
        title: 'Playful misreading',
        lines: [
          'Take their words a little too literally.',
          '“You’re a morning person?” → “So you’re a superhero.”',
        ],
      },
      {
        title: 'Callback',
        lines: ['Bring back an earlier joke later.', 'It shows you were listening.'],
      },
      {
        title: 'Yes, and',
        lines: ['Accept their bit and add to it.', 'Tease choices, never traits.'],
      },
    ],
  },
  {
    id: 'exits',
    title: 'Exits',
    blurb: 'Leave on a high note.',
    cards: [
      {
        title: 'Grab something',
        lines: ['“I’m going to grab some water — great talking to you, Sam.”'],
      },
      { title: 'See you soon', lines: ['“I’ll let you go. See you Thursday?”'] },
      {
        title: 'Introduce and step away',
        lines: ['“Have you met Ana? She’s into climbing too.”', 'Then excuse yourself.'],
      },
      {
        title: 'The formula',
        lines: ['Appreciate + their name + next time.', 'Short and warm beats long and awkward.'],
      },
    ],
  },
  {
    id: 'invites',
    title: 'Invitation scripts',
    blurb: 'Specific, low stakes, easy out.',
    cards: [
      {
        title: 'The specific invite',
        lines: [
          'A real day, a real thing, an easy out.',
          '“A few of us are hitting the taco truck after class Thursday — want to come?”',
        ],
      },
      {
        title: 'One-on-one',
        lines: ['“Want to grab coffee Saturday? I’ve been meaning to try that place.”'],
      },
      {
        title: 'Follow-up text',
        lines: [
          'Within 2 days.',
          '“Hey, it was good talking about the hackathon! Here’s that link.”',
        ],
      },
      {
        title: 'If they say no',
        lines: ['“No worries — another time.”', 'A no to a plan isn’t a no to you.'],
      },
    ],
  },
  {
    id: 'recovery',
    title: 'Recovery lines',
    blurb: 'For interrupting, tangents and zoning out.',
    cards: [
      { title: 'Cut someone off', lines: ['“Sorry, I cut you off — go ahead.”'] },
      {
        title: 'Went on a tangent',
        lines: ['“Wait, I went off on a tangent. You were saying about…?”'],
      },
      { title: 'Zoned out', lines: ['“Sorry, I missed that last bit. Say it again?”'] },
      { title: 'Lost a name', lines: ['“I’m sorry — tell me your name one more time?”'] },
      {
        title: 'Lost your point',
        lines: ['“It’ll come back to me.”', 'Then ask them something.'],
      },
    ],
  },
  {
    id: 'body',
    title: 'Body language',
    blurb: 'Calm signals that say “I’m listening”.',
    cards: [
      { title: 'Face them', lines: ['Turn your shoulders toward them.'] },
      { title: 'Phone away', lines: ['Out of your hand and out of sight.'] },
      {
        title: 'Eyes',
        lines: ['Eye contact most of the time while they talk.', 'Glancing away to think is fine.'],
      },
      { title: 'Nod', lines: ['Small nods and “mm” show you’re with them.'] },
      {
        title: 'Shoulders down',
        lines: ['Drop your shoulders and breathe out slowly before you walk up.'],
      },
    ],
  },
]

export function findDeck(id: string | undefined): CheatDeck | undefined {
  return CHEAT_DECKS.find((deck) => deck.id === id)
}
