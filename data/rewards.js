/* ============================================================
   REWARDS: cosmetics, treasures, and badges
   ============================================================ */

/* ---------- COSMETICS ----------------------------------------
   Slots are drawn in this order by the unicorn renderer.
   "free: true" means she starts with it already unlocked.
   ------------------------------------------------------------ */

const COSMETICS = {
  coat: { label: "Coat", emoji: "🎨", items: [
    { id:"coat_snow",   name:"Snowdrift",     emoji:"🤍", free:true,  coat:"#FFFBFD", shade:"#F0E3EE", line:"#D9C4D6" },
    { id:"coat_rose",   name:"Rose Petal",    emoji:"🌸", free:true,  coat:"#FFE2EC", shade:"#F7C8DA", line:"#E0A4BE" },
    { id:"coat_lav",    name:"Lavender Dusk", emoji:"💜", free:true,  coat:"#EADCFF", shade:"#D6C2F5", line:"#B79FE0" },
    { id:"coat_mint",   name:"Mint Meadow",   emoji:"🌿", coat:"#DCF7E9", shade:"#BFEBD6", line:"#96CFB6" },
    { id:"coat_butter", name:"Buttercream",   emoji:"🧈", coat:"#FFF3D6", shade:"#FAE3AE", line:"#DEC287" },
    { id:"coat_sky",    name:"Summer Sky",    emoji:"🩵", coat:"#DBF0FF", shade:"#BADFF8", line:"#8FC0E0" },
    { id:"coat_peach",  name:"Peach Glow",    emoji:"🍑", coat:"#FFE6D6", shade:"#FCCBAE", line:"#E3A883" },
    { id:"coat_mid",    name:"Midnight Blue", emoji:"🌌", coat:"#3B3F6B", shade:"#2C2F52", line:"#1E2039", dark:true },
    { id:"coat_storm",  name:"Storm Cloud",   emoji:"☁️", coat:"#C9CEDA", shade:"#AEB4C4", line:"#8890A3" },
    { id:"coat_cocoa",  name:"Cocoa Bean",    emoji:"🤎", coat:"#C99A76", shade:"#B2825E", line:"#8E6244" },
    { id:"coat_frost",  name:"Frost Opal",    emoji:"🧊", coat:"#E4F4FF", shade:"#C8E4F7", line:"#9CC4E0" },
    { id:"coat_moon",   name:"Moonlit Silver",emoji:"🌕", coat:"#EEF1FA", shade:"#D5DBEC", line:"#A9B3CF" },
    { id:"coat_gold",   name:"Golden Hour",   emoji:"🌇", coat:"#FFE9BC", shade:"#F8D38E", line:"#D9AE62" }
  ]},

  mane: { label: "Mane", emoji: "💫", items: [
    { id:"mane_sunrise", name:"Sunrise",     emoji:"🌅", free:true, style:"flow", c1:"#FFB3C9", c2:"#FFD59E", c3:"#FF8FB1" },
    { id:"mane_ocean",   name:"Ocean Song",  emoji:"🌊", free:true, style:"flow", c1:"#7FD8F0", c2:"#9BB8F5", c3:"#5EC3E6" },
    { id:"mane_candy",   name:"Cotton Candy",emoji:"🍭", free:true, style:"curl", c1:"#FFC2E8", c2:"#C9B6FF", c3:"#FF9FDC" },
    { id:"mane_rainbow", name:"True Rainbow",emoji:"🌈", style:"flow", c1:"#FF8A8A", c2:"#FFD36E", c3:"#7FE3A8", c4:"#7FC4F5", c5:"#C79BF5", rainbow:true },
    { id:"mane_star",    name:"Starlight",   emoji:"⭐", style:"flow", c1:"#4A5390", c2:"#8E9BE8", c3:"#DCE3FF", sparkle:true },
    { id:"mane_meadow",  name:"Wildflower",  emoji:"🌼", style:"curl", c1:"#A8E6A1", c2:"#FFE690", c3:"#7FD489" },
    { id:"mane_ember",   name:"Ember",       emoji:"🔥", style:"flow", c1:"#FF9A5B", c2:"#FFD07A", c3:"#F26D4E" },
    { id:"mane_frost",   name:"Frostfall",   emoji:"❄️", style:"curl", c1:"#D6F2FF", c2:"#AEE0F5", c3:"#EAF9FF", sparkle:true },
    { id:"mane_moss",    name:"Deep Forest", emoji:"🍃", style:"curl", c1:"#5EA87A", c2:"#8CCB93", c3:"#3F7D5C" },
    { id:"mane_plum",    name:"Plum Twilight",emoji:"🍇",style:"flow", c1:"#9B6BC4", c2:"#D2A0E8", c3:"#7A4CA0" },
    { id:"mane_aurora",  name:"Sky Lights",  emoji:"🌌", style:"flow", c1:"#6FF0B4", c2:"#F59BD8", c3:"#3FC8B0", c4:"#B99BFF", c5:"#8FE7FF", rainbow:true, sparkle:true },
    { id:"mane_crystal", name:"Cave Crystal",emoji:"💠", style:"curl", c1:"#9FE6F2", c2:"#E2D4FF", c3:"#6CC8DD", sparkle:true }
  ]},

  horn: { label: "Horn", emoji: "🦄", items: [
    { id:"horn_pearl",  name:"Pearl",       emoji:"🤍", free:true, c1:"#FFF6FA", c2:"#E4D2E0" },
    { id:"horn_gold",   name:"Sunspun Gold",emoji:"🥇", c1:"#FFD97A", c2:"#E0A93F" },
    { id:"horn_crystal",name:"Crystal",     emoji:"💎", c1:"#CFF2FF", c2:"#8FD6F0", glow:true },
    { id:"horn_candy",  name:"Peppermint",  emoji:"🍬", c1:"#FFFFFF", c2:"#FF7A9C", stripe:true },
    { id:"horn_star",   name:"Fallen Star", emoji:"🌟", c1:"#FFF0B8", c2:"#FFC94D", glow:true, sparkle:true },
    { id:"horn_moon",   name:"Moonsilver",  emoji:"🌙", c1:"#EAF0FF", c2:"#A9B6D8", glow:true },
    { id:"horn_coral",  name:"Coral Spiral",emoji:"🪸", c1:"#FFC3B0", c2:"#F08A6E" },
    { id:"horn_crystal2",name:"Singing Crystal",emoji:"🎵", c1:"#E6FBFF", c2:"#7FD0E6", glow:true, sparkle:true },
    { id:"horn_aurora", name:"Aurora",      emoji:"🌈", c1:"#C8FFE6", c2:"#E79BF0", glow:true },
    { id:"horn_keeper", name:"Keeper's Light",emoji:"👑", c1:"#FFFBEA", c2:"#F2C55E", glow:true, sparkle:true }
  ]},

  wings: { label: "Wings", emoji: "🪽", items: [
    { id:"wings_none",   name:"No Wings",    emoji:"🚫", free:true, type:"none" },
    { id:"wings_feather",name:"Soft Feather",emoji:"🪶", type:"feather", c1:"#FFFFFF", c2:"#F0E6F2", op:0.95 },
    { id:"wings_butter", name:"Butterfly",   emoji:"🦋", type:"butterfly", c1:"#B8E4FF", c2:"#F2C8FF", op:0.8 },
    { id:"wings_crystal",name:"Crystal",     emoji:"💠", type:"crystal", c1:"#D6F4FF", c2:"#96D9F5", op:0.7 },
    { id:"wings_gold",   name:"Golden",      emoji:"✨", type:"feather", c1:"#FFE9A8", c2:"#F0C55E", op:0.95 },
    { id:"wings_leaf",   name:"Leafwing",    emoji:"🍃", type:"butterfly", c1:"#BDEFC6", c2:"#8FD9A0", op:0.85 },
    { id:"wings_dusk",   name:"Dusk Feather",emoji:"🌒", type:"feather", c1:"#6C74B0", c2:"#4A5390", op:0.95 },
    { id:"wings_aurora", name:"Aurora",      emoji:"🌌", type:"butterfly", c1:"#9DF5CF", c2:"#F2A6E2", op:0.8 },
    { id:"wings_moth",   name:"Moonmoth",    emoji:"🦋", type:"butterfly", c1:"#E9E4FF", c2:"#B8B2E8", op:0.85 },
    { id:"wings_snow",   name:"Snowflake",   emoji:"❄️", type:"crystal", c1:"#F2FBFF", c2:"#BFE6FA", op:0.8 },
    { id:"wings_star",   name:"Starlight",   emoji:"🌠", type:"feather", c1:"#FFF7D6", c2:"#FFE08A", op:0.95 }
  ]},

  hooves: { label: "Hooves", emoji: "🎠", items: [
    { id:"hoof_soft",  name:"Soft Grey",   emoji:"🩶", free:true, c1:"#C9BFD2" },
    { id:"hoof_gold",  name:"Gold Dipped", emoji:"🥇", c1:"#F2C55E" },
    { id:"hoof_silver",name:"Silver Dipped",emoji:"🥈",c1:"#D8DEE8" },
    { id:"hoof_pink",  name:"Glitter Pink",emoji:"💖", c1:"#FF9FC4", glitter:true },
    { id:"hoof_mint",  name:"Sea Glass",   emoji:"🫧", c1:"#9EE0CB" },
    { id:"hoof_flame", name:"Emberstep",   emoji:"🔥", c1:"#FF9A5B", glitter:true },
    { id:"hoof_frost", name:"Frostprint",  emoji:"🧊", c1:"#BFE6FA", glitter:true },
    { id:"hoof_star",  name:"Stardust",    emoji:"🌟", c1:"#FFE08A", glitter:true }
  ]},

  headwear: { label: "Head", emoji: "👑", items: [
    { id:"head_none",   name:"Nothing",       emoji:"🚫", free:true, type:"none" },
    { id:"head_flower", name:"Flower Crown",  emoji:"🌸", type:"flowers", c1:"#FF9FC4", c2:"#FFE690", c3:"#C9B6FF" },
    { id:"head_gold",   name:"Golden Crown",  emoji:"👑", type:"crown", c1:"#FFD97A", c2:"#E0A93F" },
    { id:"head_leaf",   name:"Leaf Circlet",  emoji:"🍀", type:"flowers", c1:"#8FD9A0", c2:"#BDEFC6", c3:"#6DBF83" },
    { id:"head_star",   name:"Star Clip",     emoji:"⭐", type:"clip", c1:"#FFD54D" },
    { id:"head_party",  name:"Party Hat",     emoji:"🎉", type:"party", c1:"#FF8FB1", c2:"#7FC4F5" },
    { id:"head_moon",   name:"Moon Circlet",  emoji:"🌙", type:"crown", c1:"#EAF0FF", c2:"#A9B6D8" },
    { id:"head_snow",   name:"Snowflake Tiara", emoji:"❄️", type:"crown", c1:"#F2FBFF", c2:"#9CC4E0" },
    { id:"head_bobble", name:"Granny's Bobble Hat", emoji:"🧶", type:"bobble", c1:"#FF8FB1", c2:"#FFF3C9" },
    { id:"head_acorn",  name:"Acorn Crown",   emoji:"🌰", type:"flowers", c1:"#C99A76", c2:"#8FD9A0", c3:"#E0B070" },
    { id:"head_keeper", name:"Keeper's Circlet", emoji:"🌙", type:"keeper", c1:"#FFFBEA", c2:"#D9C07A" }
  ]},

  neckwear: { label: "Neck", emoji: "🧣", items: [
    { id:"neck_none",   name:"Nothing",      emoji:"🚫", free:true, type:"none" },
    { id:"neck_scarf",  name:"Cozy Scarf",   emoji:"🧣", type:"scarf", c1:"#FF7A7A", c2:"#FFD36E" },
    { id:"neck_bell",   name:"Silver Bell",  emoji:"🔔", type:"bell", c1:"#D8DEE8", c2:"#F2C55E" },
    { id:"neck_cape",   name:"Star Cape",    emoji:"🌟", type:"cape", c1:"#5C63A8", c2:"#FFE28A" },
    { id:"neck_moss",   name:"Mosswoven Cloak",emoji:"🍂",type:"cape", c1:"#5E8F63", c2:"#C7E6A8" },
    { id:"neck_pearl",  name:"Pearl Strand", emoji:"📿", type:"bell", c1:"#FFF6FA", c2:"#F5D9E8" },
    { id:"neck_sun",    name:"Sunburst Cape",emoji:"☀️", type:"cape", c1:"#FFB35B", c2:"#FFE9A8" },
    { id:"neck_gloam",  name:"Night-Friend Cape",emoji:"🌑", type:"cape", c1:"#23204A", c2:"#C9D0FF" },
    { id:"neck_aurora", name:"Aurora Cape",  emoji:"🌌", type:"cape", c1:"#3FB89A", c2:"#F7B5E6" },
    { id:"neck_feathers",name:"Magpie Feathers",emoji:"🪶", type:"bell", c1:"#2B2B3A", c2:"#FFFFFF" }
  ]},

  aura: { label: "Magic", emoji: "🌟", items: [
    { id:"aura_none",   name:"Nothing",     emoji:"🚫", free:true, glyphs:[] },
    { id:"aura_sparkle",name:"Sparkles",    emoji:"✨", glyphs:["✨","✨","⋆","✦"] },
    { id:"aura_stars",  name:"Starfall",    emoji:"⭐", glyphs:["⭐","🌟","✦","⋆"] },
    { id:"aura_bubble", name:"Bubbles",     emoji:"🫧", glyphs:["🫧","○","🫧","∘"] },
    { id:"aura_fire",   name:"Fireflies",   emoji:"🪰", glyphs:["🟡","✦","🟨","⋆"] },
    { id:"aura_snow",   name:"Snowfall",    emoji:"❄️", glyphs:["❄️","✦","❄","⋆"] },
    { id:"aura_petal",  name:"Petalstorm",  emoji:"🌸", glyphs:["🌸","🌺","🌸","✿"] },
    { id:"aura_leaf",   name:"Leaf Whirl",  emoji:"🍃", glyphs:["🍃","🍂","🍃","❧"] },
    { id:"aura_notes",  name:"Whale Song",  emoji:"🎶", glyphs:["🎵","🎶","♪","♫"] },
    { id:"aura_moon",   name:"Little Moons",emoji:"🌙", glyphs:["🌙","✦","🌕","⋆"] },
    { id:"aura_hearts", name:"Heartglow",   emoji:"💗", glyphs:["💗","💖","♡","✦"] },
    { id:"aura_confetti",name:"Party Confetti",emoji:"🎊", glyphs:["🎊","🎉","✦","🎈"] }
  ]}
};

