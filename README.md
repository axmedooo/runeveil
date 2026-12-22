# Runeveil

A real-time pixel-art dungeon RPG that runs in your browser, alone or online with up to 8 players. In English and Turkish.

**[Play now](https://axmedooo.github.io/runeveil/)** · [All features](docs/FEATURES.md) · [Changelog](CHANGELOG.md)

![The world map with its 46 regions](docs/images/worldmap.png)

| | |
| --- | --- |
| ![The village and its market](docs/images/village.png) | ![Amber Valley](docs/images/amber.png) |
| ![The Lavender Hills](docs/images/lavender.png) | ![Shipwreck Bay](docs/images/shipwreck.png) |
| ![The castle of the Crimson Court](docs/images/crimson.png) | ![The Gladiator Sands](docs/images/gladiator.png) |
| ![The Jade Terraces](docs/images/jade.png) | ![Blade Storm, the ultimate attack of the sword](docs/images/ultimate.png) |
| ![The harbor of the village](docs/images/harbor.png) | ![The Dreamwood](docs/images/dreamwood.png) |
| ![The Dragon Spine](docs/images/dragonspine.png) | ![The Veil](docs/images/veil.png) |
| ![Blossom Valley](docs/images/blossom.png) | ![The Forgotten City in the Deepway](docs/images/deepway.png) |
| ![The Void Gardens](docs/images/void.png) | ![The round arena with its crowd](docs/images/arena.png) |
| ![A hidden cave](docs/images/cave.png) | ![A lava room in the Inferno Halls](docs/images/dungeon.png) |

| | |
| --- | --- |
| ![The Grand Bazaar](docs/images/bazaar.png) | ![The Sky Gardens](docs/images/sky.png) |
| ![The Glass Desert](docs/images/glass.png) | ![The Obsidian Citadel](docs/images/citadel.png) |
| ![Festival Beach](docs/images/beach.png) | ![Artisan Row](docs/images/artisans.png) |
| ![Gear from Common to Mythic](docs/images/gear.png) | ![Runeveil on a phone](docs/images/phone.png) |

## What is in the game

- **A big open world**: 46 regions, from level 1 to level 325, with their own creatures, champions, weather and music, plus horses and travel stones. Click the map and your hero walks there
- **The Deepway**: a second world under the first one, with six connected lands, shortcuts to the surface, five seals and one door that should stay closed
- **Secrets to find**: 26 lost relics, treasure maps with a red cross, sleeping stones, whispering stones, a door that moves every day a broken crown in six pieces and 29 hidden caves
- **The Grand Bazaar**: rent a stall with diamonds you found, put your own things on it and set the price. Friends buy from you, and the townspeople too, even while you are away
- **Made for phones too**: a stick to walk, one attack button, a Talk button that shows up next to shops and people, two potion buttons and one menu for the rest. The game asks to turn the phone sideways and draws fewer pixels, so it stays smooth
- **The Tailor**: change how your hero looks after the start, for gold
- **Gear you can tell apart**: every sword, axe, hammer, bow, staff, dagger, shield, armor, helmet, pair of boots, ring and necklace has its own picture for Common, Rare, Epic, Legendary and the new Mythic tier. Legendary and Mythic gear carries powers
- **Artisan Row**: the Enchanter, the Mythic Forge, the Salvage bench and a Showcase with new pieces every day, on the south road of the village
- **Gear with a level**: stronger swords, bows, staffs, helmets and armor need level 5, 15, 25, 35 and so on. You can find, store and sell them earlier, and wear them when you are ready
- **Festival Beach**: a stage with a bard, a carousel, a big wheel and food carts east of the harbor, and a waiting yard in front of the arena
- **An endless dungeon**: 6 underground worlds with themed rooms, secret chambers and a boss every 5 floors
- **The Arena**: wave after wave of creatures in front of a cheering crowd, with twists, champions, ranks and a daily challenge
- **Creatures with their own powers**: they pounce, dig, steal, split and hide in their shells
- **Ultimate attacks**: every weapon has one, paid with mana
- **A growing village**: a garden, an inn, a museum, a town hall with projects, a harbor, a ranch, and an event every 20 minutes
- **4 classes, gear you can see on your hero**, armor sets, crafting, 12 pets, 14 horses and skills that grow when you use them
- **Long-term goals**: weekly goals, region mastery, 5 world tiers and trophies
- **The Fair**: four small games of skill
- **Works as an app** on computers, tablets and phones. Solo games also work without internet

## Play with friends

**Public worlds:** choose **Play online**, then **Open world**. You join an open world, or open a new one.

**Private room:**

1. One player chooses **Play online**, then **Open a room**. The game shows a 5-letter room code.
2. Friends choose **Play online**, then **Join a friend**, and type the code (up to 8 players).
3. The party shares one world, XP and loot. Press **Enter** to chat and **O** to see who is playing.

You can also open your world, or join one, in the middle of a game: press **O**. The players window has an invite link that opens the game with the code already filled in. From there you can travel to a friend, whisper, mute somebody, or, as the leader, remove a player.

Players connect directly to each other (WebRTC, through the free PeerJS service), so no account is needed. The host should keep the game open.

## Bloodline mode

Choose **Bloodline** under Rules when you create a hero. Death is permanent, but your family lives on: gold goes to the family estate, you buy upgrades for every future heir, and then choose one of 3 heirs with random traits.

## Controls

| Key | Action |
| --- | --- |
| Click | Walk, attack, talk |
| Q E R | Skills |
| Y | Ultimate attack |
| F | Target the nearest enemy |
| H / G | Health / mana potion |
| T | Pick up the nearest item |
| Z X U | Throw a bomb, a frost flask or a smoke bomb |
| 1-9, 0 | Use a bag item |
| B / I | Bag |
| C | Character sheet |
| J | Goals |
| K | Bestiary |
| Tab | Powers |
| V | Show or hide the small map |
| Space | Stop, or reel in a fish |
| Enter | Chat (online) |
| O | Players, play together |
| M / N | Sound / music |
| R / Esc | After death: respawn / title |

On phones and tablets there are touch buttons for all of this.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The whole game in one file, without libraries to install |
| `manifest.webmanifest`, `sw.js`, `icons/` | Make it installable and playable offline |
| `docs/` | Feature list and pictures |

To run it on your computer, start any static web server in this folder, for example `npx serve`, and open the address it prints.

Made by Ahmet Allahverdiyev.
