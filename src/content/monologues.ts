import type { Monologue } from './schema'

export const monologues: readonly Monologue[] = [
  {
    id: 'mono-01',
    speaker: 'Marisol, a coworker, in the break room on Monday',
    text: 'Okay, my weekend was a whole project. I tried making my grandma’s pork tamales for the first time, by myself, which was bold. Six hours. Six! And when I finally opened the pot, half of them just fell apart. My roommates ate them anyway, with spoons, like tamale soup, and they were really sweet about it. I think the masa was too wet? I’m calling my grandma tonight so she can tell me what I did wrong. She’s definitely going to laugh at me first. But I’m doing a redo next Saturday. I refuse to let the masa win.',
    threads: [
      {
        thread: 'First try at her grandma’s tamales',
        followUps: [
          'What made you want to tackle tamales on your own?',
          'Which of your grandma’s recipes is next on your list?',
        ],
      },
      {
        thread: 'Six hours, then half fell apart',
        followUps: [
          'What takes the longest when you make tamales?',
          'What do you think went wrong with the masa?',
        ],
      },
      {
        thread: 'Roommates ate it as tamale soup',
        followUps: ['Okay, how was the tamale soup, honestly?'],
      },
      {
        thread: 'Calling her grandma tonight',
        followUps: ['What do you think she’ll say, once she’s done laughing?'],
      },
      {
        thread: 'Redo planned for next Saturday',
        followUps: ['What are you changing for round two?', 'Who gets the first taste this time?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 1 },
  },
  {
    id: 'mono-02',
    speaker: 'Tre, at a board-game café meetup',
    text: 'Have you played this one before? It runs long, so no pressure. I found it at a garage sale, but half the wooden pieces were missing, so I’ve been using buttons from my aunt’s sewing tin. The blue ones are sheep. Don’t ask. I usually end up being the rules guy, which I don’t mind, but I always worry I’m talking too long before anybody gets to play. My old group in college met every Thursday. That was a good group. Everybody scattered after graduation. Anyway, if tonight goes well, I might try to get something regular going here.',
    threads: [
      {
        thread: 'Found the game at a garage sale',
        followUps: [
          'What else have you found at garage sales?',
          'How did you know this one was worth grabbing?',
        ],
      },
      {
        thread: 'Buttons standing in for missing pieces',
        followUps: ['Okay, why are the blue ones sheep?', 'What do the other buttons stand for?'],
      },
      {
        thread: 'Worries he talks too long as the rules guy',
        followUps: [
          'What’s your trick for teaching a game fast?',
          'What’s the hardest game you’ve ever had to explain?',
        ],
      },
      {
        thread: 'Misses his old Thursday group',
        followUps: ['What made that Thursday group so good?', 'What did you all usually play?'],
      },
      {
        thread: 'Wants to start something regular',
        followUps: ['What would your ideal regular game night look like?'],
      },
    ],
    tags: { months: [1, 2, 6], skills: ['threading', 'follow-up', 'listening'], difficulty: 3 },
  },
  {
    id: 'mono-03',
    speaker: 'Priya, a classmate, before statistics lecture',
    text: 'Sorry, I’m still a little out of breath. I take the DART train in from Plano, and I was crocheting and totally missed my stop. Had to ride one stop past and walk back. Worth it, though, because I finally finished the border on this blanket. It’s for my nephew. He’s turning one next month, and he’s obsessed with anything yellow, so, you know, it’s very yellow. I only learned to crochet last spring from videos, and this is the biggest thing I’ve made by a lot. Next I want to try a stuffed animal. Maybe a little duck.',
    threads: [
      {
        thread: 'Crochets on the train from Plano',
        followUps: [
          'How long is your ride in from Plano?',
          'What’s it like crocheting on a moving train?',
        ],
      },
      {
        thread: 'A very yellow blanket for her nephew',
        followUps: ['How did he get so into yellow?', 'How long did the whole blanket take?'],
      },
      {
        thread: 'Taught herself last spring from videos',
        followUps: [
          'What got you into crochet last spring?',
          'What was the first thing you ever made?',
        ],
      },
      {
        thread: 'A little duck next',
        followUps: ['How different is a stuffed animal from a blanket?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 1 },
  },
  {
    id: 'mono-04',
    speaker: 'Diego, at a pickup basketball game at the rec center',
    text: 'Man, my jump shot is gone. Like, completely gone. I played point guard all four years of high school, and I haven’t really touched a ball since. Four years off. My little brother talked me into coming tonight, and he’s been laughing at me the whole time. But you know what? It feels good to sweat for something besides the walk to my car. I forgot how much I missed this. I think I’m gonna start coming every Sunday. You play here a lot? I need someone to rebound for me while I fix this disaster.',
    threads: [
      {
        thread: 'Played point guard all through high school',
        followUps: [
          'What was your high school team like?',
          'What do you miss most about running point?',
        ],
      },
      {
        thread: 'Four years without touching a ball',
        followUps: [
          'What pulled you away from playing?',
          'What’s coming back faster than you expected?',
        ],
      },
      {
        thread: 'His little brother dragged him here',
        followUps: ['So who’s winning between you and your brother tonight?'],
      },
      {
        thread: 'Missed it more than he realized',
        followUps: ['What part of playing did you miss the most?'],
      },
      {
        thread: 'Planning to come every Sunday',
        followUps: ['What’s your plan to get the jump shot back?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 1 },
  },
  {
    id: 'mono-05',
    speaker: 'Hannah, a neighbor, watering her garden',
    text: 'Don’t look at my tomatoes. Seriously, they’re a tragedy. This is my first summer growing anything, and nobody told me Texas heat just cooks tomatoes right on the vine. I water them twice a day, and they still look personally offended. But the okra? The okra is out of control. It’s taller than me now. I have so much I’ve started leaving bags of it on people’s porches like some kind of okra fairy. Do you cook at all? Please take some. I’m begging you. Next year I’m trying peppers, since apparently those actually like the heat.',
    threads: [
      {
        thread: 'First summer growing anything',
        followUps: [
          'What made you want to start a garden this year?',
          'What’s surprised you most so far?',
        ],
      },
      {
        thread: 'Tomatoes losing to the heat',
        followUps: ['What have you tried to save the tomatoes?'],
      },
      {
        thread: 'Okra taller than her',
        followUps: [
          'How do you actually like to eat okra?',
          'How much okra are we talking, roughly?',
        ],
      },
      {
        thread: 'The okra fairy of the street',
        followUps: ['How are the neighbors reacting to surprise okra?'],
      },
      { thread: 'Peppers next year', followUps: ['What kind of peppers are you thinking about?'] },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 1 },
  },
  {
    id: 'mono-06',
    speaker: 'Kenji, at a tech meetup in Richardson',
    text: 'So last weekend I did my first hackathon, the 24-hour kind. Our team built this little app that finds shady parking spots, because my car seat turns into a griddle every summer. You take a photo of a lot, and it guesses where the shade will be when you’re leaving. It barely worked at the demo. Like, it crashed twice. But we still won “most useful,” which I did not see coming. I slept fourteen hours after. The weirdest part is I didn’t know anyone on my team on Friday, and now we have a group chat that won’t stop buzzing.',
    threads: [
      {
        thread: 'First 24-hour hackathon',
        followUps: [
          'What made you sign up for your first one?',
          'What was the hardest hour of the twenty-four?',
        ],
      },
      {
        thread: 'An app that finds shady parking',
        followUps: [
          'How does it figure out where the shade will be?',
          'What would you add if you kept building it?',
        ],
      },
      {
        thread: 'Crashed twice and still won',
        followUps: [
          'What went through your head when it crashed?',
          'Why do you think the judges picked it anyway?',
        ],
      },
      {
        thread: 'Strangers on Friday, group chat now',
        followUps: [
          'What has the group chat been talking about since?',
          'What would you all build next?',
        ],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 2 },
  },
  {
    id: 'mono-07',
    speaker: 'Amara, at Toastmasters, before the meeting starts',
    text: 'So I’m giving my Ice Breaker speech next week, and I’ve rewritten it like nine times. It’s supposed to be about me, which is somehow the hardest topic in the world. Right now it’s about growing up in my parents’ restaurant in Garland. I did homework in the back booth every night, and I knew the whole menu by heart before I could spell jollof. My hands are already sweaty just talking about it. My plan is to practice in my car on my lunch break, because nobody can hear me in there. Hopefully. Wish me luck.',
    threads: [
      {
        thread: 'Ice Breaker speech next week',
        followUps: [
          'What’s your opening line right now?',
          'What changed between draft one and draft nine?',
        ],
      },
      {
        thread: 'Grew up in her parents’ restaurant',
        followUps: [
          'What was it like doing homework in the back booth?',
          'What’s the dish everybody orders there?',
        ],
      },
      {
        thread: 'Knew the menu before she could spell jollof',
        followUps: ['What’s your own favorite thing on that menu?'],
      },
      {
        thread: 'Already nervous',
        followUps: [
          'Which part of the speech makes you most nervous?',
          'What usually helps you calm down before you talk?',
        ],
      },
      {
        thread: 'Rehearsing in her car at lunch',
        followUps: ['How are the car rehearsals going?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 2 },
  },
  {
    id: 'mono-08',
    speaker: 'Darnell, a coworker, at the coffee machine',
    text: 'Don’t talk to me about fantasy football right now. I’m in a league with my college roommates, six years running, and I am dead last. Last! My kicker has scored more points than my whole bench. The worst part is the punishment. Whoever finishes last has to wear a jersey the winner picks to our reunion in March. And the winner this year is my buddy Marcus, a huge Eagles fan, so you can imagine. I’ve got three weeks to climb out. I’ve been reading waiver-wire articles on my lunch break like it’s my second job.',
    threads: [
      {
        thread: 'Six-year league with college roommates',
        followUps: [
          'How did the league get started?',
          'Who’s the most dramatic person in the league?',
        ],
      },
      {
        thread: 'Dead last this season',
        followUps: ['What went wrong with your team this year?', 'Who was your worst draft pick?'],
      },
      {
        thread: 'The jersey punishment at the reunion',
        followUps: [
          'Whose idea was the jersey punishment?',
          'What’s the worst punishment anyone’s had so far?',
        ],
      },
      {
        thread: 'Three weeks to climb out',
        followUps: ['What’s your plan to get out of last place?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 1 },
  },
  {
    id: 'mono-09',
    speaker: 'Thuy, a barista, on a slow morning at a coffee shop',
    text: 'Oof. That foam was not my finest work. I practice latte art whenever it’s slow, and today’s swan came out looking like a potato. A friendly potato, but still. There’s a latte art throwdown at a shop in Bishop Arts next month, and my manager signed me up without asking, so now I’m committed, I guess. I’ve been watching slow-motion videos of baristas pouring every night before bed. My sister says I talk about milk in my sleep now. Hearts I can do. Tulips, mostly. The swan is my final boss.',
    threads: [
      {
        thread: 'Her swan looks like a potato',
        followUps: ['What makes a swan so much harder than a heart?'],
      },
      {
        thread: 'Latte art throwdown in Bishop Arts',
        followUps: [
          'How does a latte art throwdown even work?',
          'How are you feeling about competing?',
        ],
      },
      {
        thread: 'Manager signed her up without asking',
        followUps: ['Why do you think your manager picked you?'],
      },
      {
        thread: 'Slow-motion pour videos every night',
        followUps: ['What have the slow-motion videos taught you?'],
      },
      {
        thread: 'Talks about milk in her sleep',
        followUps: ['What does your sister say you’re saying?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 2 },
  },
  {
    id: 'mono-10',
    speaker: 'Sofia, on a dog-walking shift at an animal shelter',
    text: 'This is Biscuit. She’s been here two hundred and twelve days, the longest of any dog right now, and I don’t get it. She’s the sweetest. She just gets nervous in the kennel and barks, so people walk right past her. I started volunteering here in June because I missed having a dog around, and now I come every Saturday, and Biscuit is always my first walk. I keep telling myself I can’t adopt her because my lease doesn’t allow dogs. But I’ve, um, maybe been looking at apartments that do. Just looking.',
    threads: [
      {
        thread: 'Biscuit, 212 days at the shelter',
        followUps: [
          'What’s Biscuit like once she’s out of the kennel?',
          'What do you think would help her get adopted?',
        ],
      },
      {
        thread: 'Missed having a dog around',
        followUps: ['What kind of dog did you have before?'],
      },
      {
        thread: 'Every Saturday, Biscuit first',
        followUps: ['What does a usual Saturday shift look like for you?'],
      },
      {
        thread: 'Quietly looking at dog-friendly apartments',
        followUps: [
          'So how serious is the “just looking”?',
          'What would Biscuit’s first day at your place look like?',
        ],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up', 'listening'], difficulty: 2 },
  },
  {
    id: 'mono-11',
    speaker: 'Omar, at the climbing gym, between attempts',
    text: 'See that purple route in the corner? That’s my nemesis. I’ve been working on it for three weeks. Three! There’s one move near the top where you basically jump for a hold, and every single time I chicken out at the last second. Then yesterday a twelve-year-old walked up and did it first try. Just casually. I clapped, but inside I was crying. I only started climbing in the spring, when a coworker brought a group here for her birthday. Now I’m here like four nights a week. My forearms are permanently tired. I love it.',
    threads: [
      {
        thread: 'Three weeks on the purple route',
        followUps: [
          'What’s your plan for that jump move?',
          'What goes through your head right before you bail?',
        ],
      },
      {
        thread: 'A twelve-year-old did it first try',
        followUps: ['What did the kid do differently?'],
      },
      {
        thread: 'Started at a coworker’s birthday outing',
        followUps: ['What hooked you that first night?'],
      },
      {
        thread: 'Climbs four nights a week now',
        followUps: ['What keeps pulling you back four nights a week?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 1 },
  },
  {
    id: 'mono-12',
    speaker: 'Leila, at a library book club',
    text: 'Confession before we start. I read the last chapter first. I always do. I need to know who makes it, or I can’t relax. My dad thinks it’s a crime. And between us? I didn’t love this one. Everybody online says the ending is a huge twist, but if you read it first, it’s just a guy finding out his brother lied. The middle part on the fishing boat, though, I could read that all day. It made me want to go stand on a dock somewhere. This is only my second meeting, so be gentle with my hot takes.',
    threads: [
      {
        thread: 'Always reads the last chapter first',
        followUps: [
          'When did the ending-first habit start?',
          'What’s a book where reading the ending first backfired?',
        ],
      },
      {
        thread: 'Didn’t love the big twist',
        followUps: ['What would you have done with the ending instead?'],
      },
      {
        thread: 'Loved the fishing boat chapters',
        followUps: [
          'What was it about the fishing boat part that got you?',
          'Where’s your dream dock?',
        ],
      },
      {
        thread: 'Only her second meeting',
        followUps: [
          'What made you try this book club?',
          'How does it compare to what you expected?',
        ],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 2 },
  },
  {
    id: 'mono-13',
    speaker: 'Ben, by the snacks at a tech meetup',
    text: 'Oh, this? Yeah, it’s a keyboard I built. Well, I built it, but, like, from a kit, so — that counts, I think? It took me a weekend. Two, really. The switches are the, um, the smooth ones, and I greased every single one with a tiny paintbrush, which, okay, sounds wild out loud. Point is, it’s loud. My team at work sits pretty close, and someone left a sticky note on my desk that just said “clack.” That’s it. Just “clack.” So now I’m thinking about building a quiet one for the office and keeping this one at home. Or maybe a third one. I don’t know. It’s a problem.',
    threads: [
      {
        thread: 'Built his own keyboard from a kit',
        followUps: [
          'What made you want to build one instead of buying one?',
          'What was the trickiest part of the build?',
        ],
      },
      {
        thread: 'Greased every switch with a paintbrush',
        followUps: [
          'How long did the paintbrush part take?',
          'What difference does the grease actually make?',
        ],
      },
      { thread: 'The “clack” sticky note', followUps: ['Who do you think left the “clack” note?'] },
      {
        thread: 'A quiet one for the office, maybe a third',
        followUps: [
          'What would make the office one quieter?',
          'What would a third one even be for?',
        ],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up', 'listening'], difficulty: 3 },
  },
  {
    id: 'mono-14',
    speaker: 'Rafael, a new coworker, in his first week',
    text: 'Yeah, I just moved here from El Paso, like two weeks ago. Everyone warned me about the heat, but it’s a different heat here. Back home it’s dry, so you just bake. Here you step outside and the air hugs you, and not in a nice way. I miss the mountains a lot. It’s so flat here I keep losing track of which way is north. I’m also hunting for good green chile. I’ve tried three places, and they were all fine. Just fine. My big goal this month is finding a pickup soccer game. I played every Sunday back home.',
    threads: [
      {
        thread: 'Just moved from El Paso',
        followUps: [
          'What brought you from El Paso to Dallas?',
          'What’s been the biggest surprise so far?',
        ],
      },
      {
        thread: 'Misses the mountains',
        followUps: ['Where did you like to go in the mountains back home?'],
      },
      {
        thread: 'Hunting for good green chile',
        followUps: [
          'What makes green chile great instead of just fine?',
          'What’s the best thing you’ve eaten here so far?',
        ],
      },
      {
        thread: 'Looking for Sunday pickup soccer',
        followUps: [
          'What position do you usually play?',
          'What was your Sunday group back home like?',
        ],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 1 },
  },
  {
    id: 'mono-15',
    speaker: 'Mei, at trivia night at a pizza place',
    text: 'We lost by one point. One! And it was on the sports round, which is supposed to be my job, because somehow I became the team’s sports person even though I mostly know mascots. The question was which teams play in the arena named after an airline, and I panicked and said the Cowboys. Wrong. Our team name is Les Quizerables, by the way. My coworker picked it, and I’ve made peace with it. We’ve come every Tuesday since August and never won. Not once. But second place tonight? I’m treating it like a championship.',
    threads: [
      {
        thread: 'The team’s sports person who mostly knows mascots',
        followUps: [
          'How did you end up as the sports person?',
          'Okay, what’s your best mascot fact?',
        ],
      },
      { thread: 'Lost by one point', followUps: ['Which round is your team actually great at?'] },
      {
        thread: 'Team name Les Quizerables',
        followUps: ['What other team names almost made the cut?'],
      },
      {
        thread: 'Every Tuesday since August, never won',
        followUps: [
          'What keeps you all coming back every Tuesday?',
          'How did your team come together?',
        ],
      },
      {
        thread: 'Second place feels like a championship',
        followUps: ['How are you celebrating second place?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 2 },
  },
  {
    id: 'mono-16',
    speaker: 'Kwame, after a Saturday pickup soccer game',
    text: 'Good game. I’ve been coming out here every Saturday since I moved for grad school, so, three years now? It started with like six of us, and now some weeks we get twenty-something people. One of the regulars brings a speaker and plays highlife nonstop, which I love, because it sounds like Saturdays in Accra. My dad still calls every Sunday to ask if I scored. I usually say yes, even when it’s not exactly true. Next season a few of us are trying to put together a real team for the city league, so we’ll see.',
    threads: [
      {
        thread: 'Every Saturday since grad school',
        followUps: ['What did you study in grad school?', 'How did you first find this game?'],
      },
      {
        thread: 'Grew from six people to twenty-something',
        followUps: ['How did the group grow so much?'],
      },
      {
        thread: 'Highlife sounds like Saturdays in Accra',
        followUps: [
          'What were Saturdays in Accra like?',
          'Which highlife song should I start with?',
        ],
      },
      {
        thread: 'His dad asks every Sunday if he scored',
        followUps: ['What does your dad say when you tell him you scored?'],
      },
      {
        thread: 'Building a team for the city league',
        followUps: ['What would you name the team?', 'Who are you hoping to recruit for it?'],
      },
    ],
    tags: { months: [1, 2, 6], skills: ['threading', 'follow-up'], difficulty: 2 },
  },
  {
    id: 'mono-17',
    speaker: 'Jae-won, a classmate, at the end of pottery class',
    text: 'Look at this. It’s supposed to be a mug, but it leans like it’s tired. I’ve been taking this class on Wednesday nights for six weeks, and this is the first thing that didn’t collapse on the wheel, so I’m keeping it forever. Well, actually, it’s for my best friend. She drinks tea out of a measuring cup, and I can’t watch it anymore. The glaze is supposed to come out ocean blue, but our teacher says it’s a surprise every time. That’s the best part. You put it in the kiln and just hope.',
    threads: [
      {
        thread: 'Six weeks of Wednesday pottery',
        followUps: ['What got you into pottery?', 'What’s the hardest part about the wheel?'],
      },
      {
        thread: 'First piece that didn’t collapse',
        followUps: ['What finally clicked on this one?'],
      },
      {
        thread: 'Best friend drinks tea from a measuring cup',
        followUps: ['Okay, why a measuring cup?', 'How do you think she’ll react to the mug?'],
      },
      {
        thread: 'Loves the glaze surprise',
        followUps: [
          'What are you hoping the blue looks like?',
          'What would you make next if this one turns out?',
        ],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 1 },
  },
  {
    id: 'mono-18',
    speaker: 'Tasha, on a volunteer shift at a food bank',
    text: 'You’re on cans with me? Perfect. So the trick is, you check dates first, then sort by type. Last month I found a can of peaches older than I am. I took a picture with it. We did not keep it. I started coming here after my job did a volunteer day, and I just kept signing up. Once a month now. It’s weirdly relaxing. Also, I get very competitive. The other table always sorts more pounds than us, and I want to beat them so bad. Today’s the day. I can feel it.',
    threads: [
      {
        thread: 'A can of peaches older than her',
        followUps: ['What’s the strangest thing you’ve found besides the peaches?'],
      },
      {
        thread: 'Kept coming after a work volunteer day',
        followUps: ['What made you keep signing up after that first day?'],
      },
      {
        thread: 'Sorting is weirdly relaxing',
        followUps: ['What about sorting cans feels relaxing to you?'],
      },
      {
        thread: 'Out to beat the other table',
        followUps: ['What’s our strategy to beat them?', 'How far ahead do they usually finish?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 1 },
  },
  {
    id: 'mono-19',
    speaker: 'Arjun, at Toastmasters, right after Table Topics',
    text: 'Did you see that? The question was “What’s your favorite smell?” and my brain just left. Gone. I said “rain,” and then I had to keep talking about rain for a full minute. I think I described a thunderstorm in Lubbock in way too much detail. The red light came on and I was still on the hail. I’ve only been coming for a month. My manager suggested it after I froze in a client meeting. Not my best day. But standing up there felt less scary than I expected. Next time I’m picking a smell in advance. Probably pancakes.',
    threads: [
      {
        thread: 'Blanked on “favorite smell” and said rain',
        followUps: [
          'Now that you’ve had time, what’s your real favorite smell?',
          'What went through your head in that first second?',
        ],
      },
      {
        thread: 'A thunderstorm in Lubbock',
        followUps: ['What were you doing in Lubbock?', 'How wild was that storm?'],
      },
      {
        thread: 'Joined after freezing in a client meeting',
        followUps: ['How have work meetings felt since you started coming?'],
      },
      {
        thread: 'Less scary than he expected',
        followUps: ['What made it less scary than you thought it’d be?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up', 'listening'], difficulty: 2 },
  },
  {
    id: 'mono-20',
    speaker: 'Camila, at the next table in a coffee shop',
    text: 'Sorry, I’m taking up the whole table. I have a cloud certification exam on Friday, and these flashcards have taken over my life. This is my second try. The first time I missed it by three questions, which somehow hurt worse than missing by a lot. I study here because at home my cat sits on my keyboard the second I open my laptop. If I pass, my team lead said I can move to the infrastructure team, which is what I actually want. And I promised myself one full day of doing absolutely nothing. Movies, blanket, no flashcards.',
    threads: [
      {
        thread: 'Cloud certification exam on Friday',
        followUps: [
          'Which part of the exam is giving you the most trouble?',
          'How are you feeling about Friday?',
        ],
      },
      {
        thread: 'Missed by three questions last time',
        followUps: ['What are you doing differently this round?'],
      },
      {
        thread: 'Her cat sits on her keyboard',
        followUps: ['What’s your cat’s name?', 'What else does your cat do to get attention?'],
      },
      {
        thread: 'Wants to move to the infrastructure team',
        followUps: ['What pulls you toward infrastructure?'],
      },
      {
        thread: 'A full day of nothing as a reward',
        followUps: ['What’s going in the movie lineup?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 2 },
  },
  {
    id: 'mono-21',
    speaker: 'Jamal, a neighbor, in the apartment hallway',
    text: 'Hey, sorry if you’ve been hearing me through the wall. I’m learning guitar, and right now everything I play sounds like a door creaking. I started three months ago with free videos, and my fingertips are finally getting tough, so it hurts less. The goal is to learn one song all the way through for my little sister’s graduation in May. She has no idea. It’s her favorite song, and it has this one chord change that’s just impossible for me right now. If it’s ever too loud, seriously, knock. I’ll move to the bathroom. The acoustics are great.',
    threads: [
      {
        thread: 'Three months into guitar',
        followUps: ['What made you pick up guitar?', 'How are you learning, mostly?'],
      },
      {
        thread: 'A surprise song for his sister’s graduation',
        followUps: ['What’s the song?', 'How do you think she’ll react?'],
      },
      {
        thread: 'One impossible chord change',
        followUps: ['Which chord change is giving you trouble?'],
      },
      {
        thread: 'Ready to move practice to the bathroom',
        followUps: ['How good are the bathroom acoustics, really?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 1 },
  },
  {
    id: 'mono-22',
    speaker: 'Hoa, after a yoga class at the gym',
    text: 'Please tell me I wasn’t snoring. I fell asleep in the last part, where you just lie there. My coworker dragged me here because she says I haven’t left my desk chair since August, which, rude, but fair. I didn’t think I’d like yoga. But it’s the only hour all week when nobody can message me. My phone stays in the cubby. Nobody needs anything from me for sixty whole minutes. I still have no idea what my left foot is supposed to be doing half the time. I’m coming back Thursday, though. Mostly for the nap.',
    threads: [
      { thread: 'Fell asleep at the end of class', followUps: ['What woke you up?'] },
      {
        thread: 'Her coworker dragged her here',
        followUps: ['How did your coworker finally talk you into it?'],
      },
      {
        thread: 'The only hour nobody needs anything from her',
        followUps: [
          'What’s keeping your phone so busy the rest of the week?',
          'What’s it like having a whole hour off the hook?',
        ],
      },
      { thread: 'Coming back Thursday', followUps: ['What’s bringing you back, besides the nap?'] },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up', 'listening'], difficulty: 3 },
  },
  {
    id: 'mono-23',
    speaker: 'Ethan, at a web developers meetup',
    text: 'I finished a coding bootcamp in June, and I’ve sent out, I think, eighty-four applications? I have a spreadsheet. Of course I have a spreadsheet. Mostly I hear nothing back, which is its own special kind of fun. But yesterday I got my first real interview, for a junior front-end job at a company that makes software for vet clinics. I love animals, so that feels like a sign. It’s Thursday. I’ve been practicing explaining my projects out loud to my dog, who’s a terrible interviewer. Very supportive. Asks zero questions. Which is partly why I came tonight.',
    threads: [
      {
        thread: 'Eighty-four applications and a spreadsheet',
        followUps: ['What have you learned from tracking them all?'],
      },
      {
        thread: 'First real interview on Thursday',
        followUps: [
          'How are you feeling about Thursday?',
          'Which part of the interview are you prepping hardest for?',
        ],
      },
      { thread: 'Software for vet clinics', followUps: ['What drew you to that company?'] },
      {
        thread: 'Rehearsing with his dog',
        followUps: ['What kind of dog do you have?', 'Which project do you like explaining most?'],
      },
      {
        thread: 'Came tonight partly for interview practice',
        followUps: ['What are you hoping to get out of tonight?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 2 },
  },
  {
    id: 'mono-24',
    speaker: 'Fatima, on a photo walk meetup in Deep Ellum',
    text: 'I’m shooting film today, so every picture has to count. Only twenty-four shots per roll. My old neighbor gave me this camera when she moved to Arizona. She said it was just sitting in a closet. I had no idea how to load it, so I watched a video in the parking lot right before this. The murals around here are why I picked this walk. That wall with the giant flowers? I’ve wanted to shoot it for months. The scary part is I won’t know if any of these came out until next week. It could be twenty-four pictures of my thumb.',
    threads: [
      {
        thread: 'Shooting film, twenty-four shots a roll',
        followUps: ['How does it change the way you shoot when every frame counts?'],
      },
      {
        thread: 'Camera from her old neighbor',
        followUps: ['What’s the first photo you’d send her?'],
      },
      {
        thread: 'Learned to load it in the parking lot',
        followUps: ['How did the parking-lot crash course go?'],
      },
      { thread: 'Wanted the flower mural for months', followUps: ['What is it about that mural?'] },
      {
        thread: 'Won’t see the photos until next week',
        followUps: ['Which shot are you most hoping turned out?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 2 },
  },
  {
    id: 'mono-25',
    speaker: 'Luis, a coworker, at lunch on Thursday',
    text: 'I’m out next week, by the way. My cousin and I are driving to Big Bend. Nine hours each way, in my old hatchback, which has no working radio, so we’re bringing a speaker and a list of like forty podcasts. The plan is to camp three nights and do this hike that goes along a river canyon. But the main thing I want is the stars. Apparently out there you can see the Milky Way, no light pollution. I’ve never seen it in my life. I’m a little nervous about the camping part, though. I’ve never set up a tent.',
    threads: [
      {
        thread: 'Road trip to Big Bend with his cousin',
        followUps: ['Whose idea was Big Bend?', 'What are you most excited to see on the drive?'],
      },
      { thread: 'No radio, forty podcasts', followUps: ['Which podcasts made the list?'] },
      {
        thread: 'Never seen the Milky Way',
        followUps: ['What are you picturing it’ll look like?'],
      },
      {
        thread: 'Never set up a tent',
        followUps: ['What’s your plan for the tent?', 'Which one of you is the outdoorsy one?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 1 },
  },
  {
    id: 'mono-26',
    speaker: 'Grace, at her first tabletop role-playing game night',
    text: 'This is my first time ever playing, so I made a bard. She plays the kazoo. That’s her whole weapon. There’s a doodle of her in the corner of my character sheet because I got nervous and drew instead of reading the rules. I usually freeze when I have to make stuff up on the spot, so I’m half-terrified of the role-playing part. But everybody here seems really chill. Our game master said there’s a talking goat later, and I am very excited about the goat. If tonight goes okay, I might ask if I can keep coming.',
    threads: [
      {
        thread: 'First game ever, a kazoo bard',
        followUps: ['How did you land on a kazoo?', 'What’s your bard’s name?'],
      },
      {
        thread: 'Doodled instead of reading the rules',
        followUps: ['What did you draw in the corner?'],
      },
      {
        thread: 'Nervous about making things up on the spot',
        followUps: ['What part of the role-playing feels scariest?'],
      },
      {
        thread: 'Excited about the talking goat',
        followUps: ['What would your bard ask a talking goat?'],
      },
      { thread: 'Might ask to keep coming', followUps: ['What would make you want to come back?'] },
    ],
    tags: { months: [1, 2, 6], skills: ['threading', 'follow-up', 'listening'], difficulty: 2 },
  },
  {
    id: 'mono-27',
    speaker: 'Isaiah, at a park cleanup at White Rock Lake',
    text: 'You will not believe what I just pulled out of the reeds. A bowling ball. A real one, green, with somebody’s initials on it. How does that even get here? I’ve been doing these cleanups every other month for two years, and it’s always the weirdest stuff. Last time it was a whole lawn chair. I started because I run around the lake most mornings, and the trash in the water was driving me nuts. Now I’m hooked. It’s like a treasure hunt where the treasure is garbage. I’m keeping the ball. It’s going in my garden.',
    threads: [
      {
        thread: 'Pulled a bowling ball out of the reeds',
        followUps: ['What’s your theory on how it got there?'],
      },
      {
        thread: 'Two years of cleanups',
        followUps: [
          'What keeps you signing up every other month?',
          'What’s the weirdest find besides the lawn chair?',
        ],
      },
      {
        thread: 'Runs around the lake most mornings',
        followUps: ['What’s your favorite stretch of the lake?'],
      },
      {
        thread: 'Bowling ball going in his garden',
        followUps: ['What’s the plan for it in the garden?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 2 },
  },
  {
    id: 'mono-28',
    speaker: 'Rina, sketching at a coffee shop',
    text: 'Oh, these? I draw people’s shoes. Only shoes. Faces feel too personal, but shoes tell you a lot. Those boots by the window are already in here. I’ve filled, um, three sketchbooks this year, mostly on lunch breaks. Last month someone noticed I was drawing their sneakers and asked if they could keep the page. That was a good day. My job is in billing, which is fine. It’s fine. I keep meaning to put a portfolio together for the design program at the community college, but there’s always a reason to wait one more semester. Anyway. I should finish these boots before she leaves.',
    threads: [
      {
        thread: 'Only draws shoes',
        followUps: ['Why shoes instead of faces?', 'What do shoes tell you about people?'],
      },
      {
        thread: 'Three sketchbooks this year',
        followUps: ['Which drawing from this year are you proudest of?'],
      },
      {
        thread: 'A stranger kept the sneaker page',
        followUps: ['What was it like when they asked to keep it?'],
      },
      {
        thread: 'Billing is “fine”',
        followUps: ['What would you be doing if it weren’t billing?'],
      },
      {
        thread: 'Putting off the design program portfolio',
        followUps: ['What’s been holding the portfolio back?', 'What would go in it first?'],
      },
    ],
    tags: { months: [1, 2, 6], skills: ['threading', 'follow-up', 'listening'], difficulty: 3 },
  },
  {
    id: 'mono-29',
    speaker: 'Zach, a neighbor, walking his new puppy',
    text: 'This is Waffles. He’s eleven weeks old, and so far he’s eaten a TV remote, one flip-flop and the corner of my lease. The actual paper lease. I got him from a shelter two weeks ago, and I’ve slept maybe four hours a night since. He cries at three in the morning unless I lie on the floor next to his crate, so that’s my life now. We do puppy class on Saturdays, and he’s the worst student there. I’m very proud of him anyway. Want to say hi? Fair warning, he will lick your shoes.',
    threads: [
      {
        thread: 'Eleven-week-old Waffles',
        followUps: ['How did you come up with the name Waffles?', 'What kind of mix is he?'],
      },
      {
        thread: 'Ate a remote, a flip-flop and the lease',
        followUps: [
          'What did your landlord say about the lease?',
          'What do you think he’s going after next?',
        ],
      },
      {
        thread: 'Sleeping on the floor by the crate',
        followUps: ['What’s the plan for getting him through the night?'],
      },
      {
        thread: 'Worst student in puppy class',
        followUps: ['What’s he worst at in class?', 'What’s the one trick he’s actually got down?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 1 },
  },
  {
    id: 'mono-30',
    speaker: 'Yesenia, at Toastmasters, after her turn as timer',
    text: 'I was the timer tonight, which is perfect for me, because I’m a court reporter. Basically I type everything people say in court, word for word, on this little machine with no letters on the keys. On a good day I can do about two hundred and twenty words a minute. So yes, I notice when people talk fast. I joined because I spend all day listening and never talking, and now my supervisor wants me to train new hires. That means standing up in front of people. My first speech is in two weeks. At least I’ve got the timing down.',
    threads: [
      {
        thread: 'Court reporter, 220 words a minute',
        followUps: [
          'How does a keyboard with no letters even work?',
          'What got you into court reporting?',
        ],
      },
      {
        thread: 'Listens all day, never talks',
        followUps: ['What’s it like listening all day without saying a word?'],
      },
      {
        thread: 'About to train new hires',
        followUps: ['How are you feeling about training new people?'],
      },
      {
        thread: 'First speech in two weeks',
        followUps: ['What are you thinking of talking about?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 2 },
  },
  {
    id: 'mono-31',
    speaker: 'Bilal, at a pickup cricket game in a Plano park',
    text: 'You’ve never played? Perfect. Neither had half of us. We started with four people from my office bowling at a trash can, and now it’s like thirty every Sunday morning. India, Pakistan, Australia, Sri Lanka, and one guy from Ohio who just walked over one day and never left. Best fielder we have, by far. I mostly bowl. My run-up is very dramatic and the results are very average. Stick around after and I’ll show you how to hold the bat. Oh, and there’s chai. Somebody’s mom sends a giant thermos every week.',
    threads: [
      {
        thread: 'From four coworkers and a trash can to thirty people',
        followUps: ['How did it grow from four people to thirty?'],
      },
      {
        thread: 'The guy from Ohio who never left',
        followUps: ['What’s the story with the guy from Ohio?'],
      },
      {
        thread: 'Dramatic run-up, average results',
        followUps: ['How dramatic are we talking with this run-up?'],
      },
      {
        thread: 'Offered to teach batting',
        followUps: ['What’s the first thing a total beginner should know?'],
      },
      { thread: 'Chai from somebody’s mom', followUps: ['Whose mom is the chai hero?'] },
    ],
    tags: { months: [1, 2, 6], skills: ['threading', 'follow-up'], difficulty: 2 },
  },
  {
    id: 'mono-32',
    speaker: 'Kayla, at a run club meetup on the Katy Trail',
    text: 'Full honesty, I hate mornings. Hate them. But I signed up for the Turkey Trot on Thanksgiving, so here I am at six thirty in a headlamp. It’s my first 5K ever. Three months ago I’d never run a mile, so I’m doing a run-walk plan, and it’s actually working. My goal is to run the last half mile without stopping. My neighbor and I are doing it in matching pumpkin pie costumes, so if you see two pies jogging, that’s us. Come say hi. We’ll be easy to catch.',
    threads: [
      {
        thread: 'Hates mornings, here at six thirty',
        followUps: ['What’s getting you out of bed at six thirty?'],
      },
      {
        thread: 'First 5K at the Turkey Trot',
        followUps: [
          'Why the Turkey Trot for your first one?',
          'How are you feeling about race day?',
        ],
      },
      {
        thread: 'Run-walk plan that’s working',
        followUps: [
          'How did you put the run-walk plan together?',
          'What’s your plan for that last half mile?',
        ],
      },
      {
        thread: 'Matching pumpkin pie costumes',
        followUps: ['Whose idea were the pie costumes?', 'How do you even run in a pie costume?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 1 },
  },
  {
    id: 'mono-33',
    speaker: 'Minh, a classmate, on the break in a night coding class',
    text: 'I worked retail for five years, mostly at a phone store, and this class is my first step toward something else. Every Tuesday and Thursday I come straight from my shift, so if I smell like the mall, that’s why. My big project is an app that reminds me to water my plants. I have twenty-three of them, and I’ve lost a lot along the way. It sends a text that says “Your fern is thirsty.” Small thing, but the first time it worked I just sat in my car grinning. I’m hoping to land some kind of junior job by next summer.',
    threads: [
      {
        thread: 'Five years of retail, switching careers',
        followUps: [
          'What made now the time to switch?',
          'What from retail do you think carries over?',
        ],
      },
      {
        thread: 'Straight from his shift twice a week',
        followUps: ['How do you keep your energy up for class after a shift?'],
      },
      {
        thread: 'An app for twenty-three plants',
        followUps: [
          'Which plant is the hardest to keep alive?',
          'What else do you want the app to do?',
        ],
      },
      {
        thread: 'Grinning in his car when it worked',
        followUps: ['What did it feel like the first time it worked?'],
      },
      {
        thread: 'Aiming for a junior job by next summer',
        followUps: ['What kind of junior job are you hoping for?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 2 },
  },
  {
    id: 'mono-34',
    speaker: 'Esther, after a volunteer reading hour at the library',
    text: 'I just got schooled by a seven-year-old. I was reading the dinosaur book, and I said the T. rex was the biggest dinosaur ever, and this little girl raised her hand and very politely told me I was wrong. Then she named four bigger ones. She was right, by the way. I checked. I do this reading hour every Saturday morning because I want to teach elementary school, and it’s good practice. Kids are a tough crowd. They tell you exactly when they’re bored. Next week I’m bringing a book about sharks, and I am studying first.',
    threads: [
      {
        thread: 'Corrected by a seven-year-old',
        followUps: ['Which dinosaurs did she name?', 'How did you handle it in the moment?'],
      },
      {
        thread: 'Wants to teach elementary school',
        followUps: ['What grade would you want to teach?', 'What made you want to teach?'],
      },
      {
        thread: 'Kids tell you when they’re bored',
        followUps: [
          'How can you tell when you’re losing them?',
          'What’s your trick for winning them back?',
        ],
      },
      {
        thread: 'Studying up on sharks',
        followUps: ['What’s the best shark fact you’ve found so far?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 1 },
  },
  {
    id: 'mono-35',
    speaker: 'Andre, at a video game tournament night at a friend’s apartment',
    text: 'I got knocked out in the second round, which is fine, because the guy who beat me is my roommate, and now I have to hear about it for the rest of the year. I play the little pink puff guy. Everyone laughs, but he’s way better than he looks. I’ve been playing this game since middle school, so going out early stings a little. We do these tournaments once a month, and the winner gets a cardboard crown signed by every past champion. I’ve never worn it. Not once. Next month, though. I’ve been practicing recovery moves on my lunch break.',
    threads: [
      {
        thread: 'Knocked out by his roommate',
        followUps: ['How did your roommate beat you?', 'What’s it like living with your rival?'],
      },
      {
        thread: 'Plays the little pink puff guy',
        followUps: ['Why the pink puff guy?', 'What makes him better than he looks?'],
      },
      { thread: 'The signed cardboard crown', followUps: ['Who’s worn the crown the most?'] },
      {
        thread: 'Never won, practicing for next month',
        followUps: ['What are you working on for next month?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 2 },
  },
  {
    id: 'mono-36',
    speaker: 'Ana, a neighbor, over the backyard fence',
    text: 'Oh, you hear them? Those are my chickens. Sorry about Queenie. She yells every time she lays an egg, like she wants applause. I got four of them last spring: Queenie, Noodle, Dumpling and Gertrude. Gertrude doesn’t do anything. She just stares. I didn’t grow up with animals at all, so this has been a big learning curve. Last week one of them got out, and I chased her down the alley in my slippers. If you ever want eggs, just say the word. We have way more than I can eat.',
    threads: [
      {
        thread: 'Four backyard chickens',
        followUps: ['What made you want chickens?', 'How did you pick their names?'],
      },
      {
        thread: 'Queenie yells after every egg',
        followUps: ['How loud are we talking with Queenie?'],
      },
      {
        thread: 'Gertrude just stares',
        followUps: ['What do you think Gertrude is thinking about?'],
      },
      { thread: 'Chased a chicken down the alley', followUps: ['How did you finally catch her?'] },
      {
        thread: 'More eggs than she can eat',
        followUps: ['What do you do with all the extra eggs?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 1 },
  },
  {
    id: 'mono-37',
    speaker: 'Thiago, at a language exchange meetup',
    text: 'So I’ve been in Texas four months, from São Paulo, and my English was fine before I got here. Then everyone started saying “fixin’ to.” What is fixin’ to? I thought someone was going to repair something. Now I collect these phrases in my notes app. I have, like, thirty. “Bless your heart” was my favorite, until a coworker told me I was using it wrong. I come here to practice, but also, honestly, I want to know people outside of work. Tonight I’m helping someone with Portuguese, and she’s already better at tongue twisters than me.',
    threads: [
      {
        thread: 'Four months in Texas, from São Paulo',
        followUps: [
          'What’s surprised you most about Texas?',
          'What do you miss most from São Paulo?',
        ],
      },
      {
        thread: 'Collects Texas phrases in his notes app',
        followUps: [
          'What’s the most confusing phrase on the list?',
          'Which one is your favorite right now?',
        ],
      },
      {
        thread: 'Using “bless your heart” wrong',
        followUps: ['How were you using “bless your heart”?'],
      },
      {
        thread: 'Wants to know people outside work',
        followUps: [
          'What do you like to do on weekends?',
          'What else have you tried for meeting people here?',
        ],
      },
      {
        thread: 'Teaching Portuguese tonight',
        followUps: ['What’s the hardest part of Portuguese for English speakers?'],
      },
    ],
    tags: { months: [1, 2, 6], skills: ['threading', 'follow-up', 'listening'], difficulty: 2 },
  },
  {
    id: 'mono-38',
    speaker: 'Nadia, a coworker, on Friday morning',
    text: 'Okay, you have to see this jacket. I found it at a thrift store Saturday. It’s from the eighties, giant shoulder pads, which I fully support. But here’s the best part. There was a note in the pocket. It just says, “Bring the cassette. Tell no one.” That’s it! Who wrote that? What was on the cassette? I’ve been thinking about it all week. I go thrifting pretty much every Saturday morning. It’s my reset after the work week. Usually I just find mugs. This is the most exciting thing that’s ever happened to me in a thrift store.',
    threads: [
      {
        thread: 'Eighties jacket with giant shoulder pads',
        followUps: ['Where are you wearing it first?'],
      },
      {
        thread: 'Mystery note in the pocket',
        followUps: [
          'What’s your best theory about the cassette?',
          'What are you going to do with the note?',
        ],
      },
      {
        thread: 'Thrifting is her Saturday reset',
        followUps: [
          'What makes thrifting feel like a reset?',
          'Which thrift store is your favorite around here?',
        ],
      },
      { thread: 'Usually just finds mugs', followUps: ['What’s the best mug you’ve found?'] },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 2 },
  },
  {
    id: 'mono-39',
    speaker: 'Imani, in the weight room at the gym, between sets',
    text: 'Hey, are you using this bench? I’ll be quick. I started lifting about two months ago, and I’m learning everything from videos, so if my form looks weird, tell me. I’d rather know. Also, my whole playlist is show tunes, which surprises people. Nothing gets me through a heavy set like a big dramatic musical number. I used to only do the treadmill, but I got bored and wanted something that felt more like a puzzle, and lifting is exactly that. In two weeks I’m doing my first real deadlift session with a coach.',
    threads: [
      {
        thread: 'Two months into lifting, learning from videos',
        followUps: ['What got you into lifting?', 'Who do you like learning from online?'],
      },
      {
        thread: 'Her lifting playlist is all show tunes',
        followUps: ['Which show tune is best for a heavy set?'],
      },
      {
        thread: 'Lifting feels like a puzzle',
        followUps: ['What part of lifting feels like a puzzle to you?'],
      },
      {
        thread: 'First deadlift session with a coach',
        followUps: [
          'How did you find the coach?',
          'What are you hoping to learn from the session?',
        ],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 2 },
  },
  {
    id: 'mono-40',
    speaker: 'Raj, after his lightning talk at a tech meetup',
    text: 'Thanks for sitting through my dishwasher talk. I know “I 3D printed a dishwasher part” isn’t the flashiest topic, but I’m weirdly proud of it. The little wheel on the rack broke, and the replacement was backordered for two months. So I measured it, designed a new one on my laptop and printed it in about forty minutes. Now my neighbors bring me broken stuff. A lamp knob. A stroller clip. A chess piece. I’m the unofficial building repair guy now. I’ve never been so popular. Next up is a mount for my bike light.',
    threads: [
      {
        thread: 'Printed his own dishwasher wheel',
        followUps: [
          'How did you figure out the measurements?',
          'How long did the design part take?',
        ],
      },
      {
        thread: 'Neighbors bring him broken stuff',
        followUps: [
          'What’s the strangest thing someone’s brought you?',
          'Which repair was the hardest so far?',
        ],
      },
      { thread: 'Weirdly proud of it', followUps: ['What part are you proudest of?'] },
      { thread: 'Bike light mount next', followUps: ['Where do you usually ride?'] },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 2 },
  },
  {
    id: 'mono-41',
    speaker: 'Lupe, a regular at a coffee shop, typing fast',
    text: 'Ignore the typing. I’m, um, trying to write a novel this month. Fifty thousand words in thirty days, and I’m at, like, eleven thousand? On day twelve? So the math isn’t great. It’s about a girl who runs a taco truck that travels through time, and every stop is a different decade of Dallas, so I’ve spent, like, more time reading about old Dallas than writing. Which is a problem. Anyway, I come here every night after work, because if I stay home I start cleaning the bathroom instead. My mom keeps asking when she can read it. Never. Well, maybe when it’s done.',
    threads: [
      {
        thread: 'Fifty thousand words this month',
        followUps: [
          'How did you end up taking on fifty thousand words?',
          'What’s the plan to catch up?',
        ],
      },
      {
        thread: 'A time-traveling taco truck',
        followUps: [
          'Which decade of Dallas is your favorite stop?',
          'Where did the idea come from?',
        ],
      },
      {
        thread: 'Lost in research about old Dallas',
        followUps: ['What’s the coolest thing you’ve learned about old Dallas?'],
      },
      {
        thread: 'Cleans instead of writing at home',
        followUps: ['What is it about this place that helps you write?'],
      },
      {
        thread: 'Not letting her mom read it yet',
        followUps: ['Who would you let read it first?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up', 'listening'], difficulty: 3 },
  },
  {
    id: 'mono-42',
    speaker: 'Tomás, at a pickup ultimate frisbee game',
    text: 'I’m so new at this. My coworker has been bugging me to come since spring, and I finally said yes just so he’d stop. And now I get it. There are no refs, so you call your own fouls, and everybody is weirdly polite about it. Somebody apologized to me for standing too close. Too close! My throws are the problem. I can do the normal backhand, but every time I try the sideways flick, it goes straight into the ground. Like it’s scared. After the game we all go get kolaches, which is at least half the reason I came.',
    threads: [
      {
        thread: 'His coworker bugged him since spring',
        followUps: ['What finally got you to say yes?'],
      },
      {
        thread: 'No refs, everyone calls their own fouls',
        followUps: [
          'What’s it like playing with no refs?',
          'What’s the most polite call you’ve seen?',
        ],
      },
      { thread: 'His flick goes into the ground', followUps: ['What’s the trick to the flick?'] },
      {
        thread: 'Kolaches after the game',
        followUps: ['Where’s the after-game kolache spot?', 'What’s your kolache order?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 1 },
  },
  {
    id: 'mono-43',
    speaker: 'Aisha, ushering at a community theater',
    text: 'This is my eleventh time seeing this show. I usher here on weekends, so I get to watch from the back, and at this point I could do the whole second act by myself. I mouth along. I can’t help it. The actor who plays the landlord changes one line every show just to mess with the cast, and I keep a list of all his versions. Auditions for the spring show are in January. I keep picking up the flyer and putting it back down. I did theater in high school. That was a while ago. Anyway, grab a seat. It starts in five.',
    threads: [
      {
        thread: 'Eleventh time seeing the show',
        followUps: ['What keeps it fun the eleventh time?', 'What’s your favorite scene by now?'],
      },
      {
        thread: 'Keeps a list of the landlord’s line changes',
        followUps: ['What’s the best version of the line so far?'],
      },
      {
        thread: 'Picks up the audition flyer, puts it back',
        followUps: [
          'What would it take to keep the flyer this time?',
          'What part would you want to try for?',
        ],
      },
      {
        thread: 'Did theater in high school',
        followUps: [
          'What was your favorite role back then?',
          'What do you miss most about being on stage?',
        ],
      },
    ],
    tags: { months: [1, 2, 6], skills: ['threading', 'follow-up', 'listening'], difficulty: 3 },
  },
  {
    id: 'mono-44',
    speaker: 'Kai, at a jigsaw puzzle competition at a community center',
    text: 'Yes, competitive jigsaw puzzling is real, and yes, I take it very seriously. Teams of two, five hundred pieces, ninety minutes. My teammate is my upstairs neighbor. We met because I heard an entire puzzle hit her floor, right above my head. Our best time is fifty-two minutes. We do edges first, then sort by color, and we have one rule: no talking during the sky. Skies are the worst. There’s a bigger competition in Austin this spring, and we’re thinking about going. My friends think it’s hilarious. Fair. It’s still the most fun I have all month.',
    threads: [
      {
        thread: 'Competitive jigsaw puzzling',
        followUps: ['How did you get into competitive puzzling?'],
      },
      {
        thread: 'Met the teammate when her pieces hit the floor',
        followUps: [
          'What happened after you heard the pieces drop?',
          'How did you two end up as a team?',
        ],
      },
      {
        thread: 'No talking during the sky',
        followUps: ['What makes skies the worst?', 'What other rules do you two have?'],
      },
      {
        thread: 'Maybe Austin this spring',
        followUps: ['What would you need to do to get ready for Austin?'],
      },
      {
        thread: 'The most fun all month',
        followUps: ['What’s the best part of a puzzle night for you?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 2 },
  },
  {
    id: 'mono-45',
    speaker: 'Quinn, a classmate, after watercolor class',
    text: 'I’ve been painting the sky over the parking lot behind my apartment. Every evening, same spot, around sunset. Thirty-one paintings so far. Texas sunsets are ridiculous, in the best way. Back in Oregon it was mostly gray, so my first week here I kept pulling over to take pictures. I gave one to a coworker who’s moving away, and she teared up, which made me tear up. Our teacher wants each of us to show one piece at the student show in December. I keep saying I’ll pick one. I haven’t. They all feel a little unfinished.',
    threads: [
      {
        thread: 'Painting the same sunset spot every evening',
        followUps: [
          'What made you pick the parking lot view?',
          'What changes most from one evening to the next?',
        ],
      },
      {
        thread: 'Moved from gray Oregon',
        followUps: ['What brought you from Oregon to Texas?', 'What else feels different here?'],
      },
      {
        thread: 'Gave a painting to a coworker who’s leaving',
        followUps: ['Which painting did you give her?'],
      },
      {
        thread: 'Can’t pick one for the student show',
        followUps: [
          'What would make a painting feel done enough to show?',
          'If you had to pick one right now, which would it be?',
        ],
      },
    ],
    tags: { months: [1, 2, 6], skills: ['threading', 'follow-up', 'listening'], difficulty: 3 },
  },
  {
    id: 'mono-46',
    speaker: 'Brianna, a coworker, before the Monday stand-up',
    text: 'I did nothing this weekend except watch a baking competition show. Two full seasons. The one where they bake in a tent and everyone stays super polite, even when their cake is literally sliding off the table. Nobody yells. The harshest thing anyone says is “a bit underbaked.” It’s like a warm bath for your brain. The problem is, now I narrate my own life in the judges’ voices. I made toast this morning and said “lovely color” out loud. Alone. In my kitchen. I might try one of the recipes this weekend. Probably the easiest one. Probably badly.',
    threads: [
      {
        thread: 'Binged two seasons of a baking show',
        followUps: ['Who was your favorite baker?', 'What’s the wildest bake you watched?'],
      },
      {
        thread: 'Loves that nobody is mean',
        followUps: ['What is it about the polite vibe that gets you?'],
      },
      {
        thread: 'Narrates life in the judges’ voices',
        followUps: ['What else have you judged out loud this week?'],
      },
      { thread: 'Might try a recipe this weekend', followUps: ['Which recipe are you eyeing?'] },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 1 },
  },
  {
    id: 'mono-47',
    speaker: 'Hiroshi, a neighbor, with a telescope in his driveway',
    text: 'Hey! Want to see Saturn? Seriously, come look. You can see the rings. Everybody says it looks fake, like a sticker. I got this telescope secondhand from a retired science teacher, and she threw in a box of star charts with her notes in the margins. I’m terrible with the charts, though. I mostly use an app. The light pollution around here is rough, so once a month a few of us from an astronomy club drive out west of Fort Worth, where it’s darker. Next trip is in two weeks. If you ever want to come, there’s always room.',
    threads: [
      {
        thread: 'Saturn looks fake, like a sticker',
        followUps: ['What was it like the first time you saw Saturn?'],
      },
      {
        thread: 'Telescope from a retired science teacher',
        followUps: ['What’s the best note you’ve found in her margins?'],
      },
      {
        thread: 'Monthly dark-sky drives with the club',
        followUps: [
          'What’s the coolest thing you’ve seen out there?',
          'How did you find the astronomy club?',
        ],
      },
      {
        thread: 'Open invite to the next trip',
        followUps: ['What should a first-timer bring on a dark-sky trip?'],
      },
    ],
    tags: { months: [1, 2, 6], skills: ['threading', 'follow-up'], difficulty: 2 },
  },
  {
    id: 'mono-48',
    speaker: 'Simone, at Toastmasters, after her humorous speech',
    text: 'Thank you! I was so nervous I forgot my second joke, so if anything didn’t make sense, that’s why. The speech is all true, by the way. My uncle really does have a parrot named Captain who only talks when someone’s on the phone. He’s forty years old, which apparently is normal for parrots. He does a perfect impression of the microwave. I practiced it in front of my cat, who walked out halfway through, so you all were a much better audience. There’s a humorous speech contest next month, and my mentor thinks I should enter. I’m… considering it.',
    threads: [
      { thread: 'Forgot her second joke', followUps: ['What was the joke you forgot?'] },
      {
        thread: 'Her uncle’s parrot only talks during phone calls',
        followUps: [
          'What does Captain say when someone’s on the phone?',
          'What else can Captain imitate?',
        ],
      },
      {
        thread: 'Her cat walked out of rehearsal',
        followUps: ['At what point did your cat walk out?'],
      },
      {
        thread: 'Considering the speech contest',
        followUps: [
          'What’s making you hesitate on the contest?',
          'What would you talk about if you entered?',
        ],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 2 },
  },
  {
    id: 'mono-49',
    speaker: 'Mateo, on a volunteer home-building day',
    text: 'Before today I had never touched a nail gun, and now I’ve framed half a wall. Half! The crew lead showed me once and then just handed it over, which was terrifying and also pretty amazing. My dad was a carpenter in Monterrey, and when I was a kid I never paid attention when he tried to teach me stuff. I sent him a video of this wall at lunch, and he called me right away, which he never does. He had notes. Lots of notes. I’m signing up for the next build in March. Maybe I’ll finally learn to measure twice.',
    threads: [
      {
        thread: 'First time with a nail gun',
        followUps: ['What was it like when they just handed it to you?'],
      },
      { thread: 'Framed half a wall', followUps: ['What’s the trickiest part of framing a wall?'] },
      {
        thread: 'His dad was a carpenter in Monterrey',
        followUps: ['What kinds of things did your dad build?'],
      },
      {
        thread: 'His dad called right away, which he never does',
        followUps: ['What did he say about the wall?', 'What was it like getting that call?'],
      },
      {
        thread: 'Signing up for the March build',
        followUps: ['What do you want to learn on the next build?'],
      },
    ],
    tags: { months: [1, 2, 6], skills: ['threading', 'follow-up', 'listening'], difficulty: 3 },
  },
  {
    id: 'mono-50',
    speaker: 'Deshawn, sharing a table at a busy coffee shop',
    text: 'So, I, uh, I DJ. Kind of. I mean, I’ve been teaching myself on this little controller for about a year, mostly in my bedroom, and my friend asked me to play her backyard party next weekend. Like, an actual party, with people. Which is great. It’s great. I’ve got the playlist, sort of. It’s three hours of old-school R&B and some Afrobeats, and I keep changing the order, like, every night. The part I’m worried about is the transitions, when one song fades into the next. If I mess one up, everybody hears it. Anyway. I’m probably overthinking it. Probably.',
    threads: [
      {
        thread: 'Self-taught DJ for a year',
        followUps: ['How did you get into DJing?', 'What was the first mix you were proud of?'],
      },
      {
        thread: 'First real gig at a backyard party',
        followUps: ['How did your friend end up asking you?'],
      },
      {
        thread: 'Three hours of R&B and Afrobeats',
        followUps: ['What song are you saving for the peak of the night?'],
      },
      {
        thread: 'Worried about the transitions',
        followUps: [
          'What would help you feel ready for the transitions?',
          'What happens if one goes a little sideways?',
        ],
      },
      { thread: 'Keeps reordering the playlist', followUps: ['What keeps changing in the order?'] },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up', 'listening'], difficulty: 3 },
  },
  {
    id: 'mono-51',
    speaker: 'Anjali, after an adult swim lesson at the rec center pool',
    text: 'I’m twenty-six, and today I floated on my back for the first time. On my own, without the instructor holding me up. I almost screamed. I never learned as a kid. It just never happened, and after a while it felt too late and kind of embarrassing to bring up. But my friends planned a beach trip to Galveston in June, and I didn’t want to sit on the sand all day. There are five of us in this class, all adults, and we cheer for each other like it’s the Olympics. Next week is treading water. Gulp.',
    threads: [
      {
        thread: 'Floated on her own for the first time',
        followUps: ['What did it feel like when you realized you were floating?'],
      },
      { thread: 'Never learned as a kid', followUps: ['What made you decide to go for it now?'] },
      {
        thread: 'Beach trip to Galveston in June',
        followUps: ['What are you most looking forward to in Galveston?'],
      },
      {
        thread: 'Five adults cheering like the Olympics',
        followUps: ['What’s the rest of the class like?'],
      },
      {
        thread: 'Nervous about treading water',
        followUps: ['How are you feeling about treading water next week?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up', 'listening'], difficulty: 2 },
  },
  {
    id: 'mono-52',
    speaker: 'Wes, on a hiking meetup at Cedar Ridge Preserve',
    text: 'Hold up, hear that? That’s a Carolina wren. Sorry, I’m that guy now. I got into birding this summer because of an app that names birds from their songs. It’s like a cheat code. And now I can’t turn it off. I stop every ten feet. Last month I finally saw a painted bunting, which looks like somebody colored a bird in with markers. Blue, red, green, all of it. I actually yelled. My goal is a hundred species this year, and I’m at eighty-seven. You all go ahead, though. I’ll catch up.',
    threads: [
      {
        thread: 'Got into birding through a song app',
        followUps: [
          'What made you download the bird app?',
          'What was the first bird it named for you?',
        ],
      },
      {
        thread: 'Stops every ten feet now',
        followUps: ['Which bird would make you stop the whole hike?'],
      },
      {
        thread: 'Saw a painted bunting and yelled',
        followUps: [
          'Where did you spot the painted bunting?',
          'How did people around you react to the yell?',
        ],
      },
      {
        thread: 'Eighty-seven of a hundred species',
        followUps: ['Which birds are still on your list?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 2 },
  },
  {
    id: 'mono-53',
    speaker: 'Noor, at an open-source meetup at a coworking space',
    text: 'I had my first pull request merged into an open-source project last night. It was a typo fix. In the docs. One word. So, you know, not a big deal. But the maintainer wrote “thanks, nice catch,” and I read that maybe fifteen times. I almost didn’t submit it. I kept thinking someone would say it was pointless. I’ve used that library at work for a year, so it felt good to finally give something back. Now I’m looking at one of their beginner issues, a real bug this time. It’s probably too hard. I’ll probably try it anyway.',
    threads: [
      {
        thread: 'First merged pull request, one word',
        followUps: ['How did you spot the typo?', 'What did it feel like to see it merged?'],
      },
      {
        thread: 'Read the “nice catch” comment fifteen times',
        followUps: ['What made that comment land so well?'],
      },
      { thread: 'Almost didn’t submit it', followUps: ['What got you to hit submit anyway?'] },
      {
        thread: 'Eyeing a real bug next',
        followUps: [
          'What’s the bug you’re looking at?',
          'What would help you feel ready to try it?',
        ],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up', 'listening'], difficulty: 3 },
  },
  {
    id: 'mono-54',
    speaker: 'Riley, a neighbor, the week after an ice storm',
    text: 'That ice storm was something, huh? Our power was out for two days, and I had exactly one candle, and it smelled like pumpkin. So I knocked on the door across the hall, which I’d honestly never done, even after a year here. She had a camping lantern and a deck of cards, and by the second night there were six of us in her living room playing spades and eating everything in our freezers before it went bad. It was kind of the best weekend I’ve had in a while. I’ve been thinking we should do a card night on purpose sometime.',
    threads: [
      {
        thread: 'Two days without power, one pumpkin candle',
        followUps: ['How did you pass the time before you knocked?'],
      },
      {
        thread: 'First knock on that door in a year',
        followUps: [
          'What made you finally knock?',
          'What’s she like, the neighbor with the lantern?',
        ],
      },
      {
        thread: 'Six neighbors, spades and freezer food',
        followUps: [
          'Who turned out to be the spades shark?',
          'What was the best thing that came out of a freezer?',
        ],
      },
      {
        thread: 'Best weekend in a while',
        followUps: ['What made it feel like the best weekend in a while?'],
      },
      {
        thread: 'Wants a card night on purpose',
        followUps: ['When should the first official card night be?'],
      },
    ],
    tags: { months: [1, 2, 6], skills: ['threading', 'follow-up', 'listening'], difficulty: 3 },
  },
  {
    id: 'mono-55',
    speaker: 'Gabe, at a pickup sand volleyball game',
    text: 'Welcome to the lava pit. In July the sand gets so hot you can’t stand still, so we all do this little dance between points. You’ll see. I started playing out here three summers ago because somebody yelled that they needed a sixth, and I was just walking by. That was it. I’ve barely missed a Wednesday since. I’m a terrible hitter, but I dig everything. Diving is my entire personality now. Our group is doing a little tournament this fall, with shirts. I designed the shirt. It has a flaming volleyball on it. Very tasteful.',
    threads: [
      {
        thread: 'The sand gets lava-hot',
        followUps: ['What’s the hottest day you’ve played through?'],
      },
      {
        thread: 'Joined when someone needed a sixth',
        followUps: ['What made you say yes when you were just walking by?'],
      },
      {
        thread: 'Terrible hitter, digs everything',
        followUps: ['What’s your secret for getting to everything?'],
      },
      {
        thread: 'Designed the flaming volleyball shirt',
        followUps: [
          'How did you end up designing the shirt?',
          'What’s the tournament going to be like?',
        ],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 1 },
  },
  {
    id: 'mono-56',
    speaker: 'Yusuf, a coworker, in the office kitchen',
    text: 'Want to try some? It’s my own hot sauce. This batch is mango habanero. I’ve been making it in my apartment since college, and my whole building can smell it when I do. One time I chopped ghost peppers without gloves and then rubbed my eye. I will never forget that afternoon. I bring bottles to work and make everyone rate it from one to ten. Somebody gave me a four once. I still think about it. Someday I want a little stand at a farmers market. I’ve already drawn the label. It’s a cat breathing fire.',
    threads: [
      {
        thread: 'Makes his own hot sauce',
        followUps: ['How did you get into making hot sauce?', 'What’s your favorite batch so far?'],
      },
      {
        thread: 'The ghost pepper afternoon',
        followUps: ['What did you change after the ghost pepper day?'],
      },
      {
        thread: 'Still thinks about the four out of ten',
        followUps: ['What do you think the four-out-of-ten person didn’t like?'],
      },
      {
        thread: 'Dreams of a farmers market stand',
        followUps: ['What would you sell at your stand?', 'Why a cat breathing fire?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 2 },
  },
  {
    id: 'mono-57',
    speaker: 'Lena, at a card game draft night at a game store',
    text: 'Okay so, you know how in a draft you open a pack, take one card, and pass the rest? So my first pick was this, um, this squirrel card, which nobody ever takes, and then I just kept getting squirrels, like the whole table was passing me squirrels, so I went with it. Squirrel deck. I won three rounds. With squirrels! My friend who brought me has played for, like, ten years, and she lost in the first round, which, I mean, I feel bad. Kind of. I only started in August. Wait, what was I saying? Oh, right. I’m in the final. In ten minutes.',
    threads: [
      {
        thread: 'Went all in on squirrels',
        followUps: [
          'Okay, how does a squirrel deck actually win?',
          'When did you decide to commit to squirrels?',
        ],
      },
      { thread: 'Only started in August', followUps: ['What got you into the game in August?'] },
      {
        thread: 'Her ten-year veteran friend went out first',
        followUps: ['How did your friend take it?'],
      },
      {
        thread: 'In the final in ten minutes',
        followUps: ['How are you feeling about the final?', 'Who are you up against?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up', 'listening'], difficulty: 3 },
  },
  {
    id: 'mono-58',
    speaker: 'Jordan, on the DART platform after a Mavs game',
    text: 'That was my first live game ever, and it went to overtime. Overtime! I’ve watched on TV my whole life, but in person it’s so loud you can feel it in your chest. A coworker gave me the ticket because her friend bailed last minute, so I got super lucky. The best part wasn’t even the game. The man next to me had a homemade sign with a pun on it that took me, like, a full quarter to get. And when I finally got it, I laughed out loud by myself. I have work at eight tomorrow. Totally worth it.',
    threads: [
      {
        thread: 'First live game, and it went to overtime',
        followUps: [
          'What was the loudest moment of the night?',
          'How was overtime in person compared to TV?',
        ],
      },
      { thread: 'A coworker’s spare ticket', followUps: ['How did you find out you were going?'] },
      {
        thread: 'A sign pun that took a quarter to get',
        followUps: ['Okay, what did the sign say?'],
      },
      {
        thread: 'Work at eight, still worth it',
        followUps: ['So what’s the job that starts at eight?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 2 },
  },
  {
    id: 'mono-59',
    speaker: 'Alejandra, at a volunteer tech-help hour at a senior center',
    text: 'I just taught Mr. Okafor how to video call his grandkids, and he was so happy he hugged me. Then he immediately asked how to send them memes. So now he sends memes. That was forty minutes ago, and he’s sent eleven. I do this help hour every other Tuesday. It started because I set up my grandpa’s phone in Puebla over a video call, which was total chaos, so I figured I had practice. My favorite part is when someone figures it out themselves and you see their face change. Next week I’m teaching a group how to spot scam texts.',
    threads: [
      {
        thread: 'Mr. Okafor’s first video call',
        followUps: ['What was it like when the call connected?'],
      },
      { thread: 'Eleven memes in forty minutes', followUps: ['What kind of memes is he sending?'] },
      {
        thread: 'Practiced on her grandpa in Puebla',
        followUps: [
          'What was the most chaotic part of setting up his phone?',
          'How’s your grandpa doing with his phone now?',
        ],
      },
      {
        thread: 'Loves seeing someone figure it out',
        followUps: ['What’s been your favorite “I got it” moment?'],
      },
      {
        thread: 'Teaching scam-text spotting next week',
        followUps: ['How do you teach someone to spot a scam text?'],
      },
    ],
    tags: { months: [1, 2, 6], skills: ['threading', 'follow-up', 'listening'], difficulty: 2 },
  },
  {
    id: 'mono-60',
    speaker: 'Tobi, in line at a food truck at Klyde Warren Park',
    text: 'First time at this truck? Me too, but I’ve heard things. I’m on a mission to try every taco truck I can find, and I keep a ranking in my notes app. This one would be number thirty-four. The current champion is a truck parked outside a tire shop in Oak Cliff. It doesn’t even have a name, just a hand-painted sign that says tacos. My friends think the list is too much, but guess who they text when they need a recommendation? I judge the tortilla first. If the tortilla’s sad, the whole taco is sad.',
    threads: [
      {
        thread: 'Ranking every taco truck, this is number thirty-four',
        followUps: ['What made you start the taco ranking?', 'What’s in your top three?'],
      },
      {
        thread: 'The champion outside a tire shop',
        followUps: ['What does the tire shop truck do that nobody else does?'],
      },
      {
        thread: 'Friends text him for recommendations',
        followUps: ['What’s the best recommendation you’ve given someone?'],
      },
      {
        thread: 'Judges the tortilla first',
        followUps: ['What makes a tortilla sad?', 'What do you judge after the tortilla?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 1 },
  },
  {
    id: 'mono-61',
    speaker: 'Ximena, a classmate, packing up after Friday lab',
    text: 'Are you doing anything this weekend? I’m going to the State Fair for the first time ever. I know, I grew up in Arlington, how have I never been? My cousins are taking me, and they made an actual plan. We’re trying everything on this fried food list they printed out. Fried pickles, fried cheesecake, and something called fried butter, which scares me. And I need a picture with Big Tex, obviously. My only rule is no rides after the food. I learned that one on a school trip to a theme park.',
    threads: [
      {
        thread: 'First State Fair ever, despite growing up in Arlington',
        followUps: ['How have you never gone, growing up that close?'],
      },
      {
        thread: 'Her cousins printed a fried food list',
        followUps: ['What on the list are you most excited about?', 'Which cousin made the list?'],
      },
      {
        thread: 'Scared of fried butter',
        followUps: ['What do you think fried butter even tastes like?'],
      },
      {
        thread: 'A picture with Big Tex',
        followUps: ['What’s your pose for the Big Tex picture?'],
      },
      {
        thread: 'No rides after the food',
        followUps: ['Okay, what happened on that school trip?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 1 },
  },
  {
    id: 'mono-62',
    speaker: 'Duc, at a Lego fan meetup',
    text: 'So this is Reunion Tower. Well, it will be. Right now it’s mostly the ball part, and the ball is, um, really hard, because the pieces are all square, right? So making something round is, like, you kind of fake it with a bunch of tiny pieces at angles. I’ve been working on it since, uh, March? April. Something like that. The plan is the whole Dallas skyline for a library display in the spring, but my coffee table is gone. My roommate eats dinner standing up now. He says he’s fine with it. Mostly. Oh, and the lights inside actually work. Watch.',
    threads: [
      {
        thread: 'Building Reunion Tower in Lego',
        followUps: [
          'How do you even plan a round ball with square pieces?',
          'Why start with Reunion Tower?',
        ],
      },
      {
        thread: 'Working on it since March or April',
        followUps: ['How many hours do you think are in it so far?'],
      },
      {
        thread: 'The whole skyline for a library display',
        followUps: ['Which building are you dreading the most?', 'When does the display go up?'],
      },
      {
        thread: 'His roommate eats standing up now',
        followUps: ['How does your roommate really feel about losing the coffee table?'],
      },
      {
        thread: 'The lights actually work',
        followUps: ['How did you get lights working inside it?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up', 'listening'], difficulty: 3 },
  },
  {
    id: 'mono-63',
    speaker: 'Rowan, at Toastmasters, holding the Ah-Counter clicker',
    text: 'I’m the Ah-Counter tonight, so I’m the one with the clicker, counting every “um.” Don’t worry, it’s nothing personal. In my first speech here, two years ago, I had twenty-two of them. I framed the slip. I joined because I’m a ranger at a nature preserve, and I lead tours for school groups, and the kids kept asking questions I’d freeze on. Mostly about snakes. Kids love snakes. Now I can talk about a rat snake for five minutes without blinking. This spring I’m leading my first night hike for adults, which somehow scares me more. Adults ask follow-up questions.',
    threads: [
      {
        thread: 'Framed the slip with twenty-two ums',
        followUps: ['What made you frame it?', 'Where’s your count these days?'],
      },
      {
        thread: 'A ranger leading school tours',
        followUps: [
          'What’s the best question a kid has asked you?',
          'What does a normal day as a ranger look like?',
        ],
      },
      { thread: 'Kids love snakes', followUps: ['What’s your favorite snake fact?'] },
      {
        thread: 'First night hike for adults this spring',
        followUps: [
          'What do you show people on a night hike?',
          'What makes adults scarier than kids?',
        ],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 2 },
  },
  {
    id: 'mono-64',
    speaker: 'Kezia, a classmate, after Japanese class',
    text: 'I just understood my first joke in Japanese! It was in a manga, a pun about a cat, and I laughed out loud in the library like a total weirdo. That’s two years of flashcards for one cat pun. Worth it. My app streak is at three hundred and eight days, and at this point I’m more scared of breaking the streak than of the final. My study buddy and I are planning a trip to Osaka after graduation. I want to order everything at a food stall without pointing. That’s the dream. No pointing.',
    threads: [
      {
        thread: 'Understood her first joke in Japanese',
        followUps: ['Okay, what was the cat pun?', 'What got you into learning Japanese?'],
      },
      {
        thread: 'A 308-day app streak',
        followUps: [
          'What’s your trick for keeping the streak alive?',
          'What’s the closest you’ve come to breaking it?',
        ],
      },
      {
        thread: 'Osaka trip with her study buddy',
        followUps: ['What’s the first thing you want to eat in Osaka?'],
      },
      {
        thread: 'Dreams of ordering without pointing',
        followUps: ['What are you practicing so you can order without pointing?'],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 1 },
  },
  {
    id: 'mono-65',
    speaker: 'Nia, after a beginner boxing class at the gym',
    text: 'Whew. Sorry, give me a second. So I’ve been doing this boxing class for, what, a month? Five weeks? And I still can’t jump rope for more than about twenty seconds. The coach calls me Tornado, because when I miss, I spin around looking for the rope. It’s affectionate. I think. I signed up because my job is all spreadsheets, and I wanted one hour where I wasn’t thinking in cells. Now I think in combos instead. Jab, jab, cross. I say it while I brush my teeth. My goal is three straight minutes of jump rope by New Year’s. My downstairs neighbors are thrilled, I’m sure.',
    threads: [
      {
        thread: 'Five weeks into boxing class',
        followUps: ['What made you pick boxing?', 'What surprised you most about the first class?'],
      },
      {
        thread: 'The coach calls her Tornado',
        followUps: ['What does the coach call everyone else?'],
      },
      {
        thread: 'Wanted an hour away from spreadsheets',
        followUps: ['What kind of spreadsheets fill your day?'],
      },
      {
        thread: 'Says combos while brushing her teeth',
        followUps: ['What’s your favorite combo so far?'],
      },
      {
        thread: 'Three minutes of jump rope by New Year’s',
        followUps: [
          'How close are you to three minutes?',
          'How are the downstairs neighbors taking it?',
        ],
      },
    ],
    tags: { months: [1, 2], skills: ['threading', 'follow-up'], difficulty: 2 },
  },
]
