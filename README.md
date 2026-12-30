# The Living Realm — Riftbound

**[Play with friends and read the expansion guide](PLAYTEST.md)** · Launch **Share Alderfall.command** for a temporary HTTPS room.

A small desktop fantasy sandbox about a village that grows while you make friends, enemies and a living. Fifteen named residents share an initial supply of 90 crowns. The treasury tracks advances against offline savings to keep the village trading. Merchants buy supplies, miners compete with you for the same deposits, and villagers can fund construction without you.

![Meeting Lark in Alderfall](previews/meeting.png)

## Play

Open **LivingRealm.html** in a desktop browser with WebGL 2, a keyboard and a mouse. No account or internet connection is needed for solo play. The first load can take a few seconds. Saves live in the browser for that URL. The downloaded file and localhost have separate saves.

On the development Mac, double-click **Play Alderfall.command**. On another computer, install Node.js (tested with Node 25), run `npm ci` and `npm start`, then open http://127.0.0.1:4173/. Choose **Join shared village** in two windows to try co-op.

## The streets of Alderfall

Press **U** to open the field journal. Pick a story, learn any trade, look up family ties, hunt for 12 hidden finds or accept a timed guild job. Solo pauses in the journal. Shared rooms keep running.

![Alderfall field journal](previews/journal.jpg)

| Action | Input |
| --- | --- |
| Lift, set down, salvage or search | Y near the object or worktable |
| Throw a carried box | H |
| Grapple a lesser wisp and throw it | Face it, tap H, turn with movement and tap H again within three seconds |
| Thrust or sweep | J or Shift + J, holding a direction to aim |
| Choose a side | 5 or 6 at the final table |
| Practice your selected trade | I for tracking, tempering or reading stars. F then strike for Vanguard |
| Answer a puzzle | 7, 8 or 9 following the on-screen options |

Plain cargo can be carried to the guild entrance for delivery. A red strap marks an owned shipment. Witnesses can alert Finn. Bring two ore to the Watch archive for restitution. At 17:00 look for rivals walking to Stillwater Inn in the northwest. A rune can end a fight.

The six journal investigations are separate from the main wage story. Each has two mutually exclusive outcomes per character. **Jobs** lists 16 repeatable commissions. The clock starts when you accept. Only new work counts. Collect rewards at the guildhall table. Abandoning a job resets that run.

Run `npm test` for regression checks or `node hour-check.mjs` for an accelerated hour with one idle player. With the server running on port 4173, `PORT=4173 node field-browser.cjs` checks the journal and cargo interactions in Chromium.

## The Missing Wages

Mine a blue vein with **E**. The stamp you uncover leads to Bram’s smithy on the east side of the square. Walk in through the south door, approach the coals and press **E**. Follow the trail west to the guildhall. Your decision about the ledger changes who trusts you.

![Inside Bram’s smithy](previews/inside-forge.jpg)

* Walk into any of ten houses from the south. Use **E** at the back table. Walk toward the bottom of the screen to leave.
* Stand beside the ore cart on the east–west road. **E** boards or dismounts. The driver has room for one passenger and little patience for anyone blocking the wheels.
* Try running into a villager twice within 15 seconds. Friends are more forgiving. A stranger may run or fight. Check **Tab** for memories.
* Ore blocks your path until mined. A depleted vein waits to regrow if you stand on it.

## Choose your kin

[Human](previews/kin-0.jpg) · [Elf](previews/kin-1.jpg) · [Beastman](previews/kin-2.jpg) · [Dwarf](previews/kin-3.jpg)

| Kin | Basic attack | Specialty |
| --- | --- | --- |
| Human Vanguard | Sword combo and shield | Guard within 3.5 metres of allies to block creature attacks against them. |
| Elf Arcanist | Ranged staff bolts | The third consecutive bolt freezes creatures. Use 1–3 for additional spells. |
| Beastman Ravager | Fast claw strikes | Heavy blows drive staggered enemies farther back. |
| Dwarf Blacksmith | Broad hammer blows | The third swing hits all around you. At the forge use M to reinforce a blade once for 3 ore and a rune. It retains your mark and gains 25 integrity, even after resale. |

Forged blades empower each kin's native weapon. In duels and open combat weapon quality, echoes and strength (magic for elves) raise damage up to five before the Rift bonus. Ashbound adds two in the Rift.

