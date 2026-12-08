/* ============================================================
   THE STORY
   ------------------------------------------------------------
   ADDING TO THE STORY:
   Every "node" is one screen. It looks like this:

     node_id: {
       art: "🌅",                          <- big picture emoji
       text: ["First paragraph.",          <- one string per paragraph
              "Second paragraph."],
       choices: [
         { t: "What she taps", to: "next_node_id", trait: "brave" }
       ]
     }

   trait can be: brave, kind, clever, curious  (or leave it out)
   give: { treasures:[], cosmetics:[], badges:[], flags:{} }
   req:  { trait:"kind", min:3 } or { flag:"x" } or { notFlag:"x" }
   ============================================================ */

const STORY = {
  title: "The Glimmerlight Chronicles",

  chapters: [

/* ============================================================
   CHAPTER ONE — THE MORNING YOUR HORN WOKE UP
   ============================================================ */
{
  id: "ch1",
  emoji: "🌅",
  title: "The Morning Your Horn Woke Up",
  subtitle: "Everbloom Meadow",
  startNode: "c1_wake",
  nodes: {

  c1_wake: {
    art: "🌄",
    text: [
      "The morning you turned seven was the morning your horn woke up.",
      "You were curled in the tall grass of Everbloom Meadow, warm and drowsy, when something at the very top of your head went <em>tingle</em>. Not an itch. Not a bump. A tingle, like a tiny bell ringing somewhere under your skin.",
      "You opened one eye. The whole meadow was shimmering — every blade of grass wearing a brilliant little crown of dew.",
      "And your horn was glowing."
    ],
    choices: [
      { t: "🪞 Tiptoe to the pond and look at yourself", to: "c1_pond", trait: "curious" },
      { t: "🎉 Leap up and shout about it", to: "c1_shout", trait: "brave" },
      { t: "🤫 Hold very still and see what happens", to: "c1_still", trait: "clever" }
    ]
  },

  c1_pond: {
    art: "💧",
    give: { badges: ["b_first"], treasures: ["t_dewdrop"] },
    text: [
      "You crept to the pond so quietly that not one frog noticed you.",
      "The water was still as glass, and the whole pond was luminous with early light. And there you were — looking back at yourself, bewildered and grinning, and above your eyes, a horn lit up like a candle behind a curtain.",
      "You leaned closer. A single drop of dew rolled off a reed and landed on your nose. It did not splash. It did not pop. It just sat there, humming a note so low you felt it in your teeth.",
      "You had a peculiar feeling that it wanted to come with you. You had never held anything so small and so obviously precious."
    ],
    choices: [{ t: "Tuck it away and get up", to: "c1_pipkin" }]
  },

  c1_shout: {
    art: "🐦",
    give: { badges: ["b_first"] },
    text: [
      "You leapt straight up in the air with all four hooves and hollered, “MY HORN IS GLOWING!”",
      "Forty sparrows exploded out of the willow tree like popcorn. One of them, a small round fellow who looked absolutely furious, landed directly on your nose, blinked twice, and said:",
      "“<em>Rude.</em>”",
      "Then he flew off, muttering, and the meadow went back to being a meadow. But your horn kept glowing, and you kept grinning, and honestly you would shout again."
    ],
    choices: [{ t: "Apologize to the tree, just in case", to: "c1_pipkin", trait: "kind" }]
  },

  c1_still: {
    art: "🪨",
    give: { badges: ["b_first"], treasures: ["t_pebble"] },
    text: [
      "You did not move. Not one hair. You lay there as cautious as a rabbit and twice as patient.",
      "You lay in the grass and let the tingle do whatever it wanted to do, and slowly — so slowly you might have imagined it — a small grey pebble beside your hoof began to hum.",
      "It hummed the exact same note your horn was humming. When you felt happy, the note went up. When you held your breath, it went quiet.",
      "That is a very good trick for a pebble. You decided to keep it."
    ],
    choices: [{ t: "Stand up. Carefully.", to: "c1_pipkin" }]
  },

  c1_pipkin: {
    art: "🦔",
    text: [
      "Something small and prickly came barrelling through the grass and bounced off your front leg.",
      "It was Pipkin. Pipkin is a hedgehog, and Pipkin is anxious about almost everything, including grass, weather, Tuesdays, and his own shadow. He is the most timid creature in the meadow. He is also, without question, the most loyal.",
      "“THE STREAM,” he gasped. “The stream has gone <em>grey</em>.”",
      "He said it the way you would say the sky had fallen down."
    ],
    choices: [
      { t: "💗 “Breathe with me, Pipkin. In. Out.”", to: "c1_calm", trait: "kind" },
      { t: "🧠 “Grey how? Tell me exactly what you saw.”", to: "c1_ask", trait: "clever" },
      { t: "🦁 “Then let's go look. Right now.”", to: "c1_run", trait: "brave" }
    ]
  },

  c1_calm: {
    art: "🌬️",
    give: { treasures: ["t_acorn"], flags: { pipkinCalm: true } },
    text: [
      "You lowered your head until you were nose to nose with him.",
      "“Breathe with me,” you said. “In... and out. In... and out.”",
      "Pipkin breathed. His spines went from <em>alarmed</em> back down to <em>merely worried</em>, which for Pipkin is basically relaxed.",
      "“Thank you,” he mumbled, and there was so much gratitude packed into those two words that you felt it in your chest. Then he dug around in his cheek and produced a slightly damp acorn. “Here. It's my lucky one. You should have it. I don't know if it works. I've never really tested it.”"
    ],
    choices: [{ t: "Take it like it's made of gold", to: "c1_together", trait: "kind" }]
  },

  c1_ask: {
    art: "🔍",
    give: { flags: { knowsShimmer: true } },
    text: [
      "“Grey how?” you asked. “Grey like a rain cloud, or grey like an old photograph?”",
      "Pipkin hesitated, and stopped mid-panic. Nobody had ever asked him a follow-up question before, and he found it strangely calming.",
      "“Like... like the sparkle went out of it,” he said slowly. “The water still moves. It still sounds like water. But it doesn't <em>shimmer</em>. And the stream has shimmered every single day of my entire life, which is two years.”",
      "You thought about that. Water can be many things. But the Glimmer — the light that lives inside the water of Everbloom — has never once gone out."
    ],
    choices: [{ t: "“Then something turned it off.”", to: "c1_together", trait: "clever" }]
  },

  c1_run: {
    art: "💨",
    give: { flags: { ranAhead: true } },
    text: [
      "You did not wait. You ran.",
      "Grass whipped past. Your hooves drummed. Your new horn left a faint streak of light in the air behind you like a sparkler, which was, frankly, extremely cool.",
      "You skidded to a stop at the top of the bank and looked down at the stream, and your stomach went cold.",
      "Four minutes later, Pipkin arrived. He has legs approximately as long as your eyelashes. He did not complain, but he did lie down flat for a while, weary right down to his bones."
    ],
    choices: [{ t: "Wait for him to catch his breath", to: "c1_together", trait: "kind" }]
  },

  c1_together: {
    art: "🌾",
    text: [
      "You walked toward the water together, the two of you, through grass still heavy with dew.",
      "“Can I tell you a joke,” said Pipkin, “to make myself feel braver?”",
      "“Always.”",
      "“Why did the unicorn cross the meadow?”",
      "“Why?”",
      "“Because it was the <em>horn</em> thing to do.”",
      "It was a terrible joke. You laughed anyway, which is what you do for a friend, and Pipkin walked a little taller after that."
    ],
    choices: [{ t: "Go to the water", to: "c1_stream" }]
  },

  c1_stream: {
    art: "🏞️",
    text: [
      "The stream was grey.",
      "Not dirty. Not muddy. Just... <em>ordinary</em>. It ran over the stones the way water is supposed to, making all the right sounds, and there was not one single spark of light inside it anywhere.",
      "It looked like a song with the music taken out. The shimmer had not faded slowly. It had simply vanished, all at once, the way a candle goes out.",
      "You caught a glimpse of something silver, mysterious and out of place, caught in the reeds at the edge."
    ],
    choices: [
      { t: "🪶 Pull the silver thing free", to: "c1_feather", req: { notFlag: "gotFeather" } },
      { t: "💧 Put your hoof in the water", to: "c1_water", req: { notFlag: "touchedWater" } },
      { t: "📣 Call out — maybe someone is nearby", to: "c1_call", req: { notFlag: "called" } },
      { t: "⬆️ Follow the stream toward the mountains", to: "c1_gate" }
    ]
  },

  c1_feather: {
    art: "🪶",
    give: { treasures: ["t_feather"], flags: { gotFeather: true } },
    text: [
      "You leaned in and tugged it loose with your teeth.",
      "It was a feather — enormous, longer than your whole face, gleaming like a spoon left out in the moonlight. It was far too heavy to be a feather and far too soft to be silver.",
      "You set it down on the grass to look at it properly. It rolled over by itself, delicate as a compass needle, and pointed north.",
      "You picked it up and turned around three times. You put it down again.",
      "North.",
      "Pipkin made a small noise. “I don't love that,” he said."
    ],
    choices: [
      { t: "Look around a bit more", to: "c1_stream", trait: "curious" },
      { t: "Follow the stream north", to: "c1_gate", trait: "brave" }
    ]
  },

  c1_water: {
    art: "🥶",
    give: { flags: { touchedWater: true } },
    text: [
      "You stepped in up to your fetlock. The water was cold — properly cold, the kind that makes your leg forget how to be a leg. You began to tremble, and not entirely from the cold.",
      "But that wasn't the strange part.",
      "The strange part was the <em>quiet</em>. Everbloom water hums. It has always hummed, low and friendly, like a grandmother in another room.",
      "This water didn't hum at all. It felt like holding the hand of someone who has fallen asleep."
    ],
    choices: [
      { t: "Get out and look around some more", to: "c1_stream" },
      { t: "Follow the stream north", to: "c1_gate", trait: "brave" }
    ]
  },

  c1_call: {
    art: "🗣️",
    give: { treasures: ["t_pebble"], flags: { called: true } },
    text: [
      "You lifted your head and called across the water. “Hello? Is anybody there?”",
      "The far bank threw your voice back at you. <em>Hello. Hello. Hell—</em>",
      "And then the echo said one more word. A word you had not said.",
      "“<em>Hurry.</em>”",
      "Pipkin rolled straight into a ball. The word hung in the air, grim and patient, and did not echo again. You stood very still, and your horn glowed a little brighter, the way a lamp does when the room gets dark. At your hoof lay a small grey pebble, humming a warning note.",
      "You took it with you."
    ],
    choices: [
      { t: "Check the reeds before you go", to: "c1_stream", trait: "curious" },
      { t: "Go north. Now.", to: "c1_gate", trait: "brave" }
    ]
  },

  c1_gate: {
    art: "🌫️",
    text: [
      "You followed the grey water uphill until the meadow ran out.",
      "In front of you stood the Whistling Gate — two ancient gnarled stones leaning together into an arch, older than the meadow, older than the stream, older than anybody's grandmother's grandmother.",
      "The wind moved through the gap and made a low whistle, and where the whistle touched the stone, letters lit up.",
      "“It's a riddle,” whispered Pipkin, hiding behind your back leg. “It's ALWAYS a riddle.”"
    ],
    puzzle: {
      q: "I have a bed, but I never sleep.<br>I have a mouth, but I never eat.<br>I run and I run, but I never walk.<br><br>What am I?",
      options: ["A very tired horse", "A river", "A dream you forgot"],
      answer: 1,
      hint: "Look down. You have been walking beside the answer all morning.",
      right: "The letters flared silver-blue, and the whistle in the stones changed into something almost like a laugh.",
      wrong: "The stones whistled — a long, unimpressed sort of whistle. Nothing bad happened. Riddles are patient. Try again.",
      to: "c1_gate_open"
    }
  },

  c1_gate_open: {
    art: "🔔",
    give: { treasures: ["t_bell"], cosmetics: ["aura_sparkle"] },
    text: [
      "The arch didn't open, exactly. It <em>allowed</em> you.",
      "As you stepped through, the air went thick and sweet, like walking through the inside of a bell, and something small dropped out of the stone and clinked at your feet: a tiny silver bell with no clapper inside it.",
      "You nudged it. It made no sound at all — and every bird, beetle, and blade of grass for a hundred steps went silent to listen.",
      "“That's the Hush Bell,” Pipkin breathed. “Those are supposed to be a story.” He said it the way you would talk about something magnificent that you had only ever seen in a painting.",
      "Small sparks drifted around you, too, catching in your mane like fireflies who had decided you were home."
    ],
    choices: [{ t: "Keep walking", to: "c1_lark" }]
  },

  c1_lark: {
    art: "🐤",
    text: [
      "A lark dropped out of the sky and landed on the Hush Bell, which was rude, but larks are like that.",
      "“You're going north,” she said. It was not a question.",
      "“I am.”",
      "She tipped her head and sang, quick and bright:",
      "<em>“The woods will whisper, the woods will lie,<br>the woods will ask you the reason why.<br>Answer with truth and the path stays wide —<br>answer with fear and it closes inside.”</em>",
      "Then she added, in a completely normal voice, “Anyway. Good luck. Watch out for the badger, he's a nightmare,” and went soaring off over the hill."
    ],
    choices: [
      { t: "“Wait — what badger?”", to: "c1_hill", trait: "curious" },
      { t: "Say nothing. Keep climbing.", to: "c1_hill", trait: "brave" }
    ]
  },

  c1_hill: {
    art: "🌆",
    text: [
      "The last of the day went gold, then pink, then the soft blue of twilight, and you climbed to the top of Hush Hill and stopped.",
      "Below you, to the north, the Whispering Woods lay like a dark green blanket — vast, gloomy, and extremely patient.",
      "And far, far beyond it — so far that it was really just an idea of a mountain — stood Mount Moonwell.",
      "It should have been shining. On every night of your whole life its summit had been the brightest thing in the sky, a white crown above the world.",
      "Tonight it was black. Not one spark.",
      "“Oh,” said Pipkin, very quietly. “Oh, that's why the stream stopped.”"
    ],
    choices: [
      { t: "🌙 Sleep here. Start fresh at dawn.", to: "c1_sleep", trait: "clever" },
      { t: "🦁 Keep going. The dark doesn't scare you.", to: "c1_press", trait: "brave" }
    ]
  },

  c1_sleep: {
    art: "✨",
    give: { cosmetics: ["mane_meadow"] },
    text: [
      "You curled up in the heather with Pipkin tucked against your chest like a small warm pinecone.",
      "The stars came out one at a time, the way they do when they think nobody is counting. You counted them anyway and lost your place at forty-one.",
      "Somewhere in the night, wildflowers grew up through your mane while you slept — which is a thing that happens to unicorns who sleep on kind ground, and is considered a compliment.",
      "You woke at dawn feeling radiant, and full of a quiet courage you could not explain to anybody, including yourself."
    ],
    choices: [{ t: "Go north", to: "c1_end" }]
  },

  c1_press: {
    art: "🌌",
    give: { cosmetics: ["aura_stars"] },
    text: [
      "You walked on into the twilight, and Pipkin — who was terrified, and came anyway, which is the truest kind of courage there is — trotted at your heels.",
      "The dark was not empty. It was full of small sounds that all stopped when you passed and started again behind you.",
      "You did not run. You did not hurry. You just kept putting one hoof in front of the other, and after a while you noticed that the stars had come down low to walk beside you, hanging around your shoulders like they were curious about you.",
      "It turns out the night likes company too."
    ],
    choices: [{ t: "Keep going", to: "c1_end" }]
  },

  c1_end: {
    art: "🌲",
    endsChapter: "ch1",
    give: { cosmetics: ["head_flower"] },
    text: [
      "By the time the woods rose up in front of you, the silver feather in your pack had stopped pointing north.",
      "It was pointing straight at the trees.",
      "Somewhere in there, something had taken the light out of the water. And somewhere past that, on a black mountain, the Moonwell had gone out.",
      "You were seven years old, your horn had been glowing for exactly one day, and you had absolutely no idea what you were doing.",
      "You went in anyway, determined and slightly terrified, which is how most important things get started.",
      "<strong>— End of Chapter One —</strong>"
    ],
    choices: [{ t: "🌲 Begin Chapter Two", to: "c2_edge" }]
  }

  }
},

/* ============================================================
   CHAPTER TWO — THE WHISPERING WOODS
   ============================================================ */
{
  id: "ch2",
  emoji: "🌲",
  title: "The Whispering Woods",
  subtitle: "Where the trees ask questions",
  requires: "ch1",
  startNode: "c2_edge",
  nodes: {

  c2_edge: {
    art: "🌲",
    text: [
      "The Whispering Woods did not look dangerous. That was the first clue.",
      "The trees stood far apart with soft moss between them, and light came down in dazzling green stripes, and it was all so pleasant that Pipkin stopped being cautious and relaxed, which he later described as “my biggest mistake of the week.”",
      "Then the whispering started. It came from everywhere and nowhere, a dry murmur like leaves rubbing together, and it was asking you something.",
      "<em>“Whyyyy are you heeere...”</em>",
      "You remembered the lark. <em>Answer with truth and the path stays wide.</em>"
    ],
    choices: [
      { t: "🦁 “To bring the light back.”", to: "c2_answer", trait: "brave", set: { answer: "light" } },
      { t: "👀 “Honestly? I don't know yet.”", to: "c2_answer", trait: "curious", set: { answer: "unsure" } },
      { t: "💗 “Because my friend was frightened.”", to: "c2_answer", trait: "kind", set: { answer: "friend" } },
      { t: "🧠 “Because nobody else was going to.”", to: "c2_answer", trait: "clever", set: { answer: "nobody" } }
    ]
  },

  c2_answer: {
    art: "🍃",
    text: [
      "You said it out loud, and you meant it.",
      "The whispering stopped so suddenly that your ears rang.",
      "Then, ahead of you, the trees leaned apart — actually leaned, roots creaking, moss tearing — and made a path where a moment ago there had only been a thicket of brambles.",
      "“Well,” said Pipkin, from somewhere underneath a fern. “Well. All right then.”"
    ],
    choices: [{ t: "Walk the path the woods made", to: "c2_bramblewick" }]
  },

  c2_bramblewick: {
    art: "🦡",
    text: [
      "Halfway along the path sat a badger on a mushroom the size of a footstool. He had a pencil behind one ear, ink on both paws, an elaborate waistcoat with far too many buttons, and the deepest scowl you have ever seen on a face with stripes.",
      "He did not look up.",
      "<em>“A hoof, a horn, a hopeful heart —<br>they always come and spoil my art.<br>Go round, go back, go anywhere,<br>but do not stop, and do not stare.”</em>",
      "He turned a page and wrote one word, very slowly, and then crossed it out.",
      "“That,” whispered Pipkin, “must be the nightmare badger.”"
    ],
    choices: [
      { t: "🧠 Answer him in rhyme", to: "c2_rhyme", trait: "clever" },
      { t: "💗 “That was beautiful. What are you writing?”", to: "c2_poem", trait: "kind" },
      { t: "👀 Peer over his shoulder at the page", to: "c2_peek", trait: "curious" },
      { t: "🦁 Walk right past him without a word", to: "c2_past", trait: "brave" }
    ]
  },

  c2_rhyme: {
    art: "📜",
    give: { treasures: ["t_poem"], flags: { bramblewickFriend: true } },
    text: [
      "You took a breath and said:",
      "<em>“A badger, a book, a bitter frown —<br>the only sad thing in this town.<br>I'll go, I'll leave, I'll disappear —<br>but wasn't it nice to be heard, my dear?”</em>",
      "Bramblewick's pencil stopped. For one moment he looked entirely crestfallen, and then entirely delighted, and he could not decide which to be.",
      "He looked up at you for a long, solemn moment. Then he tore a page out of his book and held it out, dignified as a duke.",
      "“Nine lines,” he said. “Eight of them rhyme. The ninth has haunted me for eleven years. Take it. Perhaps it will haunt you instead.”"
    ],
    choices: [{ t: "Take the poem", to: "c2_bramble_help" }]
  },

  c2_poem: {
    art: "📖",
    give: { treasures: ["t_poem"], flags: { bramblewickFriend: true } },
    text: [
      "“That was beautiful,” you said. “What are you writing?”",
      "The scowl fell right off his face, the way a hat falls off a peg.",
      "“Nobody,” said Bramblewick, “has ever asked me that.” He turned the book around. It was full — hundreds of pages, thousands of lines, all of them careful and small and full of crossings-out.",
      "“Forty years,” he said. “Nobody reads badger poetry.”",
      "“I would,” you said, and it was the most sincere thing you had said all day.",
      "He tore out a page and pressed it into your hoof like it was the last one in the world."
    ],
    choices: [{ t: "Tuck it away safely", to: "c2_bramble_help", trait: "kind" }]
  },

  c2_peek: {
    art: "👀",
    text: [
      "You leaned over and read the page upside down, which is a skill, and which Bramblewick noticed immediately.",
      "“<em>Excuse</em> me,” he said.",
      "“Sorry! Sorry. It's just — the last line doesn't rhyme.”",
      "There was a long, stubborn silence you could have parked a wagon in.",
      "“I <em>know</em> the last line doesn't rhyme,” said Bramblewick, in the voice of a badger who has known this for eleven years and has thought about it every single night."
    ],
    choices: [
      { t: "💗 “Maybe it isn't supposed to.”", to: "c2_bramble_help", trait: "kind", set: { bramblewickFriend: true } },
      { t: "🧠 Suggest a word that rhymes", to: "c2_rhyme", trait: "clever" }
    ]
  },

  c2_past: {
    art: "🚶",
    text: [
      "You walked past. He did not look up, and you did not slow down, and for about nine steps that felt like the right decision.",
      "Then Bramblewick said, to nobody in particular, “The forked path ahead. One way is bright and one way is dark. Everyone picks the bright one.”",
      "You stopped.",
      "“Everyone,” he added, licking his pencil, “is usually wrong. But do carry on ignoring me. I'm quite used to it.”"
    ],
    choices: [
      { t: "💗 Go back and say sorry", to: "c2_poem", trait: "kind" },
      { t: "🦁 Keep walking. He's just grumpy.", to: "c2_fork", trait: "brave" }
    ]
  },

  c2_bramble_help: {
    art: "🗝️",
    text: [
      "Bramblewick climbed down off his mushroom, which took a while, and pointed his pencil deeper into the woods.",
      "“The path forks. The bright way is the Lantern Path — mushrooms, glowworms, very charming, terribly slow. The dark way is the Bramble Tangle. Thorns. Unpleasant. Faster.”",
      "“Which should I take?”",
      "“How should I know? I'm a poet, not a map.” He sniffed. “Although. Whichever you take, you'll want the old star key. It's in the Tangle. It has been for a hundred years, because nobody with any sense goes into the Tangle.”",
      "He climbed back up. “Do try not to die. I've only just started liking you.”"
    ],
    choices: [{ t: "Head for the fork", to: "c2_fork" }]
  },

  c2_fork: {
    art: "🍄",
    text: [
      "The path split around an old stump.",
      "To the left, the Lantern Path glowed — hundreds of pale mushrooms lighting the way like little lamps on a runway. It looked like something out of a bedtime story.",
      "To the right, the Bramble Tangle. Jagged thorns as long as your ear. No light at all. A faint, unwelcoming rustle from somewhere gloomy inside.",
      "Pipkin was eager about the left path and extremely reluctant about the right one. He looked at you with enormous, pleading eyes.",
      "“Left,” he said. “Left left left left left.”"
    ],
    choices: [
      { t: "🍄 Take the Lantern Path (safe and beautiful)", to: "c2_lantern" },
      { t: "🌹 Take the Bramble Tangle (dark and fast)", to: "c2_tangle", trait: "brave" }
    ]
  },

  c2_lantern: {
    art: "🍄",
    give: { treasures: ["t_mushroom"], cosmetics: ["aura_fire"] },
    text: [
      "The Lantern Path was every bit as lovely as it looked.",
      "The mushrooms brightened as you approached — dazzling for a moment, then dimming politely behind you as though embarrassed. Glowworms hung from the branches in loops and swags, like someone had decorated for a party and then forgotten to have it.",
      "One mushroom, smaller than the rest, unscrewed itself from the ground and hopped into your pack.",
      "“It does that,” said a glowworm, upside down, in no hurry at all. “Lantern mushrooms pick their people. It gets brighter when you're frightened. Handy. Slightly nosy.” He swung a little. “And don't linger. Things linger here and then they live here. It's a whole process.”"
    ],
    choices: [
      { t: "👀 “Do you know about a star key?”", to: "c2_glowworm", trait: "curious" },
      { t: "Keep walking", to: "c2_bridge" }
    ]
  },

  c2_glowworm: {
    art: "🐛",
    give: { treasures: ["t_key"], flags: { hasKey: true } },
    text: [
      "The glowworm went a shade brighter, which is how glowworms gossip.",
      "“The star key! Everyone <em>asks</em>. Nobody ever <em>looks</em>. It's in the Tangle, obviously — but there's a magpie who's been carrying it around for years because she likes the shine, and she drops it about once a fortnight, and she dropped it—”",
      "He scurried — as much as a glowworm can scurry — toward a fern. “—there. Under that. I've been staring at it for six days waiting for someone with hands. Or hooves. Hooves would do.”",
      "You nosed the fern aside. There it was: a small rusted key, shaped like a star, warm to the touch."
    ],
    choices: [{ t: "Thank the glowworm properly", to: "c2_bridge", trait: "kind" }]
  },

  c2_tangle: {
    art: "🌹",
    give: { treasures: ["t_thorn", "t_key"], cosmetics: ["neck_moss"], flags: { hasKey: true, wentDark: true } },
    text: [
      "You went right, into the dark, and Pipkin came with you, and neither of you said anything for a long time.",
      "The thorns were not friendly. They were jagged and treacherous, and they caught at your mane and left thin white lines along your shoulder that stung and then stopped stinging. Twice you had to back out and try another way.",
      "And then, in the very middle, where the tangle was thickest and no light had reached in a hundred years, you found a clearing the size of a bathtub.",
      "In it: a fallen thorn made of glass. A cloak of woven moss, folded as though someone had left it for whoever came next.",
      "And a small rusted key, shaped like a star.",
      "“Everyone picks the bright one,” you said out loud, and somewhere behind you a badger did not say <em>I told you so</em>, but only because he wasn't there."
    ],
    choices: [{ t: "Take all three and get out", to: "c2_bridge", trait: "brave" }]
  },

  c2_bridge: {
    art: "🌉",
    text: [
      "Both paths came out at the same place: a gorge with a cascade thundering down into a cavern far below, a rickety bridge across it, and a troll.",
      "She was about the size of a wheelbarrow and twice as solid, with a grim jaw and a colossal pair of hands, and she was knitting.",
      "“Toll,” said the troll, without looking up.",
      "“How much?”",
      "“The toll for a pony is three shiny things.” <em>Click, click</em> went the needles. “You are a unicorn, so it's double. But you said <em>how much</em> instead of <em>get out of my way</em>, and I like manners, so take one off.”",
      "She finally looked up. Her eyes were the colour of wet stone.",
      "“Well? How many shiny things do you owe me?”"
    ],
    puzzle: {
      q: "Three shiny things for a pony.<br>Double it, because you're a unicorn.<br>Then take one away for being polite.<br><br>How many do you owe?",
      options: ["4", "5", "6", "7"],
      answer: 1,
      hint: "Double three first. Three and three more. Then take one away from that.",
      right: "The troll's needles stopped. “Huh,” she said. “Most of them guess six.”",
      wrong: "“Nope,” said the troll, and went back to knitting. “Take your time. Bridge isn't going anywhere.”",
      to: "c2_troll",
      math: true
    }
  },

  c2_troll: {
    art: "🪙",
    give: { treasures: ["t_coin"], badges: ["b_math"] },
    text: [
      "You counted out five shiny things: a button, two river stones, a scrap of foil, and — with a small pang — one strand of your own mane, which came away glittering.",
      "The troll examined each one with tremendous seriousness and put them in a jar with about four hundred others. It was, she said, a fair bargain, and she was not in the habit of being generous.",
      "“Grunda,” she said. “That's my name. Nobody asks.”",
      "She flipped you a coin off the pile. “Troll coin. One side's a face. Other side's also a face. It's a rubbish coin for deciding things and an excellent coin for annoying people.”",
      "Then she stood aside, and the bridge creaked, and you crossed it one careful hoof at a time while Pipkin rode on your back with his eyes shut."
    ],
    choices: [{ t: "Cross the gorge", to: "c2_grove" }]
  },

  c2_grove: {
    art: "🫐",
    text: [
      "On the far side, the woods opened into a grove of low silver bushes, abundant and silent, and every bush was heavy with berries that glowed faintly blue.",
      "“Moonberries,” said Pipkin reverently. “My gran told me about these. They only grow where Moonwell light has fallen. If these are still glowing...”",
      "“...then the light hasn't been gone long,” you finished.",
      "There was an old wooden sign hammered into the ground, and on it, in careful painted letters:",
      "<em>“TAKE AN EVEN NUMBER. MORE THAN FOUR. LESS THAN EIGHT. THE GROVE IS WATCHING.”</em>"
    ],
    puzzle: {
      q: "How many moonberries should you pick?<br><br>An <strong>even</strong> number.<br><strong>More</strong> than four.<br><strong>Less</strong> than eight.",
      options: ["5", "6", "7", "8"],
      answer: 1,
      hint: "Three numbers sit between four and eight: five, six and seven. Which one can be split into two equal halves?",
      right: "You picked six. Somewhere in the grove, something that had been holding its breath let it out.",
      wrong: "The bushes rustled. Not angry. Just... waiting. Have another think.",
      to: "c2_berries",
      math: true
    }
  },

  c2_berries: {
    art: "🌟",
    give: { treasures: ["t_moonberry"], cosmetics: ["horn_moon"] },
    text: [
      "You picked six moonberries and a ripple went through the whole grove, which sighed and settled the way a cat settles when it decides you're allowed to stay.",
      "You ate one. It tasted exactly like the smell of rain on hot stone, which is a taste you did not know could exist.",
      "And your horn — already glowing — flared bright as a lantern and stayed that way, radiant and marvelous, moonsilver from tip to root.",
      "“Whoa,” said Pipkin.",
      "“Whoa,” you agreed."
    ],
    choices: [{ t: "Go on, toward the light", to: "c2_door" }]
  },

  c2_door: {
    art: "🚪",
    text: [
      "Past the grove, the trees ended at an immense wall of stone that ran left and right further than you could see.",
      "Set into it was a door. Not a cave, not a gate — a proper door, carved with a five-pointed star and worn smooth in the middle where a hundred years of hands had pushed at it.",
      "There was a keyhole shaped like a star.",
      "And there was, twenty steps to the left, a very old, very dead tree leaning against the wall with branches like a ladder, beckoning in the wind."
    ],
    choices: [
      { t: "🗝️ Use the star key", to: "c2_door_open", req: { flag: "hasKey" } },
      { t: "🦁 Climb the dead tree instead", to: "c2_climb", trait: "brave" },
      { t: "👀 Search the ground for a key", to: "c2_search", req: { notFlag: "hasKey" }, trait: "curious" }
    ]
  },

  c2_search: {
    art: "🔎",
    give: { treasures: ["t_key"], flags: { hasKey: true } },
    text: [
      "You put your nose down and went along the wall slowly, breathing in the smell of cold stone and old moss.",
      "Bramblewick had said the key was in the Tangle. But a magpie had been carrying it around for years, and magpies drop things, and magpies are lazy, and the shiniest thing near a door is usually near the door.",
      "It took you four minutes. It was in a crack at the base of the wall, peculiarly well hidden under a hundred years of leaves.",
      "A small rusted key. Shaped like a star.",
      "“You are very good at this,” said Pipkin, who had been searching the same spot for four minutes and found a beetle."
    ],
    choices: [{ t: "Put it in the lock", to: "c2_door_open", trait: "clever" }]
  },

  c2_climb: {
    art: "🌳",
    give: { cosmetics: ["hoof_flame"] },
    text: [
      "The tree was dead, hollow, and about as sturdy as a stack of biscuits, and you climbed it anyway.",
      "Twice a branch cracked under you and you clambered on up out of pure momentum, refusing to plummet, which is a technique, though not a good one. Pipkin travelled inside your mane with his eyes shut and his opinions loud.",
      "You came over the top of the wall with your legs shaking and your heart going like a drum, and you looked down at what was on the other side, and you forgot completely about your legs.",
      "Your hooves, you noticed later, had gone warm as coals. That happens sometimes, to unicorns who climb things they shouldn't."
    ],
    choices: [{ t: "Look at what's on the other side", to: "c2_end" }]
  },

  c2_door_open: {
    art: "⭐",
    give: { cosmetics: ["wings_feather"] },
    text: [
      "The key went in like it had been waiting.",
      "You turned it, and one hundred years of rust gave up all at once, and the door swung inward onto a hush so large you felt it in your chest.",
      "Something soft brushed your shoulders as you stepped through — feathers, pale and warm, folding themselves against your sides as though they had always been there and had merely been away.",
      "“Um,” said Pipkin. “Um. You have wings.”",
      "“I know,” you said, in a voice about half your normal size.",
      "“Since <em>when</em>?”",
      "“Since about four seconds ago!” And that, you decided, was the single most extraordinary sentence you had ever said out loud."
    ],
    choices: [{ t: "Step through", to: "c2_end" }]
  },

  c2_end: {
    art: "🎈",
    endsChapter: "ch2",
    text: [
      "On the other side of the wall, the ground simply stopped.",
      "You were standing on the lip of the world — a cliff going down into a veil of white fog so thick and so still that it looked like you could walk on it.",
      "And rising out of that fog, held up by nothing at all, was a city.",
      "Not a big one. Perhaps forty buildings, crooked and colourful and stitched together with rope bridges, floating in the sky the way a leaf floats on a pond.",
      "Lanterns. Music. The distant, splendid, unmistakable racket of a market arguing with itself.",
      "Tied to a post at the cliff edge, bobbing gently, was an enormous dandelion seed with a basket underneath.",
      "A hand-painted sign read: <em>CLOUD MARKET — PULL ROPE, HOLD ON, GOOD LUCK.</em>",
      "<strong>— End of Chapter Two —</strong>"
    ],
    choices: [{ t: "☁️ Begin Chapter Three", to: "c3_arrive" }]
  }

  }
},

/* ============================================================
   CHAPTER THREE — THE CLOUD MARKET
   This chapter uses the hidden trait system: how she has been
   playing decides which paths open up.
   ============================================================ */
{
  id: "ch3",
  emoji: "☁️",
  title: "The Cloud Market",
  subtitle: "Forty crooked buildings, held up by nothing",
  requires: "ch2",
  startNode: "c3_arrive",
  nodes: {

  c3_arrive: {
    art: "🎈",
    text: [
      "You pulled the rope.",
      "The dandelion seed did not lift gently. It went <em>up</em> — straight up, fast, the way a cork comes out of a bottle. There was one horrible moment where you were certain you would plummet instead, and then you were soaring — and the cliff dropped away underneath you and the fog swallowed everything and for four whole seconds you were nowhere at all.",
      "Then you came out the top of the cloud into gold evening light, and the market was <em>right there</em>, and you laughed out loud because there was nothing else you could possibly do.",
      "The basket bumped a wooden platform. Someone in a striped apron caught the rope without looking and said, “Mind the gap, mind the gap, mind the gap,” in the bored voice of somebody who has said it nine thousand times."
    ],
    choices: [{ t: "Step off into the market", to: "c3_market" }]
  },

  c3_market: {
    art: "🏮",
    text: [
      "The Cloud Market was the loudest, brightest, most bustling place you had ever stood in.",
      "Rope bridges swung between crooked towers. Lanterns hung on wires in long bright chains. A brass band made entirely of frogs played something enthusiastic and slightly wrong. There were stalls selling weather, stalls selling echoes, one stall selling <em>tuesdays</em>, which you did not have time to ask about. Every merchant had an elaborate hat, and every hat was somehow taller than the last.",
      "Everything smelled like sugar and rain.",
      "Pipkin looked around at approximately four hundred things that could go wrong, and — to his own visible astonishment — grinned."
    ],
    choices: [{ t: "Wander in", to: "c3_magpie", trait: "curious" }]
  },

  c3_magpie: {
    art: "🐦‍⬛",
    text: [
      "You had taken perhaps nine steps when something black and white came out of the lanterns like a dart.",
      "There was a snatch, a flurry, one indignant squawk from Pipkin — and the magpie, nimble as a thrown knife and twice as pleased with herself, was already twenty feet up, banking hard between two towers, with your Hush Bell glittering in her beak.",
      "The market did not stop. Nobody even looked up. Apparently this happened a lot.",
      "“That,” said the frog on the tuba, “was Vex. Sorry. She's got a whole hoard up in the clocktower. Nobody gets it back.”",
      "You looked up at the clocktower. It was very tall, very crooked, and leaning over a drop with no bottom."
    ],
    choices: [
      { t: "🦁 Climb after her across the rooftops", to: "c3_brave", req: { trait: "brave", min: 3 }, showLocked: true, lockedNote: "Only a truly brave unicorn would try this", trait: "brave" },
      { t: "🧠 Set a trap with something shinier", to: "c3_clever", req: { trait: "clever", min: 3 }, showLocked: true, lockedNote: "You'd need a sharper plan than that", trait: "clever" },
      { t: "💗 Go up and gently ask her why", to: "c3_kind", req: { trait: "kind", min: 3 }, showLocked: true, lockedNote: "Only a very kind heart would think to ask", trait: "kind" },
      { t: "🙋 Ask the market keeper for help", to: "c3_help" }
    ]
  },

  c3_brave: {
    art: "🏃",
    give: { cosmetics: ["wings_dusk", "hoof_gold"], treasures: ["t_marble"], badges: ["b_brave3"] },
    text: [
      "You went up the outside of the tower.",
      "Not the stairs — there weren't any. You went up crates, then a shutter, then a washing line that held for exactly long enough, and then you were on the rooftops of a city floating in the sky with nothing underneath you but weather.",
      "You did not look down. You had a strong feeling that looking down was a thing you could do later, on the ground, at length, possibly while lying flat. Courage, you were learning, is mostly about deciding what to look at.",
      "Vex saw you coming and her eyes went wide. Nobody had ever come after her. She dropped the Hush Bell in pure surprise and you caught it out of the air with your teeth, and skidded, and stopped, with two hooves over the edge, clutching it in your teeth and your heart going like a bird.",
      "In the gutter beside you sat a small glass marble with a storm inside it. You took that too. You had earned it."
    ],
    choices: [{ t: "Climb down very, very carefully", to: "c3_recovered" }]
  },

  c3_clever: {
    art: "🪤",
    give: { cosmetics: ["horn_crystal", "aura_bubble"], treasures: ["t_lens"], badges: ["b_clever3"] },
    text: [
      "You didn't chase her. Chasing a magpie is a game <em>she</em> wins.",
      "Instead you bought a cracked mirror from a stall for one troll coin, propped it in the middle of the square where the lantern light hit it, and laid your silver feather in front of it so that it flashed every time the wind moved.",
      "Then you sat down. Pipkin sat down. You both looked in completely the other direction.",
      "It took eleven seconds.",
      "Vex came down like a stone, grabbed the feather, saw herself in the mirror, and had the single most confusing moment of her entire life. While she was busy being outraged at her own reflection, you picked the Hush Bell out of the pile she'd dropped.",
      "“That,” said the tuba frog, “was the best thing I have seen all year.” You permitted yourself one small, triumphant grin. It was, after all, an excellent piece of mischief."
    ],
    choices: [{ t: "Take a small bow", to: "c3_recovered" }]
  },

  c3_kind: {
    art: "🪺",
    give: { cosmetics: ["neck_pearl", "aura_petal", "mane_star"], treasures: ["t_charm", "t_marble"], badges: ["b_kind3", "b_allpaths"], flags: { vexFriend: true } },
    text: [
      "You climbed the tower stairs slowly, so she could hear you coming, and stopped a long way back.",
      "“I'm not here to take anything,” you said. “I just wanted to ask why.”",
      "Vex went very still.",
      "The clocktower nest was not a hoard. It was a <em>nest</em> — packed with a hundred bright, useless, shining things, all of them arranged in a careful ring around three small, fragile, speckled eggs.",
      "“It's cold up here,” said the magpie. Her voice was rougher than you expected. “Shiny things hold the lantern light. Keeps them warm till they hatch. I know it's stealing. I know. I'll bring it all back after. Nobody ever believes that.”",
      "You looked at the eggs. You looked at the Hush Bell, silver and bright and warm in the lantern glow, right at the centre of the ring.",
      "“Keep it,” you said. “Till they hatch.”",
      "Vex did not say anything for a long moment. Then she pushed something across the floor to you with her beak: a small ring, worn smooth, older than the tower.",
      "“Not stolen,” she said. “Given. There's a difference and I know it.” There was so much gratitude in her rough little voice, and so much of it was sincere, that you had to look at the floor for a second.",
      "Then she nudged the Hush Bell after it. “And take that back. It's no good for warming eggs. It isn't a shiny thing, it's a <em>listening</em> thing. It's been listening for you since you walked in.”"
    ],
    choices: [{ t: "Go back down the stairs", to: "c3_recovered" }]
  },

  c3_help: {
    art: "🧵",
    give: { cosmetics: ["neck_scarf"], treasures: ["t_cloudpuff"] },
    text: [
      "You found the market keeper — the one in the striped apron — and told her what had happened.",
      "She sighed the sigh of a woman who has had this conversation many times, went slightly flustered looking for her glasses, and then produced a long pole with a net on the end.",
      "“Vex,” she bellowed at the clocktower, in a voice that rattled the lanterns. “<em>Vex.</em> You give that back or I am telling your mother.”",
      "There was a pause. Then something small and silver came sailing down out of the tower and landed neatly in the net, followed by a squawk that was almost certainly a rude word in Magpie.",
      "“There you go, duck,” said the keeper, handing back your Hush Bell along with a bottled cloud and a knitted scarf. “Cold up here at night. Take the scarf. And don't leave anything shiny in your pockets.”"
    ],
    choices: [{ t: "Thank her", to: "c3_recovered", trait: "kind" }]
  },

  c3_recovered: {
    art: "🔔",
    text: [
      "You got the Hush Bell back — one way or another — and the market went on being loud and bright around you as though nothing had happened at all.",
      "Pipkin, who had spent the whole event hiding inside your mane, emerged and announced that he had been “supervising.”",
      "Now that your heart had stopped hammering, you could linger a moment — smell the food, hear the frogs, and see the stalls properly.",
      "You had a little time. And you had, in your pack, a small pile of extremely strange things that a market might be interested in."
    ],
    choices: [
      { t: "🎀 Visit the Skyweaver's stall", to: "c3_ribbon", req: { notFlag: "sawRibbon" } },
      { t: "🔍 Visit the stall with the crooked glass", to: "c3_glass", req: { notFlag: "sawGlass" } },
      { t: "🐢 Talk to the enormous turtle by the edge", to: "c3_turtle" }
    ]
  },

  c3_ribbon: {
    art: "🎀",
    text: [
      "The Skyweaver's stall had no cloth on it. It had <em>wind</em> on it — long ribbons of moving air, woven so tight you could pick them up, in every colour a sky has ever been.",
      "The weaver was a tall, willowy merchant with very long fingers and a distracted expression, and she did not look like somebody who enjoyed being made to haggle.",
      "“Twelve buttons for two,” she said, without looking up. “I only sell in pairs. It's a whole thing.”",
      "You had enough for one.",
      "“So how much is <em>one</em>?” you asked.",
      "She looked up, then, and smiled a small, sharp, interested smile. “You tell me, and I'll sell you one.”"
    ],
    puzzle: {
      q: "Two ribbons cost <strong>12 buttons</strong>.<br>Both ribbons cost the same.<br><br>How much is <strong>one</strong> ribbon?",
      options: ["4 buttons", "6 buttons", "8 buttons", "10 buttons"],
      answer: 1,
      hint: "Split 12 into two equal piles. How many in each pile?",
      right: "“Six,” said the Skyweaver. “Well done. Most people say ten and hope I'm bad at sums.”",
      wrong: "The Skyweaver went back to her weaving, entirely unbothered. “Have another go, love.”",
      to: "c3_ribbon_got",
      math: true
    }
  },

  c3_ribbon_got: {
    art: "🌈",
    give: { treasures: ["t_ribbon"], cosmetics: ["mane_rainbow"], flags: { sawRibbon: true } },
    text: [
      "She cut you a length of sky and tied it into your mane herself, humming. It was, both of you agreed, a very good bargain.",
      "“Woven from real wind,” she said. “It gets bored. If you leave it alone too long it ties itself into bows. Nothing you can do about it.”",
      "And as she tied it, every colour in the ribbon ran down through your mane like water finding a slope, and stayed there.",
      "You looked at your reflection in the brass of the frog's tuba, which is not a good mirror but is an honest one.",
      "You had a rainbow now. That seemed correct."
    ],
    choices: [{ t: "Back to the market", to: "c3_recovered" }]
  },

  c3_glass: {
    art: "🔍",
    text: [
      "This stall sold one thing: small round lenses in wire frames, each one hanging from a string, each one very slightly purple.",
      "The stallholder was a mole in sunglasses, which raised several questions.",
      "“Truthglass,” he said. “Hold it up and it will reveal a lie in about a second. Look through it and the lie goes purple. Very useful in a market. Very unpopular in a market. I've been moved on four times.”",
      "“How much?”",
      "“No money. I trade for riddles, and I've heard them all, so it'll have to be one I can't do.” He grinned. “But first — mine. If you get mine, you get one free.”"
    ],
    puzzle: {
      q: "“The more you take away from me,<br>the <strong>bigger</strong> I get.<br><br>What am I?”",
      options: ["A shadow", "A hole", "A secret", "A mountain"],
      answer: 1,
      hint: "Think about digging. What happens to it every time you take a shovelful away?",
      right: "The mole pondered you for a long moment, then took off his sunglasses. He had, it turned out, very kind eyes and no idea where to look with them.",
      wrong: "“Nope,” said the mole, delighted. “Take your time. I've got all evening and no customers.”",
      to: "c3_glass_got"
    }
  },

  c3_glass_got: {
    art: "🟣",
    give: { treasures: ["t_lens", "t_map"], cosmetics: ["head_star"], badges: ["b_riddle"], flags: { sawGlass: true } },
    text: [
      "“Forty years,” said the mole, handing you a truthglass on a string, “and a <em>foal</em> gets it in one.”",
      "He rummaged and pushed something else across the counter: half a map, torn straight down the middle, showing a mountain and a well and a road that ran off the ripped edge into nothing.",
      "“Take this too. Came off a fellow last winter who was in a hurry. The important half's missing, obviously. It always is.”",
      "You looked at the mountain drawn on it.",
      "Mount Moonwell.",
      "Then you held the truthglass up and looked at the map through it, and nothing went purple at all. Every word on it was true."
    ],
    choices: [{ t: "Back to the market", to: "c3_recovered" }]
  },

  c3_turtle: {
    art: "🐢",
    give: { treasures: ["t_compass"], flags: { knowsMoonstone: true } },
    text: [
      "At the edge of the market, where the boards ran out and the sky began, sat a turtle the size of a garden shed.",
      "She was not selling anything. She was simply sitting, ancient and unhurried and just a little wistful, facing the dark shape of Mount Moonwell on the horizon, the way people sit facing the sea.",
      "“You've come about the light,” she said.",
      "“How did you—”",
      "“Everyone who comes to the edge has come about the light.” She blinked, very slowly, with about four hundred years of wisdom behind it. “The Moonwell didn't go out, little one. Wells don't go out. Somebody took the <em>Moonstone</em>. And when the stone came out, the light stopped running downhill — out of the well, into the rivers, into the grass, into you.”",
      "She turned her enormous head. “Your horn woke up the same morning it stopped, didn't it.”",
      "You had not thought about that. Now you couldn't stop thinking about it.",
      "“That,” said the turtle, “is not a coincidence. That is an <em>appointment</em>.”"
    ],
    choices: [
      { t: "👀 “Who took it?”", to: "c3_who", trait: "curious" },
      { t: "🦁 “Then I'll put it back.”", to: "c3_who", trait: "brave" }
    ]
  },

  c3_who: {
    art: "🧭",
    text: [
      "The turtle didn't answer straight away. She was wary of that question, and seldom answered it. Then she reached under her own shell — which took some doing — and brought out a small brass compass, green with age.",
      "“Nobody knows who,” she said. “But this knows <em>where</em>. It's a Wandering Compass. It doesn't point north. It points at whatever you miss most.”",
      "She set it down. The needle spun, wobbled, and swung round to point at the black mountain.",
      "“Well now,” said the turtle. “Isn't that something. You've never even been there.”",
      "“I've never even been there,” you agreed.",
      "“And you miss it anyway.” She settled back down. “Go on, then, appointment. Don't be late.”"
    ],
    choices: [{ t: "Look at the mountain", to: "c3_end" }]
  },

  c3_end: {
    art: "🌑",
    endsChapter: "ch3",
    text: [
      "You stood at the edge of a city in the sky with a hedgehog on your shoulder, and you looked north.",
      "The lanterns behind you were warm and gold, and beyond them the sky was vast and going purple at the edges. The frogs had started something with a drum in it. Somebody was laughing two bridges over.",
      "And then every lantern in the market dimmed at once.",
      "Not blown out. <em>Dimmed</em> — all four hundred of them, together, like a held breath.",
      "Something enormous went across the face of the moon. It had no shape you could name. It made no sound at all. It was travelling north, toward the mountain, faster than anything that size has any right to move.",
      "The frogs stopped playing. Four hundred lanterns quivered, and the whole grim shape of the evening changed.",
      "In the silence, small and clear and quite close by, your Hush Bell rang — and a Hush Bell has no clapper, and a Hush Bell cannot ring, and every single creature in the Cloud Market turned to look at you.",
      "<strong>— End of Chapter Three —</strong>"
    ],
    choices: [{ t: "🐋 Begin Chapter Four", to: "c4_bell" }]
  }

  }
}
,

/* ============================================================
   CHAPTER FOUR — THE LONG ROAD NORTH
   A paragraph written as { req: {...}, t: "..." } only shows up
   if she has that treasure / flag. That's how her earlier
   choices echo forward through the rest of the story.
   ============================================================ */
{
  id: "ch4",
  emoji: "🐋",
  title: "The Long Road North",
  subtitle: "A whale, a blizzard, and the other half",
  requires: "ch3",
  startNode: "c4_bell",
  nodes: {

  c4_bell: {
    art: "🔔",
    text: [
      "The Hush Bell rang one more time — a small, clear note, like someone very far away saying your name — and then it was quiet.",
      "Four hundred creatures stared at you. A frog lowered his tuba. Somebody dropped a pie.",
      "The market keeper pushed through the crowd, wiping her hands on her striped apron. She looked at the bell. She looked at your horn. She looked north, at the black mountain, and her face went soft and serious.",
      "“Well,” she said. “I suppose you'll be wanting to go <em>there</em>.”",
      "“How far is it?”",
      "“Nine days on hoof. Through the Frostfern Hills, over the frozen gorge, and up the coldest mountain in the world.” She sniffed. “Or one night, if you catch the whale.”",
      "“The <em>what</em>?” said Pipkin."
    ],
    choices: [
      { t: "🐋 “I'd like to catch the whale, please.”", to: "c4_wait", trait: "curious" },
      { t: "🪙 Flip the troll coin to decide", to: "c4_coin", req: { treasure: "t_coin" } }
    ]
  },

  c4_coin: {
    art: "🪙",
    text: [
      "You balanced Grunda's coin on your hoof and flipped it high into the lantern light.",
      "“Face, we take the whale,” you said. “Other face, we walk for nine days.”",
      "The coin came down. Face.",
      "“Which face?” asked Pipkin.",
      "You looked. It was a face. The other side was also a face. They were both making the exact same rude expression.",
      "“That,” said Pipkin, “is a <em>terrible</em> coin.”",
      "“It's an excellent coin,” you said, “for annoying hedgehogs.” Then you both laughed so hard that the market keeper had to wait, tapping her foot, until you were finished."
    ],
    choices: [{ t: "Catch the whale after all", to: "c4_wait" }]
  },

  c4_wait: {
    art: "🌕",
    text: [
      "The keeper led you to the very highest platform in the market, where there was nothing but a wooden bench, a rusty bell on a post, and an enormous amount of sky.",
      "“He comes past at moonrise,” she said. “Ring the bell. Be polite. Don't mention his weight. He's sensitive about it.”",
      "You waited. The moon came up, round and pale, and the clouds below turned silver.",
      "Then one of the clouds <em>moved</em>.",
      "It rose up out of the fog, slow and colossal, and it was a whale — a whale made entirely of cloud, as big as the whole market, with soft grey fins and a long curling tail and two kind, enormous, rain-coloured eyes.",
      "He opened his mouth and sang. It was the lowest sound you had ever heard. You felt it in your hooves, your ribs, the very tip of your horn.",
      "“Oh my,” whispered Pipkin. “Oh my, oh my, oh my.”"
    ],
    choices: [{ t: "🔔 Ring the bell", to: "c4_whale" }]
  },

  c4_whale: {
    art: "🐋",
    text: [
      "“Bartholomew,” said the whale, when you asked his name. His voice was like distant thunder that had decided to be friendly. “Climb aboard, little horn. I know where you're going. Everyone on the mountain road is going to the same place this week.”",
      "His back was soft and cool and very slightly damp, like lying on a cloud, which you were.",
      "Then he swam up into the night, and the Cloud Market dropped away below you, a tiny bright handful of lanterns, and then it was gone.",
      { req: { treasure: "t_ribbon" }, t: "The Skyweaver's ribbon in your mane fluttered and flapped in the wind and, out of pure boredom, tied itself into eleven small bows." },
      { req: { treasure: "t_feather" }, t: "In your pack, the silver feather stirred. You took it out. It wasn't pointing north any more. It was pointing straight at the black mountain, and it was trembling." },
      "The stars were very close up here. You could have licked one."
    ],
    choices: [
      { t: "💗 Sing back to him", to: "c4_song", trait: "kind" },
      { t: "👀 “Did you see the shape that flew past the moon?”", to: "c4_shape", trait: "curious" },
      { t: "🗺️ Show him your half of the map", to: "c4_mapwhale", req: { treasure: "t_map" }, trait: "clever" }
    ]
  },

  c4_song: {
    art: "🎶",
    give: { treasures: ["t_shell"], cosmetics: ["aura_notes"] },
    text: [
      "You didn't know any whale songs. So you sang the only thing you knew all the way through, which was a silly song about a goat who wanted to be a cloud.",
      "Bartholomew went completely still.",
      "Then he sang it back to you — your silly goat song — but slow and deep and enormous, the way only a whale can, and it was suddenly the most beautiful thing you had ever heard. Pipkin cried a little. He said it was the wind.",
      "“Nobody has sung to me,” said Bartholomew, “in three hundred years.” He blew gently out of his spout, and a small spiral shell came tumbling down out of the mist and landed by your hoof.",
      "You held it to your ear. Inside it, very faintly, a whale was singing about a goat."
    ],
    choices: [{ t: "Keep it forever", to: "c4_drop" }]
  },

  c4_shape: {
    art: "🌑",
    give: { flags: { knowsGloam: true } },
    text: [
      "Bartholomew was quiet for so long that you thought he hadn't heard.",
      "“I saw it,” he said at last. “And I have seen it once before. A thousand years ago, on the very first night the Moonwell was lit. Something slipped down into the dark at the bottom of the well, just as the light came pouring out of the top.”",
      "“Was it a monster?” asked Pipkin, in a very small voice.",
      "“I don't think so,” said the whale. “Monsters are loud. Monsters want you to see them.” He rolled one great eye up toward the mountain. “That thing was <em>shy</em>.”",
      "You thought about that for a long time, rocking on the back of a whale, under the stars."
    ],
    choices: [{ t: "Hold on tight", to: "c4_drop" }]
  },

  c4_mapwhale: {
    art: "🗺️",
    give: { flags: { mapClue: true } },
    text: [
      "You unrolled the mole's half-map on Bartholomew's back and held it flat against the wind.",
      "The whale squinted at it with one eye the size of a pond.",
      "“Ah,” he rumbled. “I know that handwriting. That's a hare's map. Only hares draw the hills that wiggly.” He sniffed. “The fellow who lost it was in a dreadful hurry last winter. Ran right under me going south, fast as a sneeze.”",
      "“Do you know where he lives?”",
      "“Hares live where hares live,” said Bartholomew mysteriously. Then he added, much less mysteriously, “Under the big hill with the crooked chimney. You can't miss it. It's the only chimney.”"
    ],
    choices: [{ t: "Roll the map up safe", to: "c4_drop" }]
  },

  c4_drop: {
    art: "🏔️",
    text: [
      "By dawn the air had turned sharp and glittering, and the land below was white.",
      "“This is as far as I go,” said Bartholomew. “The mountain wind and I do not get along. It tickles.” He curled his tail down to the ground like a slide. “Off you get. Mind the bottom.”",
      "You slid all the way down his tail — whooooosh — and shot off the end and landed nose-first in a snowdrift so deep that only your horn was sticking out.",
      "Pipkin landed next to you with a soft <em>pff</em>. When you dug him out, he was perfectly round and perfectly white.",
      "“I'm a snowball now,” he said, with great dignity. “This is my life.”",
      "Bartholomew sang one long low goodbye, and swam away into the morning."
    ],
    choices: [{ t: "Shake off the snow", to: "c4_hills" }]
  },

  c4_hills: {
    art: "🌨️",
    text: [
      "The Frostfern Hills were beautiful in the brittle, glittering way that cold things are beautiful. Ferns made of frost grew in little forests along the ground and chimed when you brushed them.",
      "But the sky was turning a heavy, bruised grey. The wind had started to howl in a way you did not like. And the first flakes of snow were coming sideways.",
      "“That,” said Pipkin, “is a blizzard. I know because I have been worried about blizzards my whole life and I have finally met one.”",
      "Mount Moonwell was a dark shape far ahead. Then the snow thickened, and it vanished."
    ],
    choices: [
      { t: "🦁 Push on through the storm", to: "c4_storm", trait: "brave" },
      { t: "🧠 Dig a snow shelter and wait", to: "c4_shelter", trait: "clever" },
      { t: "👀 Follow the tiny footprints in the snow", to: "c4_tracks", trait: "curious" }
    ]
  },

  c4_storm: {
    art: "❄️",
    give: { cosmetics: ["coat_frost"] },
    text: [
      "You put your head down and walked into the storm.",
      "Snow stung your eyes. The wind pushed and pushed. The whole world went white, and white, and white, until you couldn't tell up from down.",
      "So you lit your horn. You made it glow as bright as you possibly could, a little lantern in all that white, and you kept walking toward nothing, one hoof at a time.",
      { req: { treasure: "t_marble" }, t: "In your pack, the Sky Marble grew warm. You took it out, and the tiny storm inside it pressed right up against the glass, and the big storm outside went suddenly, strangely calm — as if two storms had nodded politely at each other." },
      "When you finally stopped to rest, there was frost all over your coat, sparkling like sugar. It didn't melt. It decided to stay.",
      "And through the snow, quite close, you saw a small square of warm yellow light. A window. And above it, a crooked chimney."
    ],
    choices: [{ t: "Knock on the door", to: "c4_hares" }]
  },

  c4_shelter: {
    art: "⛄",
    give: { treasures: ["t_frostfern"] },
    text: [
      "You had read once (or Pipkin had told you, or you had dreamed it) that snow keeps you warm if you're <em>inside</em> it instead of underneath it.",
      "So you dug. You dug a round little room in the side of a drift, with a low door to keep out the wind, and you and Pipkin crawled inside and curled up together.",
      "It was blue in there, and quiet, and surprisingly snug. The storm roared past outside like a train that had forgotten all about you.",
      "Growing in the wall of your snow-room was a fern made entirely of frost, perfect and delicate, every leaf a tiny feather of ice. When you touched it, it came away in your hoof and did not melt at all.",
      "After a while there was a knock on your snow door.",
      "“Excuse me,” said a polite voice. “Are you lost, or are you camping? Granny wants to know.”"
    ],
    choices: [{ t: "Peek out", to: "c4_hares" }]
  },

  c4_tracks: {
    art: "🐾",
    give: { treasures: ["t_frostfern"] },
    text: [
      "Right in front of your hooves, already filling up with snow, was a line of small footprints. Two long ones. Two round ones. Two long ones. Two round ones.",
      "“Something hopped here,” you said. “Not long ago.”",
      "You followed them. They went around a boulder, under a frost-fern forest (you snagged a frost fern on your way through — it didn't melt), down into a hollow and up the other side, and every time the snow tried to fill them in, you found the next one just in time.",
      "Pipkin rode on your back and called out “LEFT” and “RIGHT” and “I DON'T KNOW” with great enthusiasm.",
      "The tracks ended at a round green door in the side of a hill, under a crooked chimney puffing cheerful smoke."
    ],
    choices: [{ t: "Knock on the round green door", to: "c4_hares" }]
  },

  c4_hares: {
    art: "🐇",
    give: { cosmetics: ["head_bobble"] },
    text: [
      "The door flew open, and you were pulled inside by about thirty small paws.",
      "It was a warren — a whole cozy home dug into the hill, full of round rooms and crackling fires and so many snow hares you lost count at nineteen. There were baby hares on the stairs, hares in the hallway, and one very small hare asleep inside a teapot.",
      "In the middle of it all, in a rocking chair, sat the oldest hare you had ever seen, knitting at tremendous speed.",
      "“I'm Granny Thistledown,” she said, without dropping a stitch. “You're frozen. Sit by the fire. Eat this soup. Put this on.”",
      "“This” was a knitted hat with a big fluffy bobble on top, already exactly your size. You had not seen her start it. You suspected she had knitted it while you were taking your boots off, except you don't have boots.",
      "Behind her chair, a young hare with very long ears was peering at you with wide, guilty eyes."
    ],
    choices: [{ t: "Eat the soup (it's really good soup)", to: "c4_juniper" }]
  },

  c4_juniper: {
    art: "🐰",
    text: [
      "The young hare's name was Juniper, and he was the fastest hare in the Frostfern Hills, and he would not stop looking at your horn.",
      "“You're going up the mountain,” he said finally. “Aren't you.”",
      "“Yes.”",
      "His ears drooped. “I tried that. Last winter. I had a map and everything. I got halfway up and I heard something breathing in the dark, and I ran. I ran so fast I left half my map in a market and didn't even go back for it.”",
      { req: { flag: "mapClue" }, t: "You and Pipkin looked at each other. <em>The fellow in a dreadful hurry.</em>" },
      "He looked at his feet. “Granny says I'm not a coward. Granny is just being nice.”"
    ],
    choices: [
      { t: "💗 “Pipkin is scared of everything, and he's the bravest one I know.”", to: "c4_jun_kind", trait: "kind" },
      { t: "🗺️ Show him the half of the map you're carrying", to: "c4_jun_map", req: { treasure: "t_map" } },
      { t: "🙋 Ask Granny Thistledown what to do", to: "c4_granny" }
    ]
  },

  c4_jun_kind: {
    art: "🦔",
    give: { treasures: ["t_map2"], flags: { juniperBrave: true } },
    text: [
      "“Pipkin is scared of grass,” you said. “And weather. And Tuesdays. He was scared of every single step of this whole journey, and he took every single step anyway.”",
      "Pipkin went pink right up to his spines.",
      "“Being scared isn't the opposite of brave,” you said. “It's the <em>beginning</em> of brave. You can't be brave about something that doesn't scare you.”",
      "Juniper sat up very straight. Then he hopped away, came back, and pushed a folded paper into your hoof. Half a map. The <em>other</em> half.",
      "“The secret way,” he said. “Not up the outside of the mountain. <em>Through</em> it. If I can't go, you should.” He swallowed. “And maybe... next time... I will.”"
    ],
    choices: [{ t: "Unfold it", to: "c4_mapwhole" }]
  },

  c4_jun_map: {
    art: "🗺️",
    give: { treasures: ["t_map2"], flags: { juniperBrave: true } },
    text: [
      "You unrolled the mole's half-map on the rug by the fire.",
      "Juniper made a noise like a squeaky toy. He shot out of the room, shot back in with a folded paper, and laid it down beside yours.",
      "The torn edges matched perfectly. The road that ran off the edge of your half ran straight onto his. The wiggly hills joined up. And where the two halves met, right in the middle, was a small drawing of a door in the side of the mountain, and the words <em>THE SINGING WAY</em>.",
      "“You carried my map all the way here,” said Juniper, staring. “From the market. Without even knowing it was mine.”",
      "“It wanted to come home, I think,” you said.",
      "Juniper sat up very straight. “Then maybe it's not finished,” he said slowly. “And maybe... next time... neither am I.”"
    ],
    choices: [{ t: "Look at the whole map together", to: "c4_mapwhole" }]
  },

  c4_granny: {
    art: "🧶",
    text: [
      "Granny Thistledown's needles slowed down, for the first time since you'd arrived.",
      "“Juniper,” she said, “bring me the map from the wall.” Juniper went, ears drooping, and came back with half a map that had been pinned up beside the clock like a picture.",
      "“You can have it,” Granny said to you, “if you help me with one small thing. I'm knitting mittens for the littlest ones. Each baby hare has <em>four</em> paws, and every paw gets a mitten.”",
      "She nodded at three tiny hares asleep in a basket.",
      "“How many mittens do I need for those three?”"
    ],
    puzzle: {
      q: "Each baby hare has <strong>4 paws</strong>.<br>Every paw needs <strong>1 mitten</strong>.<br>There are <strong>3</strong> baby hares.<br><br>How many mittens?",
      options: ["7", "10", "12", "16"],
      answer: 2,
      hint: "Count the paws one hare at a time: four for the first hare, four more for the second, four more for the third.",
      right: "“Twelve,” said Granny, and finished the twelfth mitten in the exact same second. “Smart as a whip. Juniper, give our guest the map.”",
      wrong: "Granny chuckled. “Close-ish. Count the paws again, love — I'll wait. I'm very good at waiting.”",
      to: "c4_granny_map",
      math: true
    }
  },

  c4_granny_map: {
    art: "🗺️",
    give: { treasures: ["t_map2"] },
    text: [
      "Juniper handed you the map with both paws. His ears were still drooping.",
      "So, very quietly, while Granny was busy with the mittens, you leaned down and said: “If it helps — I'm scared too. I've been scared since Chapter One.”",
      "Juniper's ears went up a little bit. Just a little.",
      "“Really?”",
      "“Really. I just keep going anyway. Pipkin taught me that.”",
      "Pipkin, who was asleep in a mitten, did not hear this, which is a shame, because he would have liked it very much."
    ],
    choices: [{ t: "Unfold the map", to: "c4_mapwhole" }]
  },

  c4_mapwhole: {
    art: "🧭",
    give: { flags: { hasWholeMap: true } },
    text: [
      "The map showed Mount Moonwell, huge and steep and drawn in careful wiggly lines.",
      "Most of the mountain was covered in tiny warnings: <em>ICE</em>, <em>WIND</em>, <em>VERY WIND</em>, <em>NO</em>. But at the bottom, on the north side, someone had drawn a little doorway in the rock — and from it a dotted line wound up and up <em>inside</em> the mountain, through caves drawn like bubbles, all the way to the summit.",
      "Beside the doorway was written: <em>THE SINGING WAY. LISTEN, AND IT WILL LET YOU THROUGH.</em>",
      "“First,” said Granny Thistledown, pointing with a knitting needle, “you have to cross the frozen gorge. Old ice bridge. Very tricky. The stones only hold if you step on them in the right order.”",
      "“What's the right order?” asked Pipkin.",
      "“That,” said Granny, “is what makes it tricky.”"
    ],
    choices: [{ t: "Sleep by the fire, then set out at dawn", to: "c4_gorge" }]
  },

  c4_gorge: {
    art: "🧊",
    text: [
      "In the morning the storm had blown itself out, and the whole world sparkled.",
      "The frozen gorge was a long crack in the earth, so deep you couldn't see the bottom, only blue going down into darker blue. Across it ran a line of flat, round ice stones, floating in the air like stepping stones in a river that wasn't there.",
      "As you came near, the stones began to glow, one after another — a pattern, flickering and fading.",
      "“It's showing us the way,” whispered Pipkin. “Watch carefully. Watch very, very carefully. I'm going to close my eyes now.”"
    ],
    puzzle: {
      kind: "sequence",
      q: "Watch the ice stones light up. Then tap them in the same order to cross!",
      tiles: ["❄️", "💎", "⭐", "🌙"],
      seq: [0, 2, 1, 3, 2],
      start: 3,
      hint: "Say the pictures out loud as they light up — it's easier to remember a little song than a pattern.",
      right: "The last stone rang like a glass bell, and you trotted across the gorge with the whole bridge humming under your hooves. Pipkin opened one eye at the far side. “Are we dead?” “No.” “Oh good.”",
      wrong: "The stone wobbled — just a wobble — and slid you gently back to the start. Ice bridges are fussy, not mean. Watch again.",
      to: "c4_aurora"
    }
  },

  c4_aurora: {
    art: "🌌",
    give: { cosmetics: ["mane_aurora", "wings_aurora"], badges: ["b_memory"] },
    text: [
      "That night, at the foot of the mountain, the sky caught fire.",
      "Not real fire. Ribbons of green and pink and violet light came rippling across the dark, folding and unfolding like curtains in a wind, so huge and so quiet that you forgot to breathe.",
      "“The Sky Lights,” said Pipkin, very softly. “Gran said they're the Moonwell's leftovers. Light that spilled out over the top, a long time ago, and never found its way back down.”",
      "The ribbons came lower. And lower. And then — for one astonishing moment — they swirled down and wrapped around you, through your mane, along your back, and where they touched you, the colours <em>stayed</em>.",
      "You looked down at yourself, glowing green and pink and violet in the dark, and laughed, and the sky rippled as if it was laughing too."
    ],
    choices: [{ t: "Find the Singing Way", to: "c4_end" }]
  },

  c4_end: {
    art: "🏔️",
    endsChapter: "ch4",
    text: [
      "It took you until midnight to find it: a tall, narrow crack in the north face of the mountain, exactly where the map said it would be.",
      "As you came close, a sound drifted out of it. Not wind. Not water. A long, soft, shivering hum, like a hundred glasses being played with wet fingers.",
      "The mountain was <em>singing</em>.",
      "Pipkin looked into the dark crack. Then he looked at you. Then he took a very deep breath.",
      "“Caves,” he said. “Of course it's caves. It was always going to be caves.” And he walked in first.",
      "<strong>— End of Chapter Four —</strong>"
    ],
    choices: [{ t: "💎 Begin Chapter Five", to: "c5_mouth" }]
  }

  }
},

/* ============================================================
   CHAPTER FIVE — THE SINGING CAVES
   ============================================================ */
{
  id: "ch5",
  emoji: "💎",
  title: "The Singing Caves",
  subtitle: "Where every echo answers back",
  requires: "ch4",
  startNode: "c5_mouth",
  nodes: {

  c5_mouth: {
    art: "🕯️",
    text: [
      "Inside the mountain, it was dark. Not ordinary dark. Old dark — the kind that has never once been disturbed.",
      "You lit your horn, and the dark backed away a few steps, politely, and you saw where you were: a tunnel lined with crystals. Thousands of them, pale and pointed, growing out of the walls like frozen grass.",
      "Every time your light touched one, it hummed.",
      { req: { treasure: "t_mushroom" }, t: "In your pack, the Lantern Mushroom suddenly blazed bright as a candle. You looked at Pipkin. Pipkin looked at the ceiling and whistled. “Handy,” you said. “Slightly nosy,” he muttered." },
      { req: { treasure: "t_pebble" }, t: "And the Singing Pebble in your pocket began to hum along with them — one small grey voice in a choir of crystal — as if it had been waiting its whole life to find the rest of its song." },
      "You took a step. The crystals sang a little louder. You took another. Louder still.",
      "The mountain was listening to you walk."
    ],
    choices: [{ t: "Call out “Hello?”", to: "c5_echo" }]
  },

  c5_echo: {
    art: "🗣️",
    text: [
      "“Hello?” you called.",
      "<em>Hello,</em> said the cave. <em>Hello. Hello.</em>",
      "And then, in a small, bright, completely different voice: <em>“Hurry.”</em>",
      "You stopped dead. You knew that voice. You had heard it once before, a whole lifetime ago, across the grey water of the stream on the very first morning.",
      "Something floated out of the crystals. It was about the size of a soap bubble and about as see-through, and it shimmered whenever anyone spoke, like a puddle when you drop a pebble in.",
      "“Hurry,” it said again, in that same small voice, and bobbed in the air in front of your nose, looking extremely pleased with itself."
    ],
    choices: [
      { t: "💗 “It was you! Thank you for warning me.”", to: "c5_ollo_kind", trait: "kind" },
      { t: "🧠 “You can only repeat things… plus one word of your own?”", to: "c5_ollo_clever", trait: "clever" },
      { t: "👀 “What ARE you?”", to: "c5_ollo_curious", trait: "curious" }
    ]
  },

  c5_ollo_kind: {
    art: "🫧",
    text: [
      "“It was you,” you said. “At the stream. You told me to hurry. Thank you for warning me.”",
      "The bubble-creature went pink. Then gold. Then a very happy shade of turquoise.",
      "<em>“Thank you,”</em> it repeated, in your exact voice, and then added in its own: <em>“Friend.”</em>",
      "Pipkin leaned over and whispered, “I think that means you're friends now.”",
      "<em>“Friends now,”</em> agreed the bubble, and bounced off your horn on purpose, twice, just because it could."
    ],
    choices: [{ t: "“What's your name?”", to: "c5_ollo" }]
  },

  c5_ollo_clever: {
    art: "🫧",
    text: [
      "You thought about it. At the stream, the echo had said your own word back — <em>hello</em> — and then one extra word that wasn't yours.",
      "“You can only say things you've heard,” you said slowly. “But you get to add one word of your own at the end. Is that right?”",
      "The bubble spun around three times, delighted. <em>“Is that right,”</em> it said, in your voice. Then, in its own: <em>“Yes!”</em>",
      "“That must make talking very difficult,” you said.",
      "<em>“Very difficult,”</em> it agreed, in your voice. And then, in its own, softly: <em>“Lonely.”</em>"
    ],
    choices: [{ t: "“Then I'll talk lots. What's your name?”", to: "c5_ollo", trait: "kind" }]
  },

  c5_ollo_curious: {
    art: "🫧",
    text: [
      "“What <em>are</em> you?” you asked.",
      "The bubble thought hard. You could see it thinking: it went cloudy in the middle. Then it began to answer, using borrowed bits of other people's voices like a patchwork quilt.",
      "In a frog's voice: <em>“I live in the—”</em> In a hare's voice: <em>“—caves and the—”</em> In a voice that sounded exactly like running water: <em>“—streams, all the way—”</em> In Pipkin's voice: <em>“—to the meadow.”</em>",
      "And then, in its own small voice: <em>“Echo.”</em>",
      "“You're an echo,” said Pipkin, amazed. “An actual echo. A creature echo. I didn't know echoes were <em>people</em>.”",
      "<em>“Echoes were people,”</em> said the echo, in Pipkin's voice, and then in its own: <em>“Obviously.”</em>"
    ],
    choices: [{ t: "“Do you have a name?”", to: "c5_ollo" }]
  },

  c5_ollo: {
    art: "🫧",
    give: { flags: { metOllo: true }, treasures: ["t_echo"] },
    text: [
      "It took a while to work out — echoes can't just <em>say</em> their names — but in the end, by making Pipkin say “hollow” over and over until the echo stopped him halfway, you learned that its name was Ollo.",
      "Ollo had lived in the Singing Caves forever. He travelled through water — through underground streams and rivers, all the way down to Everbloom Meadow — riding along inside the sound of it.",
      "And when the light went out of the water, he had felt it. He'd tried to warn someone. He'd tried for days. You were the only one who heard.",
      "“Will you show us the way up?” you asked.",
      "Before you set off, he pushed a little crystal into your hoof — a clear one, with a tiny bubble of sound trapped inside it. You whispered “thank you” into it, and it whispered back: <em>“thank you... friend.”</em>",
      "<em>“The way up,”</em> said Ollo, in your voice, and zipped off down the tunnel ahead of you, singing every crystal he passed, so that the cave lit up in a long, ringing path of sound."
    ],
    choices: [{ t: "Follow the singing", to: "c5_fork" }]
  },

  c5_fork: {
    art: "🪧",
    text: [
      "The tunnel split three ways. At each opening stood an old wooden sign, painted in neat white letters.",
      "LEFT: <em>THIS WAY UP. HONEST. A VERY GOOD WAY. NO BATS.</em>",
      "MIDDLE: <em>DEFINITELY NOT THIS WAY.</em>",
      "RIGHT: <em>THE MIDDLE SIGN IS TELLING THE TRUTH.</em>",
      "Ollo bobbed in front of the signs, flickering uncertainly. Even an echo can't echo a sign.",
      "“Somebody,” said Pipkin darkly, “has been having fun with paint.”"
    ],
    choices: [
      { t: "🔍 Look at the signs through the Truthglass", to: "c5_truth", req: { treasure: "t_lens" }, trait: "clever" },
      { t: "⬅️ Trust the left sign (it says HONEST)", to: "c5_bats", req: { notFlag: "sawBats" } },
      { t: "⬆️ Take the middle tunnel anyway", to: "c5_lake", trait: "brave" },
      { t: "➡️ Take the right tunnel", to: "c5_puddle", req: { notFlag: "sawPuddle" }, trait: "curious" }
    ]
  },

  c5_truth: {
    art: "🟣",
    give: { flags: { usedTruth: true }, badges: ["b_truth"] },
    text: [
      "You held up the mole's Truthglass and looked at the signs through it.",
      "The left sign — <em>THIS WAY UP. HONEST.</em> — went purple from top to bottom. So purple it was practically shouting.",
      "The right sign went purple too. A smug sort of purple.",
      "The middle sign — <em>DEFINITELY NOT THIS WAY</em> — stayed perfectly, plainly white.",
      "“So the middle sign is telling the truth,” said Pipkin, “and the middle sign says not to go in the middle.” He frowned. “Wait.”",
      "You turned the glass round and looked at the middle sign again, very carefully. Down in the corner, in tiny letters, someone had added: <em>(unless you want to get to the top.)</em>",
      "“Somebody,” said Pipkin, “is <em>very</em> pleased with themselves.”"
    ],
    choices: [{ t: "Go up the middle", to: "c5_lake" }]
  },

  c5_bats: {
    art: "🦇",
    give: { flags: { sawBats: true }, treasures: ["t_batcard"] },
    text: [
      "The left tunnel went down, not up. Then it went down some more. Then it opened into a huge, warm, dark room, and the ceiling was absolutely covered in bats.",
      "Hundreds of them. Hanging upside down. Fast asleep.",
      "“No bats,” whispered Pipkin furiously. “The sign said NO BATS.”",
      "One bat opened one eye. “Oh dear,” she whispered back. “Did the sign say that again? It's those cave sprites. They think it's hilarious. Every week. Up the middle, dear — it's always up the middle.”",
      "Then, because bats are terribly polite, she handed you a small card. It said THANK YOU FOR VISITING in neat writing. It was upside down. Everything bats write is upside down.",
      "You tiptoed out backwards, one hoof at a time, while three hundred bats snored like tiny kettles."
    ],
    choices: [{ t: "Tiptoe back to the signs", to: "c5_fork" }]
  },

  c5_puddle: {
    art: "💦",
    give: { flags: { sawPuddle: true } },
    text: [
      "The right tunnel went exactly four steps and stopped at a wall.",
      "There was a puddle on the floor in front of it. In the puddle, written in pebbles, were the words: <em>HA HA.</em>",
      "Somewhere in the walls you heard a tiny giggle, and then another, like water dripping, and then a lot of shushing.",
      "Ollo flew right up to the wall and said, in a voice borrowed from Granny Thistledown, <em>“Shame on you,”</em> and then in his own voice, <em>“Sprites.”</em>",
      "The giggling stopped. Somebody said “sorry” in a voice like a dripping tap.",
      "“Well,” said Pipkin, turning around. “At least we've ruled it out.”"
    ],
    choices: [{ t: "Go back to the signs", to: "c5_fork" }]
  },

  c5_lake: {
    art: "🛶",
    text: [
      "The middle tunnel climbed and climbed, and then opened out onto the shore of an underground lake.",
      "The water was black and still as a mirror. Above it, the cave roof was hung with crystals as long as trees, each one glowing its own soft colour — red, gold, blue and green.",
      "Tied to a post at the edge was a boat shaped like a leaf, with no oars at all.",
      "Ollo zipped up to the crystals and sang a single note. A crystal answered. Then another. And the leaf-boat drifted out a little way onto the water, all by itself — and stopped.",
      "<em>“The song,”</em> said Ollo, in your voice. And then in his own: <em>“Together.”</em>",
      "He wanted you to sing it with the crystals. To play it back, note for note."
    ],
    puzzle: {
      kind: "sequence",
      q: "Ollo plays the crystal song. Play it back, note for note, to carry the boat across!",
      tiles: ["🔴", "🟡", "🔵", "🟢"],
      seq: [1, 3, 0, 2, 3, 1],
      start: 3,
      hint: "Hum along while the crystals play. Your ears can remember a tune even when your eyes forget the colours.",
      right: "The last crystal rang out, and the whole cave sang the song back to you at once — and the leaf-boat glided across the black water as smooth as a swan, with Ollo riding on the front like a tiny shining figurehead.",
      wrong: "One crystal hummed the wrong note, and the boat bobbed and drifted gently back to shore. Nothing bad. Ollo plays it again, patiently.",
      to: "c5_far"
    }
  },

  c5_far: {
    art: "🏛️",
    give: { cosmetics: ["horn_crystal2"] },
    text: [
      "On the far shore was a room that someone had made.",
      "It was round, with a smooth floor and a high domed ceiling, and every inch of the walls was carved with pictures — very old pictures, worn soft at the edges.",
      "They told a story, going round the room. A mountain. A well at the top. A unicorn, standing beside it, lowering a shining stone into the water. Light pouring out of the well, running down the mountain, across hills, through woods, into a meadow with a stream.",
      "“The first Keeper,” you whispered.",
      "There was one more picture, right at the end, so small you nearly missed it. It showed the bottom of the well, deep underneath the shining stone. And down there, curled up all alone, was a shape. No eyes. No face. Just a soft dark shape, curled up small.",
      "Under it, the carvers had written a riddle."
    ],
    puzzle: {
      q: "“The more light there is, the more of me you'll see.<br>But put out every light — and there's no more of me.<br><br>What am I?”",
      options: ["A candle", "A shadow", "A mirror", "A ghost"],
      answer: 1,
      hint: "Stand next to a lamp and look at the floor. Now turn the lamp off. What disappeared?",
      right: "The carving of the curled-up shape seemed to soften as you said it. You stood there for a long moment, with the crystals humming, thinking about a shadow at the bottom of a well, all on its own for a thousand years.",
      wrong: "The crystals hummed a small, thoughtful note. Riddles are patient. Have another go.",
      to: "c5_chest"
    }
  },

  c5_chest: {
    art: "📦",
    text: [
      "Beside the last carving, set into the floor, was a little stone box with a lid. On the lid was a lock, and the lock was shaped like a five-pointed star.",
      "Beyond it, a narrow stair spiralled up into the dark.",
      { req: { treasure: "t_key" }, t: "You knew that shape. You had carried a key shaped exactly like it all the way from the Whispering Woods." },
      "From somewhere far above, the crystals sang one long, low note — and then went quiet, as if they were holding their breath."
    ],
    choices: [
      { t: "🗝️ Try the star key in the lock", to: "c5_locket", req: { treasure: "t_key" } },
      { t: "🪜 Climb the spiral stair", to: "c5_stair" }
    ]
  },

  c5_locket: {
    art: "🗝️",
    give: { treasures: ["t_locket"], badges: ["b_keymaster"] },
    text: [
      "The star key slid in as smoothly as it had slid into the great door in the woods.",
      "<em>Click.</em>",
      "“It's a <em>Keeper's</em> key,” you breathed. “It was always a Keeper's key. That's why it was so old.”",
      "Inside the box, on a bed of soft grey moss, lay a silver locket shaped like a crescent moon. When you opened it, there was no picture inside. Just a tiny mirror.",
      "You looked into it and saw yourself — your face, your glowing horn — and you understood, all at once, the way you sometimes understand a dream, that it had been waiting for the <em>next</em> Keeper. And that the next Keeper was you.",
      "Pipkin looked into the mirror over your shoulder. “I look worried,” he said. “Good. Accurate.”"
    ],
    choices: [{ t: "Climb the spiral stair", to: "c5_stair" }]
  },

  c5_stair: {
    art: "🪜",
    text: [
      "The stair went up and around, up and around, up and around, until you lost count of the steps and then lost count of the times you'd lost count.",
      "Pipkin's legs gave out somewhere around the middle. You let him ride on your back, and he fell asleep there, snoring softly into your mane.",
      { req: { treasure: "t_moonberry" }, t: "When you got hungry, you ate the last of the moonberries from the grove, and woke Pipkin just long enough to share them. They lit up your mouths from the inside, so that for a while you were both glowing faintly blue, like a pair of very determined lanterns." },
      "Ollo went ahead of you, singing the crystals so you could see where to put your hooves. Every few minutes he would come back and say <em>“Nearly!”</em> in his own little voice. He was lying, but very kindly.",
      "And then, at last, there was cold air on your face. Real air. Outside air.",
      "And a door, made of nothing but starlight."
    ],
    choices: [{ t: "Step out at the top of the world", to: "c5_end" }]
  },

  c5_end: {
    art: "🌑",
    endsChapter: "ch5",
    text: [
      "You came out on the very summit of Mount Moonwell, in the middle of the night, higher than you had ever been in your whole life.",
      "The stars were enormous. The cold was so sharp it sparkled. The whole world lay spread out below you — the Frostfern Hills, the dark woods, and far, far away, a tiny grey thread that was your stream.",
      "In front of you stood a well. A round stone well, old and simple, with no roof and no bucket. It should have been the brightest thing in the sky. It was dark all the way down.",
      "And curled around it — wrapped around the well three times like a sleeping cat around a teapot — was the shape.",
      "It was huge. It was soft and dark like the inside of a closed eye. And deep in the middle of it, very faint, something was glowing, like a heart.",
      "Then two pale lights opened in the dark, and looked at you.",
      "<strong>— End of Chapter Five —</strong>"
    ],
    choices: [{ t: "🌑 Begin Chapter Six", to: "c6_meet" }]
  }

  }
},

/* ============================================================
   CHAPTER SIX — THE SHADOW ON THE MOUNTAIN
   No fight. The "monster" is the Moonwell's own shadow, and
   every way through ends in understanding, not winning.
   ============================================================ */
{
  id: "ch6",
  emoji: "🌑",
  title: "The Shadow on the Mountain",
  subtitle: "At the top of the world",
  requires: "ch5",
  startNode: "c6_meet",
  nodes: {

  c6_meet: {
    art: "👁️",
    text: [
      "The shape lifted its head. Or something like a head. It was hard to tell where any of it began or ended — it was the colour of the space between stars, and it moved the way smoke moves when nobody is blowing on it.",
      "Pipkin had gone completely still on your back. Ollo hid behind your horn.",
      "The two pale lights blinked, slowly.",
      "And then the shape spoke, and its voice was nothing like you expected. It was not huge, or deep, or scary. It was small. It was the smallest voice you had heard on the whole journey.",
      "<em>“Please,”</em> it said. <em>“Please don't make me go back down.”</em>"
    ],
    choices: [
      { t: "🦁 Walk right up to it, so it knows you're not afraid", to: "c6_brave", trait: "brave" },
      { t: "💗 Lie down in the snow, so you're smaller than it is", to: "c6_kind", trait: "kind" },
      { t: "🧠 Think about everything you've learned", to: "c6_clever", trait: "clever" },
      { t: "👀 “What's your name?”", to: "c6_curious", trait: "curious" }
    ]
  },

  c6_brave: {
    art: "🦄",
    text: [
      "Your legs were shaking. You walked forward anyway, one step, two steps, ten, until you were close enough to touch it.",
      "Close up, the dark was cold, but not cruel. Like a shady spot on a hot day.",
      "“I'm not afraid of you,” you said, and it was <em>almost</em> true, which was good enough.",
      "The shape drew back a little, amazed. <em>“Everyone is afraid of me,”</em> it said. <em>“The bats. The hares. The little one who ran away last winter. They hear me breathing in the dark and they run.”</em>",
      "“I nearly ran,” you admitted. “But I wanted to hear what you had to say first.”"
    ],
    choices: [{ t: "“So tell me.”", to: "c6_story" }]
  },

  c6_kind: {
    art: "❄️",
    text: [
      "You lay down in the snow. Slowly. Until your chin was on your hooves and you were looking <em>up</em> at it instead of down.",
      "Pipkin climbed off your back and, after a moment of thinking very hard about it, lay down too.",
      "The shape went very quiet.",
      "<em>“Why did you do that?”</em> it whispered.",
      "“You sounded frightened,” you said. “When I'm frightened, I don't like it when big things stand over me.”",
      "The dark rippled, all the way along its huge, soft body, the way a cat ripples when you stroke it the right way. <em>“Nobody,”</em> it said, <em>“has ever been gentle with me before.”</em>"
    ],
    choices: [{ t: "“Will you tell me what happened?”", to: "c6_story" }]
  },

  c6_clever: {
    art: "🧠",
    text: [
      "You stood very still and let all the pieces drift together in your head.",
      "The carving at the bottom of the well. The riddle: <em>the more light, the more of me.</em>",
      { req: { flag: "knowsGloam" }, t: "Bartholomew's words: <em>something slipped down into the dark at the bottom of the well, just as the light came pouring out of the top.</em> <em>That thing was shy.</em>" },
      "The light in the middle of it, glowing faint, like a heart.",
      "“You're the Moonwell's shadow,” you said slowly. “Every light makes a shadow. The brighter the light, the darker the shadow. And the Moonwell is the brightest light in the world.”",
      "The two pale lights went very wide.",
      "<em>“No one has ever worked that out,”</em> it said. <em>“Not in a thousand years.”</em>"
    ],
    choices: [{ t: "“Tell me the rest.”", to: "c6_story" }]
  },

  c6_curious: {
    art: "❓",
    text: [
      "“What's your name?” you asked.",
      "The shape went so still it was like looking at a hole in the night.",
      "<em>“I don't have one,”</em> it said at last. <em>“Nobody ever asked. You need someone to ask, to have a name.”</em>",
      "“Well, I'm asking,” you said.",
      "It thought about that for a long time. The stars wheeled slowly overhead.",
      "<em>“The hares call this time of evening the gloaming,”</em> it said shyly. <em>“The in-between time. Not day and not night. I always liked that word. I used to hear it, all the way down in the dark.”</em>",
      "“Gloam,” said Pipkin, from your back. “What about Gloam?”",
      "<em>“Gloam,”</em> said the shape, trying it out. And then, very quietly, as if it might break: <em>“Yes. I would like that.”</em>"
    ],
    choices: [{ t: "“Gloam — what happened?”", to: "c6_story", set: { namedGloam: true } }]
  },

  c6_story: {
    art: "🌑",
    give: { flags: { heardGloam: true } },
    text: [
      "And so it told you.",
      "It was the Moonwell's shadow. Every light makes a shadow, and the Moonwell's light was so bright that its shadow had nowhere to go — except down. Down to the very bottom of the well, under the shining Moonstone, where it had lived for a thousand years.",
      "It had never seen the sky. It had only heard about it — through the water, through the stone, through the songs that drifted down from the world above. The hares. The whales. The frogs in the market. Rain.",
      "<em>“Then one night I pushed the stone,”</em> said the shadow. <em>“Just a little. Just to look. And it came out, and I came out, and I saw — oh. I saw the </em>stars<em>.”</em>",
      "Its whole body shivered, remembering.",
      "<em>“And then everything went dark. The rivers. The grass. All of it. And I knew it was my fault. But if I put the stone back, I go back down. Forever. And I'm so </em>tired<em> of the dark.”</em>",
      "Deep inside it, the Moonstone glowed — fainter than before. Colder.",
      "Behind you, very softly, your Hush Bell rang. A Hush Bell rings for anyone who needs, more than anything, to be heard."
    ],
    choices: [
      { t: "📜 Read Bramblewick's poem out loud", to: "c6_poem", req: { treasure: "t_poem" } },
      { t: "💗 “What do you want? What do you really want?”", to: "c6_want", trait: "kind" },
      { t: "🧠 “What if there's a way for BOTH of you?”", to: "c6_want", trait: "clever" }
    ]
  },

  c6_poem: {
    art: "📜",
    give: { badges: ["b_poet"], flags: { readPoem: true } },
    text: [
      "You didn't know why. It just felt like the right moment. You took out Bramblewick's poem — the page he'd torn out and pressed into your hoof in the Whispering Woods — and read it aloud, into the cold, under the stars.",
      "It was about a mountain. You hadn't noticed that before. A mountain with a well of light, and the light pouring out, and everyone below it warm and glad.",
      "Eight lines. Eight lines that rhymed.",
      "And the ninth line, the one that had haunted Bramblewick for eleven years, the one that wouldn't rhyme no matter what he did:",
      "<em>“And nobody, ever, thought to ask the dark.”</em>",
      "You stopped. The ninth line hadn't been wrong at all. It didn't rhyme because it wasn't finished. It was a <em>question</em> — one that had been waiting for somebody to come all this way and actually ask it.",
      "So you did."
    ],
    choices: [{ t: "“What do you want?”", to: "c6_want" }]
  },

  c6_want: {
    art: "🌌",
    text: [
      "<em>“What do I want?”</em> said the shadow, as though nobody had ever put those words together before.",
      "It looked up. You looked up with it.",
      "The sky above Mount Moonwell was the clearest sky in the world. Without the well's light drowning them out, there were more stars than you had ever seen — thousands upon thousands, in rivers and clouds and sprinkles, so many that the dark between them looked dusty with light.",
      "<em>“I want to see this,”</em> said the shadow. <em>“Not always. I know the light has to come back. Everyone needs it. Just — sometimes.”</em>",
      "It went quiet. Then, shyly: <em>“The frogs sing about pictures in the stars. I never understood what they meant. I've only been looking for a few nights, and I can't find a single one.”</em>",
      "Pipkin sat up very straight on your back. “Oh! I can show you one,” he said. “Gran showed me. There's one that looks like a hedgehog.”",
      "“There is <em>not</em>,” you said.",
      "“There <em>is</em>,” said Pipkin. “Gran called them constellations — pictures made of stars. Look. Start at the bright one.”"
    ],
    puzzle: {
      kind: "stars",
      q: "Help Pipkin show the shadow a star-picture! Tap the stars in order, starting at number 1.",
      points: [[12,68],[15,53],[25,39],[39,29],[55,25],[69,29],[79,39],[93,55],[81,63],[61,69],[35,71]],
      close: true,
      extra: [[[15,53],[6.4,50.3]],[[20.0,46.0],[12.3,41.4]],[[25,39],[18.6,32.6]],[[32.0,34.0],[27.4,26.3]],[[39,29],[36.3,20.4]],[[47.0,27.0],[46.3,18.0]],[[55,25],[56.1,16.1]],[[62.0,27.0],[64.8,18.4]],[[69,29],[73.3,21.1]],[[74.0,34.0],[79.6,27.0]],[[35,71],[34,80]],[[61,69],[62,78]]],
      eye: [82, 47],
      hint: "Look for the small number next to each star. After 1 comes 2 — the next one along.",
      right: "The last line joined up — and there, hanging in the sky above Mount Moonwell, was a hedgehog. A round little star-hedgehog with a pointy little snout and a back full of spiky star-spines, as clear as anything. Pipkin was so proud he had to lie down. And the shadow made a sound you had never heard before: a small, astonished laugh.",
      to: "c6_idea"
    }
  },

  c6_idea: {
    art: "💡",
    give: { badges: ["b_stars"] },
    text: [
      "The shadow could not stop looking at the star-hedgehog. Then it found another picture all by itself (it said it was a teapot; it was not a teapot; nobody said so).",
      "And as you watched it — this enormous, lonely, gentle thing, finding pictures in the sky for the very first time — an idea arrived in your head all at once, like a door opening.",
      "“The light doesn't have to shine <em>every</em> night,” you said.",
      "Everyone looked at you. Even Ollo.",
      "“What if the Moonwell rests one night a month? Just one. On that night, you come up and see the stars, and fly wherever you like. And every other night, the light comes back, and runs down the mountain, and everyone's warm and glad.”",
      "“And everyone down below,” said Pipkin slowly, “would look up on that one night and see the moon go dark, and they'd know.”",
      "“They'd know it was your night,” you said to the shadow. “Your turn.”",
      "The shadow did not say anything. But it began, very slowly, to uncurl from around the well."
    ],
    choices: [{ t: "Wait", to: "c6_stone" }]
  },

  c6_stone: {
    art: "🤍",
    text: [
      "The shadow unwound itself from the well, one long soft loop at a time.",
      "And then, from deep inside itself — very carefully, the way you'd carry something you loved — it brought out the Moonstone.",
      "It was the size of an apple, round and pearly, and it was so cold now that frost had grown all over it in tiny white feathers. Its light was barely a flicker. Like a candle at the very end of its wick.",
      "<em>“One night a month,”</em> the shadow said. <em>“Promise?”</em>",
      "“I promise,” you said. “And I'll come up and visit. And I'll tell everyone your name.”",
      { req: { flag: "namedGloam" }, t: "<em>“Gloam,”</em> it said, and you could hear that it was smiling, though it had no mouth to smile with. <em>“My name is Gloam.”</em>" },
      { req: { notFlag: "namedGloam" }, t: "<em>“I don't have a name,”</em> it said. “You do now,” said Pipkin firmly. “Gloam. The hares say the gloaming is the in-between time, not day and not night. That's you. I've decided.” And the shadow rippled all over, the way a cat does, with pure happiness." },
      "It set the Moonstone down in the snow in front of your hooves. And then it waited, to see what you would do."
    ],
    choices: [
      { t: "💧 Give the well its first drop — the Everdew Drop", to: "c6_dew", req: { treasure: "t_dewdrop" } },
      { t: "🦄 Touch the stone with your horn", to: "c6_horn" }
    ]
  },

  c6_dew: {
    art: "💧",
    give: { flags: { usedDew: true }, badges: ["b_firstdrop"] },
    text: [
      "You remembered the dewdrop. The one that had rolled off a reed and onto your nose on the very first morning, humming, and had wanted so badly to come with you.",
      "Now you knew why.",
      "You took it out, and it sat on your hoof, humming its low note — the very same note your horn hummed, the very same note the Moonstone was trying to hum, faint and frozen.",
      "You let it fall into the well.",
      "It dropped a long, long way. And then, from far below, you heard a tiny <em>plink</em> — and the whole well filled up with a sound like a breath being let out after a thousand years.",
      "The frost on the Moonstone melted all at once."
    ],
    choices: [{ t: "Lift the stone into the well", to: "c6_light" }]
  },

  c6_horn: {
    art: "🦄",
    text: [
      "You bent your head and touched the very tip of your horn to the frozen Moonstone.",
      "It was so cold that it hurt. You held it there anyway.",
      "And you understood, finally, why your horn had woken up on the very same morning the light went out. It wasn't a coincidence. The turtle had been right. It was an <em>appointment</em>. When the stone came out, its light had to go somewhere — and a little of it had gone into you.",
      "So you gave it back.",
      "Light ran out of your horn and into the stone like warm water into a cold bath. The frost melted all at once. The stone began to glow — then shine — then <em>blaze</em>."
    ],
    choices: [{ t: "Lift the stone into the well", to: "c6_light" }]
  },

  c6_light: {
    art: "✨",
    give: { treasures: ["t_shadow"], cosmetics: ["coat_moon", "neck_gloam"] },
    text: [
      "You lifted the Moonstone in your teeth and dropped it into the Moonwell.",
      "For one heartbeat, nothing.",
      "Then the light came.",
      "It came up out of the well like a fountain — white and silver and gold — straight up into the sky, so bright the stars blinked. And then it spilled over the top of the well and began to <em>run</em>. Down the mountain. Through the Singing Caves, where every crystal at once burst into song. Out across the snow, where the hares came tumbling out of their warren to cheer. Through the Whispering Woods. Over the Cloud Market, where four hundred lanterns blazed back to life.",
      "All the way down, down, down, to a small grey stream in a meadow far away — which flickered, and sparkled, and <em>shimmered</em>.",
      "Ollo went streaking off down the mountain inside the light, singing at the top of his voice.",
      "And the shadow — Gloam — leaned close one last time before it sank down to rest. It laid something in front of you: a small, soft scrap of darkness, folded up like a handkerchief.",
      "<em>“For when the night feels too big,”</em> it whispered. <em>“A bit of me. It keeps you company. Not a nightlight. A night-friend.”</em>",
      "Then it slipped down into the well, into the glow, and you heard it, from far away, sigh like someone settling into a warm bed. Not sad. Just waiting for its turn."
    ],
    choices: [{ t: "Stand on top of the world and watch the light run home", to: "c6_end" }]
  },

  c6_end: {
    art: "🌕",
    endsChapter: "ch6",
    text: [
      "You stood at the top of Mount Moonwell with the light pouring past your hooves, and Pipkin on your back, and the stars still bright above you, and you looked down at the whole shining world.",
      "Your horn was glowing again. Softer than before, but steadier. Like a lamp in a window, waiting for someone to come home.",
      "“We did it,” said Pipkin, in a small, amazed voice. “We actually — I can't believe — we <em>did</em> it.”",
      "“<em>You</em> did it,” you said. “You found the star-hedgehog.”",
      "Pipkin thought about this for a long time.",
      "“Yes,” he said finally. “Yes, I did, didn't I.” And then he fell asleep, right there on your back, the way you do when you have been brave for far too long.",
      "<strong>— End of Chapter Six —</strong>"
    ],
    choices: [{ t: "🌅 Begin the final chapter", to: "c7_dawn" }]
  }

  }
},

/* ============================================================
   CHAPTER SEVEN — THE MORNING THE LIGHT CAME HOME
   The victory lap. Almost every friend and treasure from the
   whole story comes back here, so her earlier choices pay off.
   ============================================================ */
{
  id: "ch7",
  emoji: "🌅",
  title: "The Morning the Light Came Home",
  subtitle: "Everyone you met, all in one place",
  requires: "ch6",
  startNode: "c7_dawn",
  nodes: {

  c7_dawn: {
    art: "🌄",
    text: [
      "The sun came up over the top of the world, pink and gold, and found you still standing there.",
      "The Moonwell glowed softly beside you, quiet and content. Far below, the light was still running down the mountain, making the snow sparkle.",
      "Pipkin woke up, yawned, looked over the edge of the summit, and said, “Oh. Oh no. How do we get <em>down</em>?”",
      "It was an excellent question."
    ],
    choices: [
      { t: "🪽 Spread your wings and fly", to: "c7_fly", trait: "brave" },
      { t: "🎶 Hold the whale-song shell up to the wind", to: "c7_whale", req: { treasure: "t_shell" }, trait: "kind" },
      { t: "🛷 Slide all the way down on your tummy", to: "c7_slide", trait: "curious" }
    ]
  },

  c7_fly: {
    art: "🪽",
    give: { cosmetics: ["wings_star"] },
    text: [
      "You had wings now. You weren't completely sure when that had happened. Somewhere between a star-shaped key and a sky full of colours, they had simply become a part of you.",
      "You had never actually flown with them. Not really. Not from the top of a mountain.",
      "“Hold on,” you told Pipkin.",
      "“I am ALREADY holding on,” said Pipkin.",
      "You ran three steps and jumped off the top of the world.",
      "For one terrible second you dropped like a stone — and then your wings caught the morning wind, and swept, and <em>lifted</em>, and you were flying. Really flying. Swooping down the mountainside with the light, and the light seemed to stick to your feathers, until they were shining like starlight.",
      "Pipkin screamed the whole way down. Later he said it was a happy scream. It was mostly a happy scream."
    ],
    choices: [{ t: "Swoop down toward the hills", to: "c7_hills" }]
  },

  c7_whale: {
    art: "🐋",
    give: { cosmetics: ["aura_moon"] },
    text: [
      "You held up the spiral shell, and the wind blew across the top of it, and it sang. It sang your silly goat song, slow and deep and enormous.",
      "From somewhere far away, a much bigger voice sang it back.",
      "Bartholomew came rising up over the edge of the mountain like a sunrise made of cloud, beaming all over his huge soft face. “I heard you!” he boomed. “Didn't think the mountain wind would mind <em>today</em>. Today, nobody minds anything.”",
      "You climbed aboard, and the whale swam out over the edge of the world, and moonlight-silver sparkles from the well drifted after you and tangled in your mane like tiny moons.",
      "“This,” said Pipkin, lying flat on his back on the whale, “is much better than walking.”"
    ],
    choices: [{ t: "Glide down toward the hills", to: "c7_hills" }]
  },

  c7_slide: {
    art: "🛷",
    give: { cosmetics: ["hoof_frost"] },
    text: [
      "You lay down on your tummy at the very top of the snowy slope.",
      "“No,” said Pipkin.",
      "“Yes,” you said.",
      "“<em>No</em>,” said Pipkin, climbing onto your back and holding on with all four paws.",
      "You pushed off.",
      "It was the fastest, wildest, most wonderful thing that has ever happened to anyone. You flew down the mountain in a spray of sparkling snow, whooping, spinning, bouncing over bumps, leaving a long glittering trail behind you like a comet. Pipkin's spines were flat back in the wind. His mouth was open in a perfect O.",
      "You came to a stop in a soft drift at the bottom, with frost all over your hooves, glittering.",
      "Pipkin lay very still for a while. Then he said, in a small voice, “Can we do it again?”"
    ],
    choices: [{ t: "Shake off the snow and head for the hills", to: "c7_hills" }]
  },

  c7_hills: {
    art: "🐇",
    give: { treasures: ["t_mitten"] },
    text: [
      "The whole warren was waiting for you on the hilltop in the Frostfern Hills. Thirty hares. Forty. You lost count again.",
      "Granny Thistledown stood in front, knitting. She did not stop knitting. But she did, very slightly, smile.",
      { req: { flag: "juniperBrave" }, t: "And beside her stood Juniper, with a backpack on and his ears straight up. “I'm going up the mountain next month,” he announced. “On the dark night. To meet Gloam properly. I've decided.” Granny didn't say anything, but she knitted a little faster, and she looked very proud." },
      "Granny held out one small knitted mitten, striped like a sunrise.",
      "“For your friend,” she said, nodding at Pipkin. “Hedgehogs get cold paws. Nobody ever thinks of hedgehogs.”",
      "Pipkin put it on. It was much too big. He refused to take it off for the rest of the day."
    ],
    choices: [{ t: "Wave goodbye and fly on, toward the woods", to: "c7_woods" }]
  },

  c7_woods: {
    art: "🌲",
    give: { treasures: ["t_poem2"] },
    text: [
      "In the Whispering Woods, the trees were whispering again. But not questions, this time. Just a kind of happy, rustling hum, like a crowd waiting for a parade.",
      "Bramblewick was sitting on his mushroom, exactly where you'd left him, with ink on his paws and a brand new page in his book.",
      "He looked up, and his scowl fell right off his face.",
      { req: { flag: "readPoem" }, t: "“You read it,” he said. “Didn't you. I felt it. Eleven years, and I felt the ninth line <em>finish</em>.” He blinked very rapidly. “It wasn't supposed to rhyme. It was supposed to be <em>asked</em>.”" },
      { req: { notFlag: "readPoem" }, t: "“The light's back,” he said. “And last night, at exactly the moment it came back, I finally understood my ninth line. Eleven years! It wasn't supposed to rhyme at all. It was a question. Somebody just had to go and <em>ask</em> it.”" },
      "He tore out the new page and held it out to you. It was a poem — a whole poem, start to finish — about a unicorn with a brand-new horn and a hedgehog who was scared of everything, climbing a mountain to talk to the dark.",
      "Every single line of it rhymed.",
      "“Do try,” said Bramblewick gruffly, “not to cry on it. It took me all night.”"
    ],
    choices: [{ t: "Fly on to the gorge", to: "c7_bridge" }]
  },

  c7_bridge: {
    art: "🧶",
    text: [
      "At the rickety bridge over the gorge, Grunda the troll was still knitting.",
      "She looked up as you landed. She looked at the shining stream below. She looked at the light in the trees.",
      "“Huh,” she said. Which, from Grunda, was practically a parade.",
      "Then she reached into her jar of four hundred shiny things, rummaged around, and held out the strand of your mane — the glittering one you'd paid her with, back at the start of everything.",
      "“Toll's waived,” she said. “For heroes. Don't tell anyone. I have a reputation.”",
      "She went back to her knitting. But she was humming, and the needles were going <em>click-click-click</em> in time with the stream."
    ],
    choices: [{ t: "On to the Cloud Market", to: "c7_market" }]
  },

  c7_market: {
    art: "🏮",
    give: { cosmetics: ["neck_feathers"] },
    text: [
      "The Cloud Market had never been so bright. Every lantern was blazing. The frog band was playing something enthusiastic and only <em>slightly</em> wrong.",
      "And swooping down out of the clocktower came Vex the magpie — with three small fluffy magpie chicks wobbling along behind her, flapping as hard as they could.",
      { req: { flag: "vexFriend" }, t: "“They hatched!” she called. “The night the light came back. All three at once. Warm as toast.” She landed on your horn and looked you right in the eye. “I gave everything back, too. Every shiny thing. Told you I would. Nobody believes that.” “I believed it,” you said. And Vex, the fiercest magpie in the sky, went a bit pink around the beak." },
      { req: { notFlag: "vexFriend" }, t: "“They hatched,” she said, a bit gruffly, landing on a lantern. “The night the light came back. That's what all the shiny things were for, you know. Keeping my eggs warm. I've given them all back now.” She ruffled her feathers. “Sorry about your bell.”" },
      "The three chicks tumbled over to you and each dropped something at your hooves: a tiny black-and-white feather, perfectly clean, their very first. Then they fell over, because they were very new.",
      "The market keeper threaded the feathers onto a ribbon and tied it round your neck. “There,” she said. “Magpies only give away their first feathers to family. Mind the gap.”"
    ],
    choices: [{ t: "Head home to the meadow", to: "c7_meadow" }]
  },

  c7_meadow: {
    art: "🌈",
    text: [
      "And then you were home.",
      "Everbloom Meadow lay spread out in the late afternoon sun, and it was <em>glowing</em>. Every blade of grass wore a little crown of light. The pond was shimmering. And the stream — your stream — was sparkling and humming and chuckling over its stones, brighter than you had ever seen it.",
      "Everyone was there. Everyone. The forty sparrows from the willow tree. The lark. Frogs from the market, who had come down on a dandelion seed. Bats, who had come out in the daytime specially, wearing tiny sunglasses. The mole, also in sunglasses.",
      "Somebody had hung lanterns in the willow tree. Somebody had made a cake. Somebody had made it slightly wrong, which was clearly the frogs.",
      { req: { treasure: "t_compass" }, t: "You took out the Wandering Compass — the one that points to whatever you miss most. The needle spun round and round and round, and then stopped, and pointed at nothing in particular. You didn't miss anything any more. Everything you loved was right here." },
      "It was a party. It was, it turned out, a party for <em>you</em>."
    ],
    choices: [
      { t: "🌰 Give Pipkin back his lucky acorn", to: "c7_acorn", req: { treasure: "t_acorn" }, trait: "kind" },
      { t: "💃 Dance until your hooves glow", to: "c7_party", trait: "brave" },
      { t: "📖 Tell everyone the whole story", to: "c7_party", trait: "clever" }
    ]
  },

  c7_acorn: {
    art: "🌳",
    give: { cosmetics: ["head_acorn"], badges: ["b_lucky"] },
    text: [
      "You found Pipkin hiding behind the cake, because the party was very loud.",
      "You took out the lucky acorn — the slightly damp one he'd given you on the very first morning, when he was too frightened to breathe — and held it out.",
      "“It worked,” you said. “You said you'd never tested it. Well. We tested it.”",
      "Pipkin stared at it. Then — very carefully, the way you'd do something important — he dug a little hole beside the stream and planted it.",
      { req: { treasure: "t_cloudpuff" }, t: "You took out the bottled cloud from the market and shook it. It rained, very slightly, right on top of the acorn." },
      "The shimmering stream-water soaked into the earth. There was a pause. Then a green shoot poked up. Then a sapling. Then, in about the time it takes to sneeze, a whole young oak tree stood beside the stream, with leaves that glowed faintly gold at the edges, and acorns growing on it that hummed when the wind blew.",
      "Pipkin looked up at it for a long time.",
      "“It's lucky,” he said, in a wobbly voice. “It was always lucky. I just hadn't tested it.”"
    ],
    choices: [{ t: "Go back to the party", to: "c7_party" }]
  },

  c7_party: {
    art: "🎉",
    give: { cosmetics: ["aura_confetti"] },
    text: [
      "You danced until your hooves glowed. You told the whole story, start to finish, three times, and each time it got a little bit bigger, especially the bit with the bats.",
      "The frogs played. The bats danced, extremely badly, upside down from the willow. The sparrow who had called you rude on the very first morning flew down, landed on your nose, blinked twice, and said:",
      "“...Fine. <em>Fine.</em> Well done.”",
      "Then he flew off, muttering, and you could tell it was the nicest thing he had ever said to anyone.",
      "Somebody put a party hat on you. You kept it on.",
      "Then, as the sky turned gold and pink and the soft blue of twilight, everybody went quiet. Because someone was coming up the meadow. Someone very large, and very slow, and very, very old."
    ],
    choices: [{ t: "Turn and look", to: "c7_turtle" }]
  },

  c7_turtle: {
    art: "🐢",
    text: [
      "It was the turtle from the edge of the Cloud Market — the one who had told you about the Moonstone, and called you an <em>appointment</em>. How she had got down from the sky, nobody knew. Turtles have their ways.",
      "She walked right up the middle of the meadow, past the cake, past the frogs, past the bats in their sunglasses, until she was standing in front of you.",
      "“Well now,” she said. “Look at you. Right on time.”",
      "She lowered her enormous head and set something on the grass at your hooves: a thin silver circlet with a small crescent moon at the front, glowing softly, the same pearly light as the Moonstone.",
      "“A thousand years ago,” she said, “a unicorn put the Moonstone in the well, and looked after the light, and looked after everyone it touched. She was called the Keeper. There has not been a Keeper since.” She blinked, very slowly. “Until now.”",
      "Pipkin made a noise like a kettle.",
      "“Keeper of the Moonwell,” said the turtle. “If you'll have the job.”"
    ],
    choices: [
      { t: "🌙 “I'll have it.”", to: "c7_keeper" },
      { t: "🦔 “Only if Pipkin can be the Keeper's Assistant.”", to: "c7_keeper", trait: "kind", set: { pipkinAssistant: true } }
    ]
  },

  c7_keeper: {
    art: "👑",
    give: { cosmetics: ["head_keeper", "horn_keeper"], badges: ["b_keeper"] },
    text: [
      "You bowed your head, and the turtle placed the circlet on it, just behind your horn.",
      "The moment it touched you, your horn blazed — brighter than ever before, a clear, warm, silver-gold light that lit up the whole meadow, and the stream sang, and every single creature there cheered so loudly that the willow tree shook.",
      { req: { flag: "pipkinAssistant" }, t: "The turtle looked down at Pipkin. “Keeper's Assistant,” she said gravely. “An important job. Mostly worrying.” Pipkin stood up so straight he was nearly a whole inch taller. “I,” he said, “am <em>extremely</em> qualified.”" },
      "And then, high above the meadow, the first star came out.",
      "And then — just for a moment, so quick you might have imagined it — something huge and soft and dark rippled across the sky in front of the moon, like a wave. Like somebody very far away, waving hello.",
      "Everyone looked at you.",
      "You looked up, and waved back."
    ],
    choices: [{ t: "✨ The End", to: "c7_end" }]
  },

  c7_end: {
    art: "🌙",
    endsChapter: "ch7",
    text: [
      "That night you slept in the long grass of Everbloom Meadow, exactly where you had woken up on the morning your horn woke up.",
      "Pipkin curled up against your chest like a small warm pinecone, wearing one enormous striped mitten.",
      "The stream hummed. The stars came out one at a time. You counted them, and this time you didn't lose your place at all.",
      "Once every month after that, on one dark night, the moon went out. And all across the land, the hares and the frogs and the bats and the badgers and the trolls looked up and said, <em>“There goes Gloam,”</em> and smiled.",
      "And on that night, every month, a unicorn could be seen at the top of Mount Moonwell, sitting beside an enormous friendly shadow, pointing out pictures in the stars.",
      "Mostly hedgehogs.",
      "<strong>— The End —</strong>"
    ],
    choices: [{ t: "🌟 See your Legend", to: "c7_legend" }]
  },

  c7_legend: {
    art: "🏆",
    legend: true,
    text: [
      "The whole story, all seven chapters, from the very first tingle to the very last star. Here is how you did it."
    ],
    choices: [{ t: "💌 Wait — there's one more thing…", to: "c7_letter" }]
  },

  /* The very last page. Edit the words in "letter" to change the note. */
  c7_letter: {
    art: "💌",
    letter: {
      lines: ["You did it!", "I'm proud of you!"],
      sign: "Love, Dad"
    },
    text: [
      "Tucked inside the very back cover of the storybook, there is an envelope. It has your name on it."
    ],
    choices: [
      { t: "🎠 Dress up in the Stable", to: "c7_letter", goStable: true },
      { t: "🗺️ Replay a chapter and find the paths you missed", to: "c7_letter", goMap: true }
    ]
  }

  }
}


  ]
};
