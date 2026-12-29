# Riftbound playtest

## Playing together

1. On the host Mac, double-click **Share Alderfall.command** or run `npm run share` in the project folder. The host needs Node 24 or newer, npm dependencies installed with `npm ci`, and OpenSSH. Only one host starts the game server.
2. Send the HTTPS address printed in Terminal to friends you trust. The [Pinggy relay](https://pinggy.io/docs/) handles TLS and can see traffic. The address can include the host’s network address. Anyone who has the link may register. Use unique game-only passphrases. Avoid personal information.
3. Each friend opens the same address, chooses **Enter site** on the relay screen if shown, picks a kin and clicks **Join shared village**. Create an account. Save the recovery code privately before entering. Returning players select **Sign in**. Each handle owns one persistent character and can play in one tab at a time. Changing the kin selection on the title screen will not replace that character.
4. Meet on the south road near Lark. Hold Shift to sprint. Click to attack, right-click to guard, press Space to jump. P opens the hero sheet and the council. Try a duel with V. North of the red warning, ordinary sword attacks can hit other players. Defeat transfers 40% of carried ore and runes, rounded down.
5. Keep the Mac awake, connected and the Terminal window open. Control-C stops sharing. The free session can end early and expires after about an hour. Reopen the launcher for a new URL and send that one to the group. Sign in again on the new domain. Accounts and the world stay on the host Mac.

The shared world supports up to 12 simultaneous connections and 300 registered handles. This is a friends alpha with no moderation service or uptime guarantee. Solo mode on a temporary URL depends on that URL's browser storage. Use LivingRealm.html for a stable offline solo save.

## Hosting

The launcher uses port 4189. Keep the private guest server on loopback port 4173. Never tunnel the guest server. With the public server stopped, back up both hidden files `.alderfall-4189.sqlite` and `.alderfall-accounts-4189.sqlite` together. The second contains password hashes and session records. Keep backups private.

For a stable URL, use a persistent host with HTTPS and a WebSocket reverse proxy forwarding to 127.0.0.1:4189. Set PUBLIC_ORIGIN to the exact HTTPS origin with no trailing slash. Run `docker compose up -d --build` on that host. The compose volume starts empty. To migrate an existing world, restore both databases to /data with ownership for the node user before starting. Use one instance only. No paid host is provisioned. The container configuration has not been run on this Mac.

## Playing the expansion

- **N opens voice in shared play.** Listening and microphone access are separate choices. Voice defaults to off. Switch between whisper (3 m), talk (18 m) and shout (35 m). Mute individual players from this panel. Stopping the mic keeps listening enabled. Hiding the tab stops the mic. The relay and host can access active audio. The game does not save it.
- **M opens the workshop and business panels.** Bring two ore and a rune per piece to the forge. Armor absorbs every third creature hit, the tool improves yield and the accessory adds mana. Elves can enchant working blades. A maker can inscribe a top-tier blade once. Mythic weapons awaken, as do some legendary weapons. A conflicting personality can reduce damage.
- **Claim a plot for four crowns.** Visit the marked plot near (−6, 8), (10, 12), (−10, 12), (112, 4) or (120, 4). List the equipped blade and pay one crown per 216 seconds of clerk coverage. Listings belong to the exchange and the stall. Customers can buy while the owner stands nearby or the clerk is paid. NPC watch purchases require a developed village with an adequate treasury. The clerk is a paid resident who continues their customary rounds.
- **K toggles sneaking** and shortens the sight range for theft. G steals from stocked stalls. Protectors can take a contract at Watch through P. O requests pointer lock on supported browsers.
- **P opens the council.** At the keep, the ruler can change the levy, fund patrols, pay the watch and seed a reserve. Trade ash at the keep or Ash Market. All currencies and seals are fictional and stay inside the simulation.
- **Read the loss rules before enlisting.** The Mac sharing launcher checks for opposing volunteers every 10 minutes. The regular server defaults to 30 simulated days. WAR_SECONDS overrides the interval. Each side needs a volunteer at ±5,000 deeds. Up to five additional volunteers with at least 1,000 matching deeds join each side by ranking. The arena has three 30-second rounds. Hold the shrinking seal, knock out opponents and protect your leader in the final round. Bystanders can orbit the fight from P.
- **Losing volunteers above level 10 return to 10** and can redistribute points. A losing volunteer's equipped blade breaks into salvage even at lower levels. Reserves, property, completed achievements and funds survive. A tie preserves both sides. Disconnected contestants receive results when they return.

## Scope and limits

This is the Mac-hosted friends build. The client has text-led kin introductions, a terraced valley with a stream, a bridge, stairs, a separate Rift and an arena. The boss summons helpers and casters fire moving orbs. The chronicle records milestones and three consecutive Eclipse victories trigger an empowered boss encounter.

The game uses the Node simulation with SQLite, binary MessagePack updates and a server-relayed Web Audio channel. The 80 m visibility filter applies to players. Public scenery and NPC data remain shared. The playtest has no Rust or Postgres migration, LiveKit service, production hosting, real-money creator payouts, identity verification, NFC or venue access. It uses automatic team selection, an orbit spectator camera, simplified crafting stages and a single physical listing per seller. Dedicated cinematic scenes, full biome expansion, animated clerk shifts, backfilled NPC teams and the production infrastructure remain outside this release.

## Verification

Run `npm test` for economy, social, combat, persistence, movement, progression and governance tests. Run `npm run load` for a simulation-only benchmark. Run `npm run network` to test 100 loopback WebSockets, synthetic voice range, mute and binary updates. Set CLIENTS=200 for the larger run. The test raises the connection cap only on an isolated server. Use `TEST_URL=https://your-host node online-test.mjs` and `TEST_URL=https://your-host node account-browser.cjs` against a test instance. They register random test handles, which stay in that database. Browser checks require a Chromium executable set via CHROMIUM or the development Mac's Playwright cache.
