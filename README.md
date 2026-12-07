# Runeveil

A real-time pixel-art dungeon RPG that runs in your browser. Single HTML file, no install, no libraries.

**Play now: https://axmedooo.github.io/runeveil/**

## Play online with friends

1. One player picks **HOST ONLINE** on the title screen and starts. The game shows a 5-letter room code.
2. Friends pick **JOIN ONLINE**, type the code and start (up to 4 players).
3. The party shares one world: same floors, same enemies, shared XP and loot. Press **Enter** to chat.

Players connect directly to each other (WebRTC, via the free PeerJS service), so no account or server is needed. The host's tab runs the world, so the host should keep the game open.

## Features

- **Online co-op** for up to 4 players with room codes, party panel, chat bubbles and revive beside your party
- **Hero creator**: name, 8 outfits, 4 classes (Knight, Archer, Mage, Rogue)
- **Village hub**: Merchant (buy/sell), Smith (upgrade weapon and armor up to +10), Sage (quests), Tamer (pets), Stash, healing fountain, waypoint portal
- **Skills with mana**: 3 per class on Q / E / R
  - Knight: Cleave, Shield Bash (stun), War Cry
  - Archer: Multishot, Venom Arrow, Arrow Rain
  - Mage: Fireball, Frost Nova, Mend
  - Rogue: Backstab, Smoke Bomb, Shadow Step
- **Perks**: pick 1 of 3 on every level-up (crit, lifesteal, attack speed, dodge, regen and more)
- **4 biomes** with their own enemies, music and effects: Cursed Crypt, Frozen Depths, Inferno Halls, The Void
- **Bosses** every 5 floors (they summon minions), **elite** enemies with special traits, ranged enemies, mimic chests
- **Loot**: weapons, armor, rings and amulets with random stats, health and mana potions, scrolls
- **Quests**: kill, elite, floor and boss quests with gold and XP rewards
- **Waypoints**: return to floors 1, 6, 11, ... from the village portal
- **Floor curses and blessings**: Blood Moon, Gold Rush, Swarm, Thick Fog, Blessed Ground, Elite Hunt
- **Treasure Goblins** that run away with loot, catch them within 20 seconds
- **Pets** from the Tamer: Lucky Cat (collects gold), Wise Owl (+15% XP), Wolf Pup (bites enemies), Fairy (heals)
- **Shared Stash** in the village: 24 slots for every hero on your device
- **Phone and tablet support** with touch buttons
- **Auto-save** and CONTINUE button, **18 achievements**, character sheet
- Chiptune music per area, sound effects, smooth movement, minimap

## Controls

| Key | Action |
| --- | --- |
| Click | Walk / attack / talk |
| Q E R | Skills |
| F | Target nearest enemy |
| H / G | Health / mana potion |
| 1-9, 0 | Use bag item |
| Shift + click | Drop bag item |
| C | Character sheet |
| Tab | Big map |
| Space | Stop |
| Enter | Chat (online) |
| M / N | Sound / music |
| R / Esc | After death: respawn / title |

Made by Ahmet Allahverdiyev.