/* ---------- TREASURES ---------------------------------------- */

const TREASURES = {
  t_dewdrop:    { name:"Everdew Drop",       emoji:"💧", ch:1, desc:"A drop of morning dew that never dries. It hums when you hold it." },
  t_feather:    { name:"Silver Feather",     emoji:"🪶", ch:1, desc:"Too heavy to be a feather. Too soft to be silver." },
  t_acorn:      { name:"Lucky Acorn",        emoji:"🌰", ch:1, desc:"Pipkin swears it brings luck. Pipkin has never tested this." },
  t_bell:       { name:"Hush Bell",          emoji:"🔔", ch:1, desc:"When it rings, the whole meadow goes quiet to listen." },
  t_pebble:     { name:"Singing Pebble",     emoji:"🪨", ch:1, desc:"Hums a different note depending on your mood." },
  t_moonberry:  { name:"Moonberry",          emoji:"🫐", ch:2, desc:"Glows faintly in the dark. Tastes like the smell of rain." },
  t_key:        { name:"Rusted Star Key",    emoji:"🗝️", ch:2, desc:"It opens something. Nobody remembers what." },
  t_mushroom:   { name:"Lantern Mushroom",   emoji:"🍄", ch:2, desc:"A living nightlight. It gets brighter when you're afraid." },
  t_coin:       { name:"Troll Coin",         emoji:"🪙", ch:2, desc:"One side is a face. The other side is also a face. Rude." },
  t_poem:       { name:"Bramblewick's Poem", emoji:"📜", ch:2, desc:"Nine lines long. Only eight of them rhyme, and it bothers him." },
  t_thorn:      { name:"Glass Thorn",        emoji:"🌹", ch:2, desc:"Sharper than it looks. Prettier than it should be." },
  t_cloudpuff:  { name:"Bottled Cloud",      emoji:"☁️", ch:3, desc:"Shake it and it rains. Very slightly. On your hoof." },
  t_compass:    { name:"Wandering Compass",  emoji:"🧭", ch:3, desc:"Doesn't point north. Points toward whatever you miss most." },
  t_ribbon:     { name:"Skyweaver Ribbon",   emoji:"🎀", ch:3, desc:"Woven from actual wind. Ties itself into bows when bored." },
  t_lens:       { name:"Truthglass",         emoji:"🔍", ch:3, desc:"Look through it and lies look a bit purple." },
  t_map:        { name:"Half a Map",         emoji:"🗺️", ch:3, desc:"The important half is missing. Of course it is." },
  t_marble:     { name:"Sky Marble",         emoji:"🔮", ch:3, desc:"There's a tiny storm inside. It has weather." },
  t_charm:      { name:"Magpie's Charm",     emoji:"💍", ch:3, desc:"Stolen. Then stolen back. Then given, properly, at last." },
  t_shell:      { name:"Whale-Song Shell",   emoji:"🐚", ch:4, desc:"Hold it to your ear. A whale is singing about a goat." },
  t_frostfern:  { name:"Frost Fern",         emoji:"🌿", ch:4, desc:"A fern made of ice. It chimes when you shake it and never, ever melts." },
  t_map2:       { name:"Juniper's Half",     emoji:"🗺️", ch:4, desc:"The other half of the map. It shows the Singing Way through the mountain." },
  t_echo:       { name:"Echo Crystal",       emoji:"🔮", ch:5, desc:"Whisper into it and it whispers back — plus one word of its own." },
  t_batcard:    { name:"Upside-Down Card",   emoji:"🦇", ch:5, desc:"It says THANK YOU FOR VISITING. You have to read it standing on your head." },
  t_locket:     { name:"Keeper's Locket",    emoji:"🌙", ch:5, desc:"A crescent locket with a tiny mirror inside. It was waiting for you." },
  t_shadow:     { name:"Scrap of Shadow",    emoji:"🖤", ch:6, desc:"A gift from Gloam. Not a nightlight — a night-friend." },
  t_mitten:     { name:"Sunrise Mitten",     emoji:"🧤", ch:7, desc:"Knitted by Granny Thistledown. Much too big for Pipkin. He loves it." },
  t_poem2:      { name:"The Finished Poem",  emoji:"📜", ch:7, desc:"Bramblewick's poem about your adventure. Every single line rhymes." }
};

