/* All checklist content lives here. Edit this file to add, remove or reword items.
   Item fields:
     id     unique and permanent (saved progress is stored under it)
     stage  key from STAGES      cat   key from CATEGORIES
     tip    why it matters       get   how to summon, craft or find it
     load   key from LOADOUTS (recommended gear, picked by class)
     cls    text that changes with the chosen class
     evil   overrides for corruption / crimson worlds
     expert reward from the Expert and Master treasure bag
     opt    true = optional      icon  key from SPRITES in sprites.js   */

const GAME_VERSION = "1.4.6";

const STAGES = {
  start:  { name: "First Steps",    sub: "Before any boss" },
  pre:    { name: "Pre-Hardmode",   sub: "Eye of Cthulhu to the Wall of Flesh" },
  hard:   { name: "Hardmode",       sub: "Altars, mechanical bosses and Plantera" },
  plant:  { name: "Post-Plantera",  sub: "The Dungeon awakens, then Golem" },
  lunar:  { name: "Endgame",        sub: "Cultist, pillars and the Moon Lord" }
};

const CATEGORIES = {
  boss:  { name: "Bosses & Events",      sub: "Everything that wants you dead" },
  step:  { name: "Progression Steps",    sub: "The milestones that open the next stage" },
  gear:  { name: "Gear & Crafting",      sub: "Armor, weapons and mobility" },
  npc:   { name: "NPCs & Collectibles",  sub: "Fill the town" }
};

const CLASSES = { melee: "Melee", ranged: "Ranged", mage: "Mage", summoner: "Summoner" };
const EVILS = { corruption: "Corruption", crimson: "Crimson" };
const DIFFS = { classic: "Classic", expert: "Expert", master: "Master" };

const LOADOUTS = {
  early: {
    melee: "Gold or Platinum armor with an Enchanted Boomerang or Starfury.",
    ranged: "Gold or Platinum armor with your best bow and Frostburn Arrows.",
    mage: "A gem robe with the best gem staff you can craft, plus Mana Potions.",
    summoner: "Flinx Fur Coat with the Flinx Staff."
  },
  mid: {
    melee: "Gold or Platinum armor or better, with Blade of Grass or Starfury. Ball O' Hurt helps against groups.",
    ranged: "Fossil armor with a Boomstick, Minishark or evil-ore bow.",
    mage: "Jungle armor with a gem staff or Thunder Zapper. Vilethorn is good against groups.",
    summoner: "Flinx Fur Coat with the Flinx Staff or Vampire Frog Staff, and Snapthorn as your whip."
  },
  latepre: {
    melee: "Molten armor with Night's Edge.",
    ranged: "Necro armor with a Star Cannon or Phoenix Blaster.",
    mage: "Jungle armor with Demon Scythe or Aqua Scepter.",
    summoner: "Obsidian or Bee armor with the Imp Staff, and Spinal Tap as your whip."
  },
  mech: {
    melee: "Adamantite or Titanium armor (melee headpiece) with Shadowflame Knife or Fetid Baghnakhs.",
    ranged: "Adamantite or Titanium armor (ranged headpiece) with Daedalus Stormbow or Onyx Blaster.",
    mage: "Adamantite or Titanium armor (magic headpiece) with Crystal Serpent or Golden Shower.",
    summoner: "Spider armor with the Spider Staff or Blade Staff."
  },
  plantera: {
    melee: "Turtle or Hallowed armor with True Excalibur or Death Sickle.",
    ranged: "Chlorophyte or Hallowed armor with a Chlorophyte Shotbow or Megashark.",
    mage: "Chlorophyte or Hallowed armor with Venom Staff or Sky Fracture.",
    summoner: "Hallowed armor (Hood) with the Optic Staff or Blade Staff, and Durendal as your whip."
  },
  post: {
    melee: "Turtle armor with the Terra Blade.",
    ranged: "Shroomite armor with the Piranha Gun, Venus Magnum or Sniper Rifle.",
    mage: "Spectre armor with Inferno Fork or Shadowbeam Staff.",
    summoner: "Tiki armor with the Desert Tiger Staff and Morning Star."
  },
  cultist: {
    melee: "Beetle armor with the Terra Blade or Influx Waver.",
    ranged: "Shroomite armor with Tsunami or Xenopopper.",
    mage: "Spectre armor with Razorblade Typhoon or Charged Blaster Cannon.",
    summoner: "Spooky or Tiki armor with the Xeno Staff."
  },
  moon: {
    melee: "Beetle armor with Daybreak or Solar Eruption.",
    ranged: "Shroomite armor with Phantasm or Vortex Beater.",
    mage: "Spectre armor with Nebula Blaze or Nebula Arcanum.",
    summoner: "Spooky or Tiki armor with the Stardust Dragon Staff."
  }
};

