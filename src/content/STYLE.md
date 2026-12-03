# Content style guide

Everything under `src/content/` is original writing for Social Reps. Follow this guide for every
new or edited item, then run `npm test` (the content tests enforce the mechanics below).

## Who it's for

One person in their 20s around Richardson and Dallas, building social confidence from a low
starting point. They're smart and busy, and they lose interest fast when things are long or
preachy. Every item should be quick to read and easy to try today.

## Voice

- Warm, plain and specific, like a kind friend who's a few steps ahead. Never a guru, never a
  lecture.
- Short sentences. One idea per item. Cut every word that doesn't help.
- Local and real: classes, work, meetups, gyms, coffee shops, board games and video games, food
  trucks, Texas weather, DART, the State Fair, Tex-Mex, Mavs or Stars games, Deep Ellum, Klyde
  Warren Park. Use local flavor lightly; most items should work anywhere.
- Kind framing: awkward moments and flat chats are normal. Score attempts, not outcomes.

## Inclusive by default

- A wide mix of first names and backgrounds. Any gender in any role.
- No assumptions about drinking, dating, money, religion, family or ability. When a line says
  "grab a drink", it works for water or coffee too.
- Friendship and connection, not romance. Nothing aims at getting a date.

## Never

- Copy or closely paraphrase books, websites, talks, podcasts or scripts. Describe a book's ideas
  in your own words, by title and author only, and link out for the real thing.
- Pickup-artist tactics, negging, manipulation, "alpha" talk or status games.
- Humor that punches down. No jokes about bodies, identity, accents, disability, mental health,
  age or money. Tease choices (a bold playlist), never traits.
- Real private people, or personal details about the app's user. The user's name only ever comes
  from the `{name}` placeholder, in fields whose schema says so.
- Medical or therapy advice. Point to a professional instead.

## Mechanics

- Typographic apostrophes and quotes inside strings: ’ “ ”. No straight `'` or `"` characters.
- An em dash with spaces — like this — for a break. Use it sparingly.
- Questions end with `?`.
- Ids use the bank prefix and a zero-padded number (`topic-001`). Never renumber, change or reuse
  an id; add new items at the end.
- Tags: `months` the item suits best (1–6), the `skills` it trains, and `difficulty` from 1 (easy)
  to 3 (stretch). See `schema.ts` for the allowed values.
