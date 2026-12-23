# Changelog

## v33 — fairer fights (2026-12-23)

- Phones: walking never opens a window or takes you somewhere. Shops, travel stones, the arena and all other things open when you tap them or press the round button.
- Phones: no more blue flash when you tap, no marked words and no Google search bar. No accidental zoom.
- Phones: hold a finger on the ground and the hero keeps walking to it; lift it to stop.
- Phones: the back button closes the open window first. In play it asks before it leaves the game.
- New Settings window: sound, music and effect volume, notices, damage numbers, auto pick up, screen shake, button size, full screen and language. On a phone it is in the menu, on a computer behind the cog.
- Notices for new things, creatures and trophies are one small line and go away after two seconds. The big headlines are smaller too.
- Online: after a short break in the connection the game connects again by itself, in the same place. Friends do not see you leave.
- Online: a slow phone no longer falls further and further behind. A room keeps running while its page is in the background.
- Online: when the leader of an open world leaves, the others meet again in one world.
- Creatures that are badly hurt run away. In a corner they turn and fight. Bosses, titans and champions never run.
- Creatures hit less hard (15% less on computers, 28% less on phones), swing less often and notice you later.
- Creatures drop fewer things and fewer materials.
- You choose a perk every third level, not every level.
- The level of gear decides its power: before upgrades, a weapon, armor, helmet or boots of a higher level always beats one of a lower level. Old gear is adjusted when you load your hero.
- Fixed: a hit with a Legendary or Mythic weapon could stop halfway, and the reward for the kill was lost.
- Fixed: a creature could stand in a closed place that nobody can walk to.

## v32 — a calmer phone screen (2026-12-23)

- Phones: every window has a cross that is always on screen, and the hero log can be closed by touch.
- Phones: no text talks about keys or the mouse any more, in English and Turkish.
- Phones: the messages on the left fold away with one tap; a number shows what came in.
- Phones: the potion buttons show the real potion. The arrow above picks small, medium or large, and the button shows the size it will drink.
- Phones: no key letters on the skills, no speed counter, and Play together sits next to the menu button.
- Phones: the menu has a way back to the start screen.
- The music stops when you leave the page or the browser and goes on when you come back. The hero is saved at that moment.

## v31 — ready for the app stores (2026-12-22)

- The game can run as a phone app (Google Play and App Store) from the separate `runeveil-app` project.
- Inside the app: always sideways, the back button closes windows first, the game saves when the phone hides it, no install or full screen buttons.
- New privacy page: privacy.html (English and Turkish).
- Phones now say "Tap to start" on the title screen.
- In the app, the HUD and the buttons keep clear of the camera cutout.
- Starting a game is faster: big structures far away are no longer drawn ahead on the first frame, and building the village no longer throws away its feature index 1,900 times (on a slow phone the wait went from about 6 to 3 seconds).
- Small pictures are no longer read back from the graphics card while a game starts, so the first freeze is shorter.
- A wandering trader is never walled in any more (it happened in about 1 world in 100).
- Add ?fps to the address to see a speed counter.

## v30 – December 2026

- Phones: a stick, one attack button, a Talk button near shops and people, two potion buttons and one menu instead of 14 buttons
- Phones: the game asks to turn sideways, and draws fewer pixels so it stays smooth
- The Tailor: change how your hero looks for gold
- Fixed: Tab opened the side panel on top of an open window. Tab now only opens or closes the powers window

## v29 – December 2026

- Every kind of gear has its own picture for each tier, from Common to the new Mythic tier, also on the stands of the Showcase and on the weapon racks
- Legendary weapons have a power; Legendary armor, helmets and boots have a guard power. Mythic gear has two
- New Legendary shields, helmets, boots and necklaces, and a Tower Shield
- Artisan Row on the south road: Enchanter, Mythic Forge, Salvage and a daily Showcase
- Online: look at a friend's gear, and six feelings that everybody near you can see

## v28 – December 2026

- Gear has a level: stronger weapons, staffs, helmets and armor can be worn from level 5, 15, 25, 35 and so on. You can keep, store and sell them before
- Festival Beach: the village grows to the east with a stage, a carousel, a big wheel, food carts and a song of its own
- A waiting yard in front of the arena, with benches and a board with your records
- Fixed: the music played once and then stayed almost silent in the Bazaar and at the harbor
- Fixed: the music did not come back after the computer slept or the tab was hidden
- Fixed: the travel stone of the Bazaar stood behind a stall and could not be used. It now stands at the Bazaar gate
- Fixed: toads and leeches lived on the road between the Bazaar and the harbor

## v27 – December 2026

- The Grand Bazaar: rent a stall by the hour with diamonds from the game and sell your own things to other players and to the townspeople, also while you are away
- Three traveling merchants, a deal of the day and a wanted board
- Online: a chat window with history, whispers and quick phrases in the language of the reader, a players window (O), travel to a friend, invite links, mute and remove. You can open or join a world in the middle of a game
- Online: players far away from each other get much less data, so walking apart stays smooth
- Six new lands in the last east: Thunder Peaks (110), Glass Desert (160), Mammoth Tundra (185), Obsidian Citadel (210), Sky Gardens (300) and The Hollow Sun (325), with 18 creatures, 6 champions and 6 caves
- The broken crown: six hidden pieces, and a reward that stays
- 8 weapons with a power, 8 weapon types, 2 armors, 2 sets and a bag with 48 places
- Nine new songs, and melodies with longer, softer notes
- Fixed: people at the harbor stood still
- Fixed: some names of rings were translated wrongly in Turkish