const ITEMS = [
  /* ---------- First Steps ---------- */
  { id: "house", stage: "start", cat: "step", name: "Build your first house", wiki: "House", icon: "house",
    tip: "Night is dangerous early on. A safe room also gives NPCs somewhere to live.",
    get: "Enclose a room with walls, a door, a light source, a table and a chair." },
  { id: "merchant", stage: "start", cat: "npc", name: "Merchant moves in", wiki: "Merchant",
    tip: "Sells basics such as torches, arrows and healing potions.",
    get: "Carry more than 50 silver coins in total and have an empty, valid house." },
  { id: "metal-armor", stage: "start", cat: "gear", name: "Craft a full set of metal armor", wiki: "Armor",
    tip: "Defense matters most early, when every hit is a big part of your health.",
    get: "Smelt ore at a Furnace, then craft at an Anvil. Any full set helps; aim for Gold or Platinum." },
  { id: "hook", stage: "start", cat: "gear", name: "Craft a grappling hook", wiki: "Hooks", icon: "hook",
    tip: "The biggest mobility upgrade in the early game. It also saves you from falls.",
    get: "Combine a Hook, dropped by Skeletons, with chains at an Anvil, or make a gem hook from 15 matching gems." },
  { id: "boots", stage: "start", cat: "gear", name: "Find running boots", wiki: "Hermes_Boots",
    tip: "Running speed makes every boss easier to dodge. They later become Terraspark Boots.",
    get: "Open chests in the Underground and Cavern layers until you find Hermes Boots." },
  { id: "hp200", stage: "start", cat: "step", name: "Reach 200 health", wiki: "Life_Crystal", icon: "heart",
    tip: "A comfortable minimum for the first bosses. It also allows some events to start.",
    get: "Break and use 5 Life Crystals, the glowing hearts found underground." },
  { id: "nurse", stage: "start", cat: "npc", name: "Nurse moves in", wiki: "Nurse",
    tip: "Pay her to heal you instantly, which is handy near a boss arena.",
    get: "Use at least one Life Crystal, have the Merchant in town and keep a house free." },
  { id: "angler", stage: "start", cat: "npc", name: "Rescue the Angler", wiki: "Angler", opt: true,
    tip: "Gives a daily fishing quest with useful rewards.",
    get: "Find him asleep at either Ocean edge of the map and talk to him." },
  { id: "king-slime", stage: "start", cat: "boss", name: "King Slime", wiki: "King_Slime", icon: "slime", opt: true, load: "early", expert: "Royal Gel",
    tip: "A gentle first boss. Keep moving and use platforms to stay above him.",
    get: "Craft a Slime Crown from 20 Gel and a Gold or Platinum Crown at an altar." },

  /* ---------- Pre-Hardmode ---------- */
  { id: "eye", stage: "pre", cat: "boss", name: "Eye of Cthulhu", wiki: "Eye_of_Cthulhu", icon: "eye", load: "early", expert: "Shield of Cthulhu",
    tip: "It charges faster in its second phase. A long, flat platform makes this simple.",
    get: "Use a Suspicious Looking Eye at night. Craft it from 6 Lenses at an altar." },
  { id: "dryad", stage: "pre", cat: "npc", name: "Dryad moves in", wiki: "Dryad",
    tip: "Tells you how much of the world is corrupted and sells purification supplies.",
    get: "Defeat the Eye of Cthulhu, your evil boss or Skeletron, then keep a house free." },
  { id: "orbs", stage: "pre", cat: "step", name: "Smash the world's evil", icon: "orb", wiki: "Shadow_Orb",
    tip: "The first one always drops a useful weapon. Every third one summons the boss.",
    evil: {
      corruption: { name: "Smash a Shadow Orb", wiki: "Shadow_Orb", get: "Dig or bomb down the Corruption's chasms, then break the orb with any hammer or explosive." },
      crimson: { name: "Smash a Crimson Heart", wiki: "Crimson_Heart", icon: "heart", get: "Follow the Crimson's tunnels, then break the heart with any hammer or explosive." }
    } },
  { id: "evil-boss", stage: "pre", cat: "boss", load: "mid",
    evil: {
      corruption: { name: "Eater of Worlds", wiki: "Eater_of_Worlds", icon: "worm", expert: "Worm Scarf",
        tip: "Splits into smaller worms when hit in the middle. Piercing weapons shine here.",
        get: "Break three Shadow Orbs, or use Worm Food in the Corruption." },
      crimson: { name: "Brain of Cthulhu", wiki: "Brain_of_Cthulhu", icon: "brain", expert: "Brain of Confusion",
        tip: "Clear all of its Creepers first. The Brain can't be hurt until they are gone.",
        get: "Break three Crimson Hearts, or use a Bloody Spine in the Crimson." }
    } },
  { id: "evil-pick", stage: "pre", cat: "gear", name: "Upgrade your pickaxe", icon: "pick", wiki: "Pickaxes",
    tip: "Strong enough to mine Hellstone, which unlocks the best pre-Hardmode gear.",
    evil: {
      corruption: { name: "Craft the Nightmare Pickaxe", wiki: "Nightmare_Pickaxe", get: "12 Demonite Bars and 6 Shadow Scales at an Anvil." },
      crimson: { name: "Craft the Deathbringer Pickaxe", wiki: "Deathbringer_Pickaxe", get: "12 Crimtane Bars and 6 Tissue Samples at an Anvil." }
    } },
  { id: "goblins", stage: "pre", cat: "boss", name: "Goblin Army", wiki: "Goblin_Army", load: "mid",
    tip: "Winning unlocks the Goblin Tinkerer. Fight from a raised platform.",
    get: "Can arrive on its own after you break an orb or heart, or use a Goblin Battle Standard." },
  { id: "tinkerer", stage: "pre", cat: "npc", name: "Rescue the Goblin Tinkerer", wiki: "Goblin_Tinkerer",
    tip: "Reforges gear and sells the workshop that combines accessories.",
    get: "After beating the Goblin Army, find him tied up in the Cavern layer." },
  { id: "queen-bee", stage: "pre", cat: "boss", name: "Queen Bee", wiki: "Queen_Bee", icon: "bee", opt: true, load: "mid", expert: "Hive Pack",
    tip: "Drops good gear for summoners. Clear space in the hive before you start.",
    get: "Break the Larva inside a Bee Hive in the Underground Jungle." },
  { id: "deerclops", stage: "pre", cat: "boss", name: "Deerclops", wiki: "Deerclops", opt: true, load: "mid", expert: "Bone Helm",
    tip: "Stay close to it. It becomes immune to damage if you stray too far away.",
    get: "Use a Deer Thing in the Snow biome." },
  { id: "zoologist", stage: "pre", cat: "npc", name: "Zoologist and a town pet", wiki: "Zoologist", icon: "paw", opt: true,
    tip: "Sells licenses that bring a cat, dog or bunny to live in your town.",
    get: "Fill 10% of the Bestiary (55 entries), then buy and use a pet license." },
  { id: "skeletron", stage: "pre", cat: "boss", name: "Skeletron", wiki: "Skeletron", icon: "skull", load: "mid", expert: "Bone Glove",
    tip: "Destroy both hands first, then keep your distance while the head spins.",
    get: "Speak to the Old Man at the Dungeon entrance at night." },
  { id: "dungeon", stage: "pre", cat: "step", name: "Loot the Dungeon", wiki: "Dungeon",
    tip: "Its locked chests hold some of the best items before Hardmode.",
    get: "Defeat Skeletron, then collect Golden Keys to open the Gold Chests inside." },
  { id: "mechanic", stage: "pre", cat: "npc", name: "Rescue the Mechanic", wiki: "Mechanic",
    tip: "Sells wire and tools for traps, teleporters and arenas.",
    get: "Find her tied up in the Dungeon." },
  { id: "hp400", stage: "pre", cat: "step", name: "Reach 400 health", wiki: "Life_Crystal",
    tip: "The most you can get from Life Crystals, and well worth having before Hardmode.",
    get: "Use 15 Life Crystals in total." },
  { id: "pre-armor", stage: "pre", cat: "gear", name: "Craft your pre-Hardmode armor", wiki: "Armor",
    tip: "The right set for your class makes the Wall of Flesh far more manageable.",
    cls: {
      melee: { name: "Craft Molten armor", wiki: "Molten_armor", get: "45 Hellstone Bars in total, crafted at an Anvil." },
      ranged: { name: "Craft Necro armor", wiki: "Necro_armor", get: "Bones and Cobwebs from the Dungeon, crafted at a Work Bench." },
      mage: { name: "Craft Jungle armor", wiki: "Jungle_armor", get: "Jungle Spores, Stingers and Vines from the Underground Jungle, crafted at an Anvil." },
      summoner: { name: "Craft Bee armor", wiki: "Bee_armor", get: "Bee Wax dropped by Queen Bee, crafted at an Anvil." }
    } },
  { id: "pre-weapon", stage: "pre", cat: "gear", name: "Get a strong pre-Hardmode weapon", wiki: "Weapons",
    tip: "One reliable weapon beats a bag full of average ones.",
    cls: {
      melee: { name: "Craft Night's Edge", wiki: "Night's_Edge", icon: "sword", get: "Combine Blade of Grass, Muramasa, Volcano and your evil-ore sword at an altar." },
      ranged: { name: "Craft the Phoenix Blaster", wiki: "Phoenix_Blaster", get: "Combine a Handgun from the Dungeon with 10 Hellstone Bars at an Anvil." },
      mage: { name: "Find Demon Scythe", wiki: "Demon_Scythe", get: "Rare drop from Demons in the Underworld." },
      summoner: { name: "Craft the Imp Staff", wiki: "Imp_Staff", get: "17 Hellstone Bars at an Anvil." }
    } },
  { id: "terraspark", stage: "pre", cat: "gear", name: "Craft Terraspark Boots", wiki: "Terraspark_Boots", icon: "boot", opt: true,
    tip: "Fast running, brief flight, ice grip and lava protection in one slot.",
    get: "Combine Frostspark Boots and Lava Waders at a Tinkerer's Workshop." },
  { id: "wall", stage: "pre", cat: "boss", name: "Wall of Flesh", wiki: "Wall_of_Flesh", icon: "wall", load: "latepre", expert: "Demon Heart",
    tip: "Winning starts Hardmode permanently. Build a long, flat bridge across the Underworld first.",
    get: "Drop a Guide Voodoo Doll into Underworld lava while the Guide is alive." },

  /* ---------- Hardmode ---------- */
  { id: "altars", stage: "hard", cat: "step", name: "Break altars with the Pwnhammer", wiki: "Altars", icon: "hammer",
    tip: "Each altar you break adds new ore to the world. The first three unlock all three tiers.",
    get: "The Wall of Flesh always drops a Pwnhammer. Use it on Demon or Crimson Altars." },
  { id: "wings", stage: "hard", cat: "gear", name: "Get your first wings", wiki: "Wings", icon: "wings",
    tip: "Flight changes every fight from here on.",
    get: "Craft a pair with Souls of Flight, dropped by Wyverns high in the sky." },
  { id: "hard-armor", stage: "hard", cat: "gear", name: "Craft your first Hardmode armor", wiki: "Armor",
    tip: "Hardmode enemies hit much harder, so do this before any mechanical boss.",
    cls: {
      melee: { name: "Craft Adamantite or Titanium armor", wiki: "Titanium_armor", get: "Use the melee headpiece. Craft it at a Mythril or Orichalcum Anvil." },
      ranged: { name: "Craft Adamantite or Titanium armor", wiki: "Titanium_armor", get: "Use the ranged headpiece. Craft it at a Mythril or Orichalcum Anvil." },
      mage: { name: "Craft Adamantite or Titanium armor", wiki: "Titanium_armor", get: "Use the magic headpiece. Craft it at a Mythril or Orichalcum Anvil." },
      summoner: { name: "Craft Spider armor", wiki: "Spider_armor", get: "Collect Spider Fangs from Black Recluses in Spider Caves." }
    } },
  { id: "queen-slime", stage: "hard", cat: "boss", name: "Queen Slime", wiki: "Queen_Slime", opt: true, load: "mech", expert: "Volatile Gelatin",
    tip: "A good warm-up for the mechanical bosses. She takes to the air at half health.",
    get: "Use a Gelatin Crystal, found in the Underground Hallow, while in the Hallow." },
  { id: "pirates", stage: "hard", cat: "boss", name: "Pirate Invasion", wiki: "Pirate_Invasion", opt: true, load: "mech",
    tip: "A strong source of coins, and it unlocks the Pirate NPC.",
    get: "Use a Pirate Map, dropped by enemies at the Ocean in Hardmode." },
  { id: "destroyer", stage: "hard", cat: "boss", name: "The Destroyer", wiki: "The_Destroyer", icon: "mechworm", load: "mech", expert: "Mechanical Wagon Piece",
    tip: "Piercing weapons hit many segments at once. Fight from a high platform.",
    get: "Use a Mechanical Worm at night." },
  { id: "twins", stage: "hard", cat: "boss", name: "The Twins", wiki: "The_Twins", load: "mech", expert: "Mechanical Wheel Piece",
    tip: "Focus on one eye at a time so you only face one second phase.",
    get: "Use a Mechanical Eye at night." },
  { id: "prime", stage: "hard", cat: "boss", name: "Skeletron Prime", wiki: "Skeletron_Prime", load: "mech", expert: "Mechanical Battery Piece",
    tip: "You can ignore the arms and burn down the head, as long as you keep moving.",
    get: "Use a Mechanical Skull at night." },
  { id: "drax", stage: "hard", cat: "gear", name: "Craft a Pickaxe Axe or Drax", wiki: "Pickaxe_Axe",
    tip: "Mines Chlorophyte, the ore behind most of the next tier of gear.",
    get: "Hallowed Bars plus Souls of Might, Sight and Fright at a Mythril or Orichalcum Anvil." },
  { id: "steampunker", stage: "hard", cat: "npc", name: "Steampunker moves in", wiki: "Steampunker",
    tip: "Sells the Clentaminator, the fastest way to cleanse spreading biomes.",
    get: "Defeat any mechanical boss and keep a house free." },
  { id: "fruit", stage: "hard", cat: "step", name: "Reach 500 health", wiki: "Life_Fruit", icon: "fruit",
    tip: "The maximum for permanent health. Collect these while hunting for Plantera's Bulb.",
    get: "Use 20 Life Fruit from the Underground Jungle. They grow after any mechanical boss falls." },
  { id: "plantera", stage: "hard", cat: "boss", name: "Plantera", wiki: "Plantera", icon: "flower", load: "plantera", expert: "Spore Sac",
    tip: "Dig out a large arena first. She becomes enraged if you leave the Underground Jungle.",
    get: "Defeat all three mechanical bosses, then break a pink bulb in the Underground Jungle." },

  /* ---------- Post-Plantera ---------- */
  { id: "dungeon2", stage: "plant", cat: "step", name: "Farm Ectoplasm in the Dungeon", wiki: "Ectoplasm", icon: "ghost",
    tip: "Tougher enemies now live there and drop some of the best gear so far.",
    get: "Return to the Dungeon after Plantera and defeat the Dungeon Spirits that rise from enemies." },
  { id: "cyborg", stage: "plant", cat: "npc", name: "Cyborg moves in", wiki: "Cyborg",
    tip: "Sells rockets and other explosive supplies.",
    get: "Defeat Plantera and keep a house free." },
  { id: "post-armor", stage: "plant", cat: "gear", name: "Craft your post-Plantera armor", wiki: "Armor",
    tip: "The set that will carry you through to the lunar events.",
    cls: {
      melee: { name: "Craft Turtle armor", wiki: "Turtle_armor", get: "Chlorophyte Bars and Turtle Shells at a Mythril or Orichalcum Anvil." },
      ranged: { name: "Craft Shroomite armor", wiki: "Shroomite_armor", get: "Shroomite Bars, made from Chlorophyte Bars and Glowing Mushrooms at an Autohammer." },
      mage: { name: "Craft Spectre armor", wiki: "Spectre_armor", get: "Spectre Bars, made from Chlorophyte Bars and Ectoplasm." },
      summoner: { name: "Get Tiki armor", wiki: "Tiki_armor", get: "Buy it from the Witch Doctor once Plantera is defeated." }
    } },
  { id: "post-weapon", stage: "plant", cat: "gear", name: "Get a post-Plantera weapon", wiki: "Weapons",
    tip: "A real jump in damage that makes Golem straightforward.",
    cls: {
      melee: { name: "Craft the Terra Blade", wiki: "Terra_Blade", icon: "terra", get: "Combine True Night's Edge, True Excalibur and a Broken Hero Sword." },
      ranged: { name: "Get the Piranha Gun", wiki: "Piranha_Gun", get: "Open the Jungle Chest in the Dungeon with a Jungle Key." },
      mage: { name: "Get the Inferno Fork", wiki: "Inferno_Fork", get: "Dropped by Diabolists in the post-Plantera Dungeon." },
      summoner: { name: "Get the Desert Tiger Staff", wiki: "Desert_Tiger_Staff", get: "Open the Desert Chest in the Dungeon with a Desert Key." }
    } },
  { id: "eclipse", stage: "plant", cat: "boss", name: "Solar Eclipse", wiki: "Solar_Eclipse", opt: true, load: "post",
    tip: "Mothron appears after Plantera and drops the Broken Hero Sword.",
    get: "Can start at dawn after a mechanical boss, or use a Solar Tablet." },
  { id: "golem", stage: "plant", cat: "boss", name: "Golem", wiki: "Golem", icon: "golem", load: "post", expert: "Shiny Stone",
    tip: "The temple's bricks can't be mined yet, so add platforms to dodge its fists.",
    get: "Use Plantera's Temple Key, then place a Lihzahrd Power Cell in the altar." },
  { id: "pumpkin", stage: "plant", cat: "boss", name: "Pumpkin Moon", wiki: "Pumpkin_Moon", icon: "pumpkin", opt: true, load: "post",
    tip: "Waves of enemies all night. Later waves drop better gear.",
    get: "Use a Pumpkin Moon Medallion at night." },
  { id: "frost", stage: "plant", cat: "boss", name: "Frost Moon", wiki: "Frost_Moon", opt: true, load: "post",
    tip: "Harder than the Pumpkin Moon. Build a proper arena with traps and campfires.",
    get: "Use a Naughty Present at night." },
  { id: "fishron", stage: "plant", cat: "boss", name: "Duke Fishron", wiki: "Duke_Fishron", icon: "fish", opt: true, load: "post", expert: "Shrimpy Truffle",
    tip: "Very fast and hard-hitting. Good wings and a long ocean platform are essential.",
    get: "Fish in the Ocean using a Truffle Worm as bait." },
  { id: "empress", stage: "plant", cat: "boss", name: "Empress of Light", wiki: "Empress_of_Light", opt: true, load: "post", expert: "Soaring Insignia",
    tip: "Fight her at night. In daylight she is enraged and her damage rises sharply.",
    get: "Kill a Prismatic Lacewing in the surface Hallow between dusk and midnight, after Plantera." },
  { id: "martians", stage: "plant", cat: "boss", name: "Martian Madness", wiki: "Martian_Madness", icon: "ufo", opt: true, load: "post",
    tip: "Defeat the Martian Saucers for some of the best weapons before the Moon Lord.",
    get: "After Golem, let a Martian Probe spot you and escape." },

  /* ---------- Endgame ---------- */
  { id: "cultist", stage: "lunar", cat: "boss", name: "Lunatic Cultist", wiki: "Lunatic_Cultist", load: "cultist",
    tip: "During the ritual, hit the real one. Hitting a clone makes the fight harder.",
    get: "After Golem, defeat the cultists worshipping at the Dungeon entrance." },
  { id: "pillars", stage: "lunar", cat: "boss", name: "The four Celestial Pillars", wiki: "Celestial_Pillars", icon: "pillar", load: "cultist",
    tip: "Collect the fragments and craft a lunar weapon before the last pillar falls.",
    get: "They appear once the Cultist is defeated. Kill enemies near each one to drop its shield." },
  { id: "moon-lord", stage: "lunar", cat: "boss", name: "Moon Lord", wiki: "Moon_Lord", icon: "moon", load: "moon", expert: "Gravity Globe",
    tip: "Destroy the eyes in both hands and the head, then strike the exposed core.",
    get: "Arrives soon after the last pillar falls. For rematches, use a Celestial Sigil." },
  { id: "lunar-armor", stage: "lunar", cat: "gear", name: "Craft your lunar armor", wiki: "Armor", icon: "helm",
    tip: "The strongest armor for your class.",
    cls: {
      melee: { name: "Craft Solar Flare armor", wiki: "Solar_Flare_armor", get: "Solar Fragments and Luminite Bars at an Ancient Manipulator." },
      ranged: { name: "Craft Vortex armor", wiki: "Vortex_armor", get: "Vortex Fragments and Luminite Bars at an Ancient Manipulator." },
      mage: { name: "Craft Nebula armor", wiki: "Nebula_armor", get: "Nebula Fragments and Luminite Bars at an Ancient Manipulator." },
      summoner: { name: "Craft Stardust armor", wiki: "Stardust_armor", get: "Stardust Fragments and Luminite Bars at an Ancient Manipulator." }
    } },
  { id: "lunar-weapon", stage: "lunar", cat: "gear", name: "Get a Moon Lord weapon", wiki: "Moon_Lord",
    tip: "Each win drops two of ten possible weapons, so expect a few rematches.",
    cls: {
      melee: { name: "Get Meowmere or Star Wrath", wiki: "Meowmere", get: "Random drop from the Moon Lord." },
      ranged: { name: "Get the S.D.M.G.", wiki: "S.D.M.G.", get: "Random drop from the Moon Lord." },
      mage: { name: "Get Last Prism or Lunar Flare", wiki: "Last_Prism", get: "Random drop from the Moon Lord." },
      summoner: { name: "Get Possession or Rainbow Crystal Staff", wiki: "Possession", get: "Random drop from the Moon Lord." }
    } },
  { id: "zenith", stage: "lunar", cat: "gear", name: "Craft the Zenith", wiki: "Zenith", icon: "zenith", opt: true,
    tip: "Built from swords across the whole game, so it doubles as a trophy.",
    get: "Combine ten swords, from the Copper Shortsword to the Terra Blade, at a Mythril or Orichalcum Anvil." },
  { id: "shellphone", stage: "lunar", cat: "gear", name: "Craft the Shellphone", wiki: "Shellphone", opt: true,
    tip: "Every information display, plus teleports home, to the Ocean and to the Underworld.",
    get: "Combine a Cell Phone, Magic Conch and Demon Conch at a Tinkerer's Workshop." },
  { id: "princess", stage: "lunar", cat: "npc", name: "Princess moves in", wiki: "Princess", icon: "crown", opt: true,
    tip: "The last town NPC. She gets along with everyone.",
    get: "Have every other required town NPC living in your world, plus one free house." }
];