/* ---------- BADGES ------------------------------------------- */

const BADGES = {
  b_first:     { name:"First Light",      emoji:"🌅", desc:"Your horn glowed for the very first time." },
  b_brave3:    { name:"Brave Heart",      emoji:"🦁", desc:"Made three brave choices." },
  b_kind3:     { name:"Kind Soul",        emoji:"💗", desc:"Made three kind choices." },
  b_clever3:   { name:"Sharp Mind",       emoji:"🧠", desc:"Made three clever choices." },
  b_curious3:  { name:"Wide Eyes",        emoji:"👀", desc:"Made three curious choices." },
  b_riddle:    { name:"Riddle Master",    emoji:"🧩", desc:"Solved a riddle without a hint." },
  b_math:      { name:"Number Whisperer", emoji:"🔢", desc:"Solved a number puzzle." },
  b_words25:   { name:"Word Collector",   emoji:"📚", desc:"Collected 25 fancy words." },
  b_words60:   { name:"Word Dragon",      emoji:"🐉", desc:"Collected 60 fancy words. That's a hoard." },
  b_treasure5: { name:"Pocket Full",      emoji:"👜", desc:"Found 5 treasures." },
  b_treasure12:{ name:"Treasure Hunter",  emoji:"🏆", desc:"Found 12 treasures." },
  b_style:     { name:"Sparkle Stylist",  emoji:"💅", desc:"Changed your look in the Stable." },
  b_ch1:       { name:"Meadow Walker",    emoji:"🌾", desc:"Finished Chapter One." },
  b_ch2:       { name:"Woods Wanderer",   emoji:"🌲", desc:"Finished Chapter Two." },
  b_ch3:       { name:"Cloud Climber",    emoji:"☁️", desc:"Finished Chapter Three." },
  b_rewind:    { name:"Second Thoughts",  emoji:"⏪", desc:"Went back and chose differently. Smart." },
  b_allpaths:  { name:"Every Road",       emoji:"🛤️", desc:"Found a path that most players never see." },
  b_words100:  { name:"Word Wizard",      emoji:"🧙", desc:"Collected 100 fancy words. Astonishing." },
  b_ch4:       { name:"Whale Rider",      emoji:"🐋", desc:"Finished Chapter Four." },
  b_ch5:       { name:"Cave Singer",      emoji:"💎", desc:"Finished Chapter Five." },
  b_ch6:       { name:"Friend of the Dark", emoji:"🌑", desc:"Finished Chapter Six." },
  b_ch7:       { name:"Home Again",       emoji:"🌅", desc:"Finished the whole story!" },
  b_memory:    { name:"Sharp Memory",     emoji:"🧊", desc:"Remembered a whole pattern by heart." },
  b_stars:     { name:"Stargazer",        emoji:"🌠", desc:"Found a picture hiding in the stars." },
  b_truth:     { name:"Truth Seeker",     emoji:"🔍", desc:"Saw through a fib with the Truthglass." },
  b_keymaster: { name:"Key Keeper",       emoji:"🗝️", desc:"Found the second lock the star key opens." },
  b_poet:      { name:"The Ninth Line",   emoji:"📜", desc:"Finished a poem that waited eleven years." },
  b_firstdrop: { name:"The First Drop",   emoji:"💧", desc:"Gave the Moonwell its very first drop." },
  b_lucky:     { name:"Lucky Oak",        emoji:"🌳", desc:"Helped Pipkin finally test his lucky acorn." },
  b_keeper:    { name:"Keeper of the Moonwell", emoji:"👑", desc:"Brought the light home." }
};