## v26 – December 2026

- Six new lands in the far east: Lost Carnival (35), Rune Highlands (42), Dreamwood (57), Pearl Abyss (95), Dragon Spine (140) and The Veil (275), with 18 creatures, 6 champions and 6 caves
- The world map: zoom, drag, click a place and walk there. Places show up when you have explored them
- A bigger village: harbor with ships, telescope and oddities shop, a ranch with a race, a paddock and a garden for pets
- 14 horses with friendship and saddles, 12 pets with levels, and mystery eggs
- 12 weapons with a power, new weapons, armors and sets, bags with 36 and 42 places, sealed relics and strange things
- Events: four new ones, a new board and a reward road with ten gifts
- The arena is much larger: twists, champions, ranks, a shop and a daily challenge
- Choosing a hero: man or woman, each with three looks
- Fixed: ten houses in the village were invisible but blocked the way
- Fixed: in online games the world could be too large to send, and friends stayed behind after the arena or the Deepway. The world is now sent at half the size
- Fixed: villagers could stand inside a fence, and the small map covered the full screen button on small phones

## v25.2 – December 2026

- The game now draws as often as your screen can show: up to 144 pictures a second on a 144 Hz screen instead of 60. Attacks, effects and creatures keep the same speed.
- Walking is even: no more tiny stop on every tile.
- The ground is renewed in small parts, and creatures you cannot see are no longer drawn.

## v25.1 – December 2026

- The game runs much smoother: the ground and the maps are no longer drawn again for every picture
- The short freezes in the open world are gone
- Fast screens (120 or 144 Hz) no longer make the game work twice as hard

## v25 – December 2026

- Three new lands: Lavender Hills (50), Shipwreck Bay (65) and Alchemy Gardens (85), with 9 new creatures, 3 champions and 3 songs. They fill the gap between Skyreach and the Crimson Court
- New experience rules: what a creature gives depends on its level, and every level takes longer than the one before
- One reward is at most a third of a level, and quests pay by your own level
- The small map fits better on phones

## v24 – December 2026

- Eight lands for high levels: Crimson Court (75), Gladiator Sands (100), Jade Terraces (125), Golden Hive (150), Inkwood (175), Valley of Kings (200), Titan Forge (225) and Edge of Time (250), with 24 new creatures and 8 champions. Gates open at the right level
- An ultimate attack for every weapon, paid with mana: Blade Storm, Thousand Arrows, Falling Star and Shadow Dance (Y key)
- Training sword, bow, staff, dagger and shield: weak in a fight, but your powers grow much faster
- Mirror Flats, Gloomhold Moor and Skyreach, with new creatures, champions and three caves
- The village is much bigger: garden, inn, museum, town hall, curios and the tinker
- World events every 20 minutes, three titans, a festival stall and a few secrets nobody explains
- Bombs, frost flasks and smoke bombs
- Creatures hit less often, and from level 30 one hit can only take a part of your health
- Potions heal more when you have a lot of health
- Fixed: a sleeping stone, a relic or a cave could be missing in some worlds; errors for villagers while you are in the arena

## v23 – December 2026

- The world is twice as large: Blossom Valley, Sunken Kingdom, Coral Isles, Clockwork Ruins, Giants' Graveyard and Void Gardens, with 24 new creatures
- The Deepway: six connected lands under the ground with 21 new creatures, five seals and a secret boss that returns every week
- Secrets: 26 lost relics, treasure maps, sleeping stones and six more hidden caves
- Balance: strong creatures are dangerous again, levels above 5 take longer, the deep floors give less gold, and dodge, critical chance and lifesteal have a limit (45%, 70%, 22%)
- Champions and bosses are bigger than other creatures
- The village loads faster, and names on the world map no longer cover each other on phones

## v22 – December 2026

- Seven hidden caves with daily treasure
- Dungeon floors are more than twice as large, with themed rooms, pools, jars and rune stones
- The arena is round, with stands, a crowd, banners and fire jets
- The Fair with four small games
- The Goals window moved to the J key. G drinks a mana potion again, as before v21

## v21 – December 2026

- Every creature has its own power, and red tiles warn before a strong attack
- Three regions in the south: Amber Valley, Glowcap Hollow and the Dragon Coast
- Travelers, traders at the camps and more animals
- Goals window: weekly goals, region mastery, five world tiers, trophies

## v20 – December 2026

- Three high level regions in the far east
- Items stay on the ground until you pick them up, and loot is rarer
- Potions in the corner, powers that grow with use, worn gear visible on the hero
- Bigger Market Square, storehouse shelves, bags, trophies

## v19 – December 2026

- Girl and headscarf heroes
- Market buildings with pictures of the goods

## v18 – December 2026

- A world more than twice as big, travel stones, horses, day and night, weather
- New music and a new title screen

Older versions are in the [commit history](https://github.com/axmedooo/runeveil/commits/main).
