# The Living Realm — Alderfall

Open LivingRealm.html for offline solo play in a desktop WebGL 2 browser with keyboard and mouse. The save stays in that browser for that URL. Version one remains in v1/LivingRealm.html.

Double-click Play Alderfall.command on this Mac or run npm start, then visit http://127.0.0.1:4173 and choose Join shared village in two windows. Solo and shared progress are separate. Shared village snapshots are written every 15 seconds to .alderfall-PORT.json. A departing player returns their coins to the elders. Shared characters are temporary. The default server only accepts connections from this Mac. For a private trusted Wi-Fi playtest, run HOST=0.0.0.0 PORT=4174 node server.mjs and open the host computer's LAN address at port 4174. No public hosting, real money, accounts or production security. Do not expose this test server to the internet.

Use WASD, Shift to sprint, drag or left and right arrows to look around, scroll to zoom, E to interact, Space to slash, Q to dodge and L for the ledger. Bring two ore and one rune to the guild and invest six crowns at the keep. Villagers compete for guild orders and invest their own earnings. Six projects change the map. Later contributions fund patrols. Try helping the blacksmith while the forge is active, or speaking to Sable after a wisp fight. Online play continues while the ledger is open.

## Living village

The shared village runs while the server is up, including when there are no players. Solo resumes from its local save. Both modes simulate up to ten minutes of missed village activity on load. The solo ledger pauses simulation. L opens standings and accounts. A full day takes 216 seconds.

Sell individual ore near Moss or Vale with T for two crowns when they have money. Watch for the gold warning ring and tap F just before the strike, then use Space to counter. Dodge with Q. Late attacks can be queued. The wolf Beastman has higher base damage and a longer lunge.

## Development

Node 25 was used. npm ci installs dependencies. npm run build bundles the standalone pages. Restart the server after rebuilding. npm test runs simulation checks. With a running local server, node coop.mjs tests two clients and npm run browser captures screenshots using the local cached Chromium binary. To repack the four GLBs run python3 pack.py before building.

Character models and animations by Kay Lousberg, KayKit Adventurers CC0, https://github.com/KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0 (assets/LICENSE.txt). Three.js MIT license included in the bundle. Scenery and game logic are original. No city game code or Overgeared assets were imported.