## The Crown Arena

Press **N** for opt-in nearby voice in shared play. **M** opens the workshop, exchange and shop charters. **P** opens the council, exchange rates, siege entry and world epics. **K** toggles sneaking. **O** requests pointer lock.

The friends room checks for volunteers every ten minutes. Each faction needs a leader with at least 5,000 matching deeds. Losing entrants above level 10 reset to 10 and losing entrants sacrifice the blade equipped at entry. Read the [playtest guide](PLAYTEST.md) before enlisting.

## Emberworks

Read the [two-review decision log](REVIEW.md) for the scope, open risks and next playtest.

![Timed smithing at Bram’s forge](previews/forge.png)

1. Mine two ore and a rune. A Dwarf can get enough from one vein. Use M to track the forge east of the square.
2. At Bram, B starts smithing. Press B in the gold zone once for each of the four steps. Timing, kin and practice affect quality. A guardian core is required for Mythic gear. Escape cancels the attempt. E still helps with village orders.
3. M shows the equipped blade and reserve. Repair at Bram for one ore. Each repair costs five points of maximum integrity. The blade retires when maximum integrity reaches zero.
4. Track the striped Blade Exchange stall from M. List the equipped blade, then collect proceeds or withdraw unsold stock at the stall. The watch periodically buys serviceable weapons if the tool stall is open and funds allow.
5. V challenges a nearby player or accepts an incoming challenge. Click to spar and V again to end it. Duel health is separate. Watch the green stamina bar when attacking, sprinting, rolling or guarding.
6. Harming villagers costs deeds. Witnesses can alert Finn. Pay restitution near the elder using M. This does not erase a personal grudge.

On touch devices, use landscape orientation, move with the left stick and drag on the scene to look around. Tap Forge in place of B. Tested with Chromium touch emulation. Hardware performance is unmeasured.

## First trip

Meet Lark beside the south road. Offer a handshake. Mine a blue crystal, return and share some ore. Find your new request in the field journal. Every villager has a separate opinion of you. You can choose a destination in the journal and follow the gold marker.

| Input | Action |
| --- | --- |
| WASD, Shift | Walk, sprint |
| Drag or left/right arrows, scroll | Rotate view, zoom |
| R | Meet the nearest resident or use a shop |
| Tab | Read memories, requests, friendships, rivalries and shop records. Track a person or shop |
| E | Mine, sell at the guild, hammer at the forge, invest or use a landmark |
| T | Sell one ore to Moss or Vale if they have money and trust you |
| Space | Jump |
| P, 1–3, 4 | Character sheet, kin arts, Starcall |
| Z, G | Cross the north bell portal, steal at a stocked stall |
| Click or J, Q, F | Combo, dodge, timed guard. Guard as the warning turns gold, then counter |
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

Use the [friends launcher](PLAYTEST.md) for account-based play. The default npm start server is a separate loopback guest world.

Shared progress uses the Node SQLite module. On first startup the server imports the previous .alderfall-PORT.json if available and retains the source. New checkpoints go to .alderfall-PORT.sqlite every five seconds, on disconnect and on graceful shutdown. Use one process per save. Stop the server before copying the database for backup.

In local guest mode, the same browser profile at the same URL restores the character, kin, inventory, coins and relationships. A second connection with that key is temporary. Browser storage is the only key to a character. Losing it can strand coins. Do not share browser credentials or local save files. Public play uses a separate account database and recovery codes. The standalone HTML and server solo mode use browser storage separately.

## Development

Run npm run playtest against the local server for the smithing, shared, standalone and touch checks.

- `npm run build` creates LivingRealm.html for offline play and index.html with web/ assets for HTTP use. Restart the server after rebuilding.
- `npm test` runs progression, economy, idle-world, relationship, combat, shop, ending and reconnect tests. The restart test uses a temporary world and port 4297.
- With the server running, `node coop.mjs` checks two clients and `npm run journey` exercises a social encounter in Chromium. Set CHROMIUM to your local executable path for the browser test.
- `python3 pack.py` repacks the four character GLBs before bundling. The older prototypes are in v1 and v2. The last pre-social build is commit 7b213cd.

Character models and animations by [Kay Lousberg, KayKit Adventurers](https://github.com/KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0), CC0 (assets/LICENSE.txt). Three.js MIT license is included in the bundle. The game world, characters' stories and quests are original.
