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

## Phase coverage

| Phase | Playable or tested | Open work |
|---|---|---|
| 0 | Hashed web models, offline build, clock and healing corrections | Full source tree reorganization |
| 1 | Raised northern terrace, jump and knockback, mouse combat, four kin objectives and field notes | Full terrain, water, stairs, prologue scenes and sound pass |
| 2 | XP through level 100, six stats, five earned traits, three abilities per kin, enemy variants and enraged guardian | Full poise and critical systems, enemy projectiles, summons and skill-specific animation |
| 3 | Five alignments, witnessed stall theft with G, duels, northern open combat, Rift exile, ash penance, market and forge | Bounty contracts, advanced stealth, full border wilderness and encounter content |
| 4 | Four-step forge, six grades, inscriptions by maker, echoes on top blades, repairs and degradation, price selection and tax carry | Armor, accessories, tools, enchantment, custom lore, property and hired staff |
| 5 | Council seat, tax and morale, rebellion, timed three-round Rift control contest, chronicle | Party drafting, separate arena, spectator camera, treasury and currency management, championship resets |
| 6 | Handle accounts, password recovery, cookie sessions, SQLite saves, WebSockets, peer visibility within 80m, touch controls, deployment files | Always-on hosting, compiled backend, binary replication, large network tests, proximity voice, payouts, NFC and venue services |

The contest checks for an online Paragon and Exile every 30 days of simulated time. For a fresh development world set WAR_SECONDS=600 before first startup. The rivals score by occupying the Rift centre over three 30-second rounds. No championship destroys items or levels in this version. All crowns are fictional and stay inside the simulation.

## Verification

Run `npm test` for economy, social, combat, persistence, movement, progression and governance tests. Run `npm run load` for a simulation-only benchmark. Use `TEST_URL=https://your-host node online-test.mjs` and `TEST_URL=https://your-host node account-browser.cjs` against a test instance. They register random test handles, which stay in that database. Browser checks require a Chromium executable set via CHROMIUM or the development Mac's Playwright cache.
