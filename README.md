# The Living Realm — Age of Oaths

A small desktop fantasy sandbox about a village that grows while you make friends, enemies and a living. Fifteen named residents share a world of 90 crowns. Merchants buy supplies, miners compete with you for the same deposits, and villagers can fund construction without you.

![Meeting Lark in Alderfall](previews/meeting.png)

## Play

Open **LivingRealm.html** in a desktop browser with WebGL 2, a keyboard and a mouse. No account or internet connection is needed for solo play. The first load can take a few seconds. Saves live in the browser for that URL. The downloaded file and localhost have separate saves.

On the development Mac, double-click **Play Alderfall.command**. On another computer, install Node.js (tested with Node 25), run `npm ci` and `npm start`, then open http://127.0.0.1:4173/. Choose **Join shared village** in two windows to try co-op.

## First trip

Meet Lark beside the south road. Offer a handshake. Mine a blue crystal, return and share some ore. Find your new request in the field journal. Every villager has a separate opinion of you. You can choose a destination in the journal and follow the gold marker.

| Input | Action |
| --- | --- |
| WASD, Shift | Walk, sprint |
| Drag or left/right arrows, scroll | Rotate view, zoom |
| R | Meet the nearest resident or use a shop |
| J | Read memories, requests, friendships, rivalries and shop records. Track a person or shop |
| E | Mine, sell at the guild, hammer at the forge, invest or use a landmark |
| T | Sell one ore to Moss or Vale if they have money and trust you |
| Space, Q, F | Combo, dodge, timed guard. Guard as the warning turns gold, then counter |
| X | Intentionally attack a nearby villager. Ordinary attacks target monsters |
| L | Inspect the ledger, see village standings or restart solo |
| Esc | Close the current panel or open the ledger |

### What changes the village

- The guild buys two ore and a rune for six crowns. Follow the shipment to the forge and help the smith. Invest earnings with the elder. After six projects, further contributions fund patrols.
- Villagers can establish six stocked stalls. Prices depend on trust. Supplies include healing honey, weapon oil and rune tea. Residents can shop too.
- Witnesses remember violence. Fighters can retaliate, other villagers may flee, and injured residents stop working. A downed resident recovers after 38 seconds or can be healed with a rune. Making amends requires more than healing.
- A day takes 216 seconds. The solo ledger and conversations pause play. The shared simulation continues. Both modes catch up for up to ten minutes after loading a saved world.

<details>
<summary>Hidden requests and ending spoilers</summary>

Build trust through a handshake and gifts. Trusted builders ask you to fund a project, hunters ask for two wisp victories, and merchants ask for an ore sale. Complete the deed after receiving the request, then return and choose Talk. Each request grants a lasting perk, once per profession. Earn three sworn friends, defeat the northern guardian and bring three runes to the bell. Press E while the guardian is down. Starcall (C) heals allies and hits nearby wisps on a 22-second cooldown. Losing all sworn friends interrupts that power until you rebuild trust.

</details>

## Shared play and privacy

This server is for trusted playtests. It defaults to loopback, accepts up to eight connections, and has no public account system, moderation or transport encryption. For private Wi-Fi testing only, use `HOST=0.0.0.0 PORT=4174 node server.mjs` and connect through the host's LAN address. Do not expose the server to the public internet.

World snapshots are saved every 15 seconds and on normal shutdown to .alderfall-PORT.json. The returning browser's local profile key restores relationships, quests, achievements and learned perks. Shared backpacks and positions reset on disconnect and coins return to the treasury. A second simultaneous connection with the same profile gets a guest identity. Clearing browser storage loses access to the original profile. Keep snapshots and profile keys private.

## Development

- `npm run build` bundles the offline and server pages. Restart the server after rebuilding.
- `npm test` runs progression, economy, idle-world, relationship, combat, shop, ending and reconnect tests. The restart test uses a temporary world and port 4297.
- With the server running, `node coop.mjs` checks two clients and `npm run journey` exercises a social encounter in Chromium. Set CHROMIUM to your local executable path for the browser test.
- `python3 pack.py` repacks the four character GLBs before bundling. The older prototypes are in v1 and v2. The last pre-social build is commit 7b213cd.

Character models and animations by [Kay Lousberg, KayKit Adventurers](https://github.com/KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0), CC0 (assets/LICENSE.txt). Three.js MIT license is included in the bundle. The game world, characters' stories and quests are original.
