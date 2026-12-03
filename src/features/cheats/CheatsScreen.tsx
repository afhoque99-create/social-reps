import { ChevronRight } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { CHEAT_DECKS, findDeck } from '../../content/cheatSheets'
import { fillName } from '../../content/microcopy'
import { useSettings } from '../../db/hooks'
import { Card } from '../../ui/Card'
import { Carousel } from '../../ui/Carousel'
import { Screen } from '../../ui/Screen'

export function CheatsScreen() {
  return (
    <Screen
      title="Cheat sheets"
      subtitle="Big cards for right before, or right in the middle of, a conversation."
      back={{ to: '/today', label: 'Today' }}
    >
      <ul className="space-y-2">
        {CHEAT_DECKS.map((deck) => (
          <li key={deck.id}>
            <Link
              to={`/cheats/${deck.id}`}
              className="tap flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 shadow-sm hover:bg-surface-2"
            >
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{deck.title}</span>
                <span className="block text-ink-muted">{deck.blurb}</span>
              </span>
              <ChevronRight aria-hidden="true" size={20} className="shrink-0 text-ink-muted" />
            </Link>
          </li>
        ))}
      </ul>
    </Screen>
  )
}

export function DeckScreen() {
  const { deckId } = useParams()
  const settings = useSettings()
  const deck = findDeck(deckId)
  const name = settings?.name ?? ''

  if (!deck) {
    return (
      <Screen title="Deck not found" back={{ to: '/cheats', label: 'Cheat sheets' }}>
        <Card>That deck doesn’t exist.</Card>
      </Screen>
    )
  }

  return (
    <Screen
      title={deck.title}
      subtitle={deck.blurb}
      back={{ to: '/cheats', label: 'Cheat sheets' }}
    >
      <Carousel
        label={deck.title}
        slides={deck.cards.map((card) => (
          <article
            key={card.title}
            className="flex min-h-[55dvh] flex-col justify-center rounded-3xl border border-line bg-surface p-6 shadow-sm"
          >
            <h2 className="text-3xl leading-tight font-bold text-accent">{card.title}</h2>
            <div className="mt-4 space-y-3">
              {card.lines.map((line) => (
                <p key={line} className="text-2xl leading-snug">
                  {fillName(line, name)}
                </p>
              ))}
            </div>
          </article>
        ))}
      />
    </Screen>
  )
}