/* ---------- MILESTONE UNLOCKS -------------------------------
   Cosmetics she earns by collecting, not by story choices.
   This is what makes the Word Chest actually pay off.
   ------------------------------------------------------------ */

const UNLOCKS = [
  { type:"words", n:10, item:"coat_mint",     label:"10 fancy words" },
  { type:"words", n:20, item:"mane_ember",    label:"20 fancy words" },
  { type:"words", n:30, item:"horn_gold",     label:"30 fancy words" },
  { type:"words", n:40, item:"wings_butter",  label:"40 fancy words" },
  { type:"words", n:50, item:"coat_sky",      label:"50 fancy words" },
  { type:"words", n:60, item:"aura_snow",     label:"60 fancy words" },
  { type:"words", n:75, item:"head_moon",     label:"75 fancy words" },
  { type:"words", n:90, item:"horn_candy",    label:"90 fancy words" },

  { type:"treasures", n:3,  item:"hoof_silver", label:"3 treasures" },
  { type:"treasures", n:6,  item:"coat_butter", label:"6 treasures" },
  { type:"treasures", n:9,  item:"neck_bell",   label:"9 treasures" },
  { type:"treasures", n:12, item:"head_gold",   label:"12 treasures" },
  { type:"treasures", n:15, item:"wings_gold",  label:"15 treasures" },
  { type:"treasures", n:21, item:"hoof_star",   label:"21 treasures" },
  { type:"treasures", n:Object.keys(TREASURES).length, item:"coat_mid", label:"every treasure" },

  { type:"badges", n:4,  item:"hoof_pink",   label:"4 badges" },
  { type:"badges", n:7,  item:"mane_frost",  label:"7 badges" },
  { type:"badges", n:10, item:"coat_peach",  label:"10 badges" },
  { type:"badges", n:13, item:"neck_cape",   label:"13 badges" },
  { type:"badges", n:16, item:"mane_plum",   label:"16 badges" },
  { type:"badges", n:20, item:"horn_aurora", label:"20 badges" },
  { type:"badges", n:25, item:"wings_snow",  label:"25 badges" },

  { type:"chapters", n:1, item:"head_leaf",     label:"finishing Chapter 1" },
  { type:"chapters", n:2, item:"wings_crystal", label:"finishing Chapter 2" },
  { type:"chapters", n:2, item:"hoof_mint",     label:"finishing Chapter 2" },
  { type:"chapters", n:3, item:"coat_storm",    label:"finishing Chapter 3" },
  { type:"chapters", n:3, item:"neck_sun",      label:"finishing Chapter 3" },
  { type:"chapters", n:3, item:"aura_leaf",     label:"finishing Chapter 3" },
  { type:"chapters", n:4, item:"head_snow",     label:"finishing Chapter 4" },
  { type:"chapters", n:5, item:"mane_crystal",  label:"finishing Chapter 5" },
  { type:"chapters", n:6, item:"wings_moth",    label:"finishing Chapter 6" },
  { type:"chapters", n:7, item:"coat_gold",     label:"finishing the whole story" },
  { type:"chapters", n:7, item:"neck_aurora",   label:"finishing the whole story" },

  { type:"brave",   n:5, item:"horn_coral", label:"5 brave choices" },
  { type:"kind",    n:5, item:"coat_cocoa", label:"5 kind choices" },
  { type:"clever",  n:5, item:"mane_moss",  label:"5 clever choices" },
  { type:"curious", n:5, item:"head_party", label:"5 curious choices" },

  { type:"curious", n:7, item:"wings_leaf", label:"7 curious choices" },
  { type:"words", n:110, item:"aura_hearts", label:"110 fancy words" },
  { type:"words", n:Object.keys(WORDS).length - 5, item:"horn_star", label:(Object.keys(WORDS).length - 5) + " fancy words — nearly the whole chest" }
];
