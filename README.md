# Tok

Tok reimagines how people interact, transact, or collaborate: pay anyone with a link in the chat app they already use. They tap it, confirm with their face or fingerprint, and the USDC is in their own new Solana wallet. Nothing to install, no recovery phrase, no SOL.

[![live demo](https://img.shields.io/endpoint?url=https%3A%2F%2Ftok-server.onrender.com%2Fbadge)](https://tok-server.onrender.com/health) [![ci](https://github.com/drexthealpha/tok/actions/workflows/ci.yml/badge.svg)](https://github.com/drexthealpha/tok/actions/workflows/ci.yml) [![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/drexthealpha/tok/badge)](https://scorecard.dev/viewer/?uri=github.com/drexthealpha/tok)

Solana devnet. Test money only: devnet USDC has no value. Times are West Africa Time (WAT, UTC+1) unless marked UTC.

| | |
|---|---|
| Live page | https://drexthealpha.github.io/tok/ |
| Demo video | [Watch (2:46)](https://drexthealpha.github.io/tok/demo.mp4), recorded on the live devnet build (its real-phone part on an earlier build, 28 Nov; see Demo quality) |
| Claim program (devnet) | [`2pZCUFv63kde6rkaAaZ3GGhUu4u4jzM8kBcyshZ9qauH`](https://explorer.solana.com/address/2pZCUFv63kde6rkaAaZ3GGhUu4u4jzM8kBcyshZ9qauH?cluster=devnet) |
| Server and fee relayer (Kora) | https://tok-server.onrender.com/health (an uptime check runs every 10 minutes from Supabase's scheduler; the badge above says up or down) |
| Optional Android app | [Release v1.0.16](https://github.com/drexthealpha/tok/releases/tag/v1.0.16): `tok-android.apk`, signed with Sigstore. For Seeker phones, signing with the phone's wallet app; builds and passes its tests in CI, not yet run on a real phone. Receiving needs no app |

## Try it on one phone (30 seconds)

Each link below holds 0.01 devnet USDC, paid from Tok wallets on the live page: links 1 to 18 from one wallet on 28 Nov 2026, links 19 and 20 from other wallets on 29 Nov (they replace one received by the real phone in the demo video and one received in a final live check). No passkey on your device? Open a link and use **Receive with email instead** (a Pollar wallet, with a code sent to your email). Otherwise open one on a phone, tap **Receive with face or fingerprint**, and confirm with your face or fingerprint: the USDC lands in a new wallet of your own. A link can be received once; a received link says so, so try the next one. From 5 Dec (links 19 and 20: 6 Dec), a link nobody received can only be returned to its sender.

1. https://drexthealpha.github.io/tok/c#kHEb7MpMHtHxhrJiJrV1v6pFL1rhT6PbTkNgmYjUUwsyd
2. https://drexthealpha.github.io/tok/c#kCvTLh1tVWtHddtauCHcdbEoLfeARNPvzsuCsoG3CXgqD
3. https://drexthealpha.github.io/tok/c#k3H8dDYJ6UeQ2JV2hdMTT4L4C4pKs8oe2cg9XTCj19Bd3
4. https://drexthealpha.github.io/tok/c#kCf2CAxkhp2DQsuawX6tEccKzw8QYrRYCYWiyBDhUuXZi
5. https://drexthealpha.github.io/tok/c#kB9JnvpmS6zxW65ZCfKpDZGoqy4uKUkJB8uVDvJfadZS9
6. https://drexthealpha.github.io/tok/c#kDVJQqBkokv3iKE3od9L3BenjMkP4cENoJdUWdS1KxvYK
7. https://drexthealpha.github.io/tok/c#kEvDn418wFzuXABZxxjYKwNYHFS87D1UyJHY64CXqF3vh
8. https://drexthealpha.github.io/tok/c#k4xsr7Ldt33reuvrUW6WTpDcDNf7sNDhx1Tnq9b5bLD4A
9. https://drexthealpha.github.io/tok/c#kCtjTshUwhuJGkbEPVme7qJYLDxEYwZTDSmvG3wASMGGP
10. https://drexthealpha.github.io/tok/c#k6932Cc27auqzGXYoV5pLfkDi8FbdyKdJESEjMMkhXeBg
11. https://drexthealpha.github.io/tok/c#k4BZs2iRoPaVd58DERrR52nDtifX7QhX6ESZ1211niTZz
12. https://drexthealpha.github.io/tok/c#kCRsCivyc2X5DN66hL84BPjsJtGGfAsefk7qrvhefmS7o
13. https://drexthealpha.github.io/tok/c#k3H2JeTqBysvVh2CdqVRzjHCL7e9VVAvzCsm2FJKoGE5z
14. https://drexthealpha.github.io/tok/c#kALGMUm8PKJ7NXv8w6JgkPtBEF8L5xsMugsmLfM2qdV9j
15. https://drexthealpha.github.io/tok/c#kArb1XeH9LQvqAm6oaW5LghKc2qDCYU9HaUT4vCeTTzve
16. https://drexthealpha.github.io/tok/c#k8WeCgSJBP6L2UdBdbCYzR4k5qKo1D1BgdP4PunufV4xV
17. https://drexthealpha.github.io/tok/c#kHttSQXxSKYcjwGs2mt3wCWW5k1BPSRphrEyuiytAguzz
18. https://drexthealpha.github.io/tok/c#k9YAa1Rrg5LXYws22T4QbkWSj4jPx4xZnhmMCJPedCwED
19. https://drexthealpha.github.io/tok/c#kCtN2pjJXBkMryiRjMycbAA1k6eT2tUxyFLS3dSiQyjb6
20. https://drexthealpha.github.io/tok/c#k6M5Vdz9P3zwCvbsyLYkokm1QnQ2NxYuirqpDo9XzYB77

## Try it (two phones, about 2 minutes)

1. Phone A: open the live page, tap **Wallet**, then **Make my wallet**, and confirm with your face or fingerprint.
2. Phone A: copy the wallet address, open https://faucet.circle.com, pick **Solana Devnet**, paste the address, and get 20 devnet USDC.
3. Phone A: tap **Pay**, type an amount, tap **Pay**, confirm, and send the link to phone B in WhatsApp or SMS.
4. Phone B: tap the link. If the chat app's own browser cannot make a passkey, tap **Open in your browser** (or receive by email, below). On a real Android phone, a link tapped in WhatsApp opened in Chrome, where the passkey worked (in the demo video); the "Open in your browser" button was checked with the WhatsApp and Telegram user agents in an emulated phone browser. Tap **Receive with face or fingerprint**, confirm, and wait for **Received** with the transaction signature.

No install, no seed phrase, no SOL. The makers pay every network fee and rent deposit.

## Eligibility compliance

| Requirement (RULES) | Where to check |
|---|---|
| Open source | Public repo, [MIT licence](LICENSE) |
| Solana program address, devnet | [`2pZCUFv63kde6rkaAaZ3GGhUu4u4jzM8kBcyshZ9qauH`](https://explorer.solana.com/address/2pZCUFv63kde6rkaAaZ3GGhUu4u4jzM8kBcyshZ9qauH?cluster=devnet), source in [programs/tok-claim/src/lib.rs](programs/tok-claim/src/lib.rs) |
| Demo video under 3 minutes, the product in action | [2:46](https://drexthealpha.github.io/tok/demo.mp4), the live devnet build, no slides ([how it was made](tests/e2e/video.ts)) |
| Built before vs. during | [section below](#built-before-vs-during) |
| Project is ours, and we can demo and explain it | [How it works](#how-it-works), every part with its test in [Parts and their tests](#parts-and-their-tests) |

## Product clarity

The first screen is an amount and one main button, **Pay**, which lights up once an amount is typed; above it is a pass phrase switch and, under it before a wallet exists, **I already have a Tok passkey** ([screen](docs/images/pay.png) after paying, [code](web/src/screens/pay.tsx)). The receiver sees the amount and **Receive with face or fingerprint** ([screen](docs/images/receive.png), [code](web/src/screens/claim.tsx)), then **Received** with the devnet signature ([screen](docs/images/received.png)).

<img src="docs/images/pay.png" width="160" alt="Paid into a link"> <img src="docs/images/receive.png" width="160" alt="Receive with face or fingerprint"> <img src="docs/images/received.png" width="160" alt="Received, with the signature"> <img src="docs/images/chat.png" width="160" alt="Chat: a voice message with its length and text, a Solana Action tapped and paid"> <img src="docs/images/shop.png" width="160" alt="A Solana Pay request, refunded">

Frames from the demo video, devnet, 28 Nov 2026.

- Sender: type the amount, **Pay**, confirm with the passkey, then choose the chat and **Send** in the phone's share sheet: 4 actions plus the amount (5 when the browser needs a tap on **Share link** to open the share sheet). Counted the way the comparison table counts, without the passkey confirmation and with the amount, that is 5 as recorded, or 4 where the browser opens the share sheet by itself. The demo video counts the 2 inside Tok (**Pay** and the passkey); it runs in browser windows, which have no share sheet, so the link is copied instead.
- Receiver: tap the link, **Receive with face or fingerprint**, confirm: 3 actions, 4 if the chat app's own browser needs **Open in your browser**. No app, bank card, recovery phrase or SOL.

## Real-world impact

- A second person, on their own Android phone, received a Tok link sent in WhatsApp: the link opened in Chrome, the phone created a passkey with its own screen lock (fingerprint, face or PIN; Android hides that step from screen recordings), and the USDC arrived in a new wallet. On devnet: [`irgXXWwC…`](https://explorer.solana.com/tx/irgXXWwCJiKXxvj8SFWtZCMVT3M9e3HXpvMkxma8uhf87oLgJCbVQCBr7Hx4jRvqWVnTLQ3FaCqCAgPDjbzQUUq?cluster=devnet), 28 Nov 22:08 UTC; on video in the demo's real-phone part.
- Sending money costs the sender and the receiver nothing on Tok: the makers pay every fee and rent deposit, 3,377,880 lamports per pay link to a new receiver, the same in every link measured. Source pair: deposit [`4AqG5H7R…`](https://explorer.solana.com/tx/4AqG5H7RogKkLSFdsP93Bv2WVYcTSfKtUhooNinpRUEz1zJ3bweJMMLA7oNEGi6icivXkV8AnXkyg6WZY6BfzXaK?cluster=devnet) (2,966,560 lamports) and claim [`JqcCAjpM…`](https://explorer.solana.com/tx/JqcCAjpM281Wtt31LqtXnsdYqx39GDzDgWmBmKYPPX2AgX6YPT9kQPUB2NUtnH6UkfnZVr3is7zy9Xg38dePhLM?cluster=devnet) (411,320 lamports), measured with [scripts/link-cost.mjs](scripts/link-cost.mjs); that is $0.237 at $70.27 per SOL (CoinGecko, 29 Nov 00:26 UTC), 0.119% of $200 ([docs/LIVE-RUNS.md](docs/LIVE-RUNS.md)).
- The receiver needs only a phone browser that can make a passkey; when a chat app's own browser cannot, the page offers **Open in your browser** or receiving by email into a Pollar wallet ([screens](docs/images/phone-checks)).
- The money lands in the receiver's own wallet (a Swig smart wallet controlled by their passkey), and can move on to any Solana address, for example Solflare, where on mainnet MoneyGram cash-out runs in 170 countries and territories ([code](web/src/screens/wallet.tsx)).

## Demo quality

[Demo video](https://drexthealpha.github.io/tok/demo.mp4) (2:46, under 3 minutes): two phone-size browser windows side by side on the live devnet build, each with a virtual passkey, and after the receive section a real Android phone receiving a Tok link from WhatsApp with its own passkey; the browser-window parts show an action counter. Before the first frame, phone A's wallet was made and funded with 0.08 devnet USDC, and both pages loaded (2.4 s); after that nothing is cut out within each recording (the real-phone part is a second recording, placed after the receive section), and a section longer than its slot plays faster and says so in the top right corner. An earlier recording spent 428 s before the chat; its log did not show which step was slow. The script now logs every step's time: in this recording the same sections took 38 s. Later takes found these faults in the app, now fixed: a Pay or Move tap before the wallet had loaded, new chat messages hidden under the composer, and an Action button the demo wallet could not cover.

| Section | Shows | Speed |
|---|---|---|
| 1 | The one line | real time |
| 2 | Phone A pays 0.05 USDC into a link | real time |
| 3 | Phone B opens the link, receives into a new wallet | real time |
| 3b | A real Android phone: the link arrives in WhatsApp, opens in Chrome, Receive, the phone creates a passkey, Received ([devnet](https://explorer.solana.com/tx/irgXXWwCJiKXxvj8SFWtZCMVT3M9e3HXpvMkxma8uhf87oLgJCbVQCBr7Hx4jRvqWVnTLQ3FaCqCAgPDjbzQUUq?cluster=devnet)). Android hides the screen while it checks the fingerprint or screen lock; that 32 s plays at 8.1x. The chat and the account name are covered. This part was recorded before a fix, so the page shows the Pay screen for about 2 s while it loads; a claim link now shows a spinner instead | real time, one part 8.1x |
| 4 | Chat: message with a preview (Firecrawl), request, split, voice with its text (ElevenLabs), a Solana Action as buttons, tapped and paid by phone B | 1.2x |
| 5 | Cancel, send back, move to another wallet, a Solana Pay request found by its reference and refunded | real time |
| 6 | Open source, program address | real time |

The two videos were recorded at different times: the Pollar video (28 Nov) before the **Video** and **Program** links were added to the top bar (it receives by email, so the claim page's passkey step does not appear in it), the real-phone part (28 Nov, late) after the **Video** link and that step but before the **Program** link, and the demo's browser-window parts (29 Nov) on the live build of that night (one change since: the pass phrase switch got an accessible name). The Wallet screen in the video shows the times measured in that window, while this PC was also recording video; the timings under [Against the best](#against-the-best-measured) come from 30 runs made without recording video.

The video was made by [tests/e2e/video.ts](tests/e2e/video.ts), which drives the live page with two virtual passkeys and logs the time of every step.

## Deployment

| What | Where |
|---|---|
| Claim program, devnet, upgrade key removed | [`2pZCUF…qauH`](https://explorer.solana.com/address/2pZCUFv63kde6rkaAaZ3GGhUu4u4jzM8kBcyshZ9qauH?cluster=devnet); removal [`oeRHvxtC…`](https://explorer.solana.com/tx/oeRHvxtCogxRzVctWjgeTze5oRBLDyEo3LvXpFWuo7rBYFwa3DCThFB8KMTZvEw5LRvLAwTTgvRfswvxYfrLbhZ?cluster=devnet) |
| Live page | https://drexthealpha.github.io/tok/ ([Pages workflow](.github/workflows/pages.yml)) |
| Server and Kora fee relayer | https://tok-server.onrender.com/health ([Dockerfile](Dockerfile), [Kora config](deploy/kora.toml)); up or down badge above, uptime check every 10 minutes from Supabase's scheduler ([SQL](supabase/hosted/uptime.sql)) |
| Android app | [Release v1.0.16](https://github.com/drexthealpha/tok/releases/tag/v1.0.16), signed with Sigstore |
| Core Web Vitals of the live page | p75 of 5 runs in Chromium at phone size, CPU 4x slower, slow 4G: LCP 1.37 s, INP 72 ms, CLS 0 (targets 2.5 s, 200 ms, 0.1) ([script](tests/e2e/cwv.ts)) |

## Repo quality

- CI on every push: lint, types, unit tests, the program build, chain tests in LiteSVM against the real Swig program, chat tests on a local Supabase stack, a devnet test through the live Kora (on pushes to main), the Android APK, and a secret scan ([ci.yml](.github/workflows/ci.yml)).
- A pre-push hook runs the fast checks on what changed ([.githooks/pre-push](.githooks/pre-push)).
- Reproducible program build matched to devnet ([verify.yml](.github/workflows/verify.yml)); signed releases ([release.yml](.github/workflows/release.yml)); CodeQL ([codeql.yml](.github/workflows/codeql.yml)); property-based tests ([properties.test.ts](packages/core/test/properties.test.ts)); [security policy](SECURITY.md); pinned actions and images; lockfiles with exact versions.
- Every fact the build needed was read from live docs on day 1 and written down with its link: [docs/CHECKS.md](docs/CHECKS.md).

## Solana/SDK depth

| Capability | In Tok |
|---|---|
| Custom Anchor program | Deposit, claim, cancel, return after 7 days; rent back to the recorded payer ([lib.rs](programs/tok-claim/src/lib.rs)) |
| secp256r1 precompile, passkeys | Swig smart wallets signed in Swig's raw WebAuthn form ([wallet.ts](packages/core/src/wallet.ts), [webauthn.ts](web/src/webauthn.ts)) |
| Fee sponsorship with Kora | Users hold no SOL; the makers pay fees and rent; allow list in Tok's server and in Kora ([relay.ts](server/src/relay.ts), [kora.toml](deploy/kora.toml)) |
| `@solana/kit` | Every transaction on the page and the server ([chain.ts](web/src/chain.ts)) |
| LiteSVM | Program and wallet tests, clock moved 7 days ([tests/](tests)) |
| Solana Actions and Blinks | Tok's deposit as an Action; Actions shown as buttons in the chat only when every program is allowed ([actions.ts](server/src/actions.ts), [action.tsx](web/src/screens/action.tsx)) |
| Solana Pay | Requests with a reference, found by reference, refunds to the debited owner ([solanapay.ts](packages/core/src/solanapay.ts), [shop.tsx](web/src/screens/shop.tsx)) |
| Mobile Wallet Adapter | The Android app signs with the phone's wallet ([mwa.ts](web/src/mwa.ts), [android/](android)) |
| Token program read from the mint | Devnet USDC's owner program is read at run time ([tok.ts](web/src/tok.ts)) |
| Reproducible build | `solana-verify` build hash equals the devnet program ([verify.yml](.github/workflows/verify.yml)) |

## How it works

1. **Pay.** The page makes a new random key pair on the sender's phone: the claim key. The sender's passkey wallet deposits the USDC into a claim account of Tok's program, tied to the claim key's public key. The claim key's secret goes in the link after `#`.
2. **Send.** The phone's share sheet opens with the link. The browser never sends the part after `#` to Tok's web server. The chat service that carries the message does store the whole link, so anyone who can read the message can claim first, unless the sender turned on a pass phrase. The Pay screen says this.
3. **Receive.** The receiver's page reads the claim key from the link, makes a passkey, and sends one transaction: create the receiver's wallet, then claim with the claim key's signature. The page says **Confirm with your face or fingerprint** while the passkey prompt is open, then **Claiming**, then **Received** with the signature; or the reason, **Try again** and the form to receive with email instead.
4. **After.** The receiver can **Send back** or **Move to my wallet** (any Solana address, for example Solflare, where on mainnet MoneyGram cash-out is offered in 170 countries and territories; devnet USDC cannot be cashed out). The sender can **Cancel** before a claim. An unclaimed link goes back to the sender after 7 days: the sender's page sends that call when it opens, and the caller receives nothing.

```
sender phone                    Tok claim program (devnet)              receiver phone
passkey -> Swig wallet --deposit--> claim account [sender, amount,
                                     claim key, expiry 7 d, rent payer]
link: https://.../c#<claim key> ----------- any chat app -----------> opens link
                                <---claim (claim key signs)--------- new passkey -> Swig wallet
fees and rent: the makers' fee payer through Kora; every close returns rent to it
```

## Parts and their tests

Every part below has tests. CI runs them on every push except the checks that need a phone or the live page, which run outside CI and are listed with their results.

| # | Part | Tests | Where |
|---|---|---|---|
| 1 | Claim program (Anchor): deposit, claim, cancel, return after 7 days | deposit records sender, amount, claim key, expiry and rent payer; claim needs the claim key's signature; a second claim fails; only the sender cancels; return fails before day 7 and pays only the sender after (clock moved in LiteSVM); rent goes only to the recorded rent payer | `tests/claim.test.ts`, CI |
| 2 | Passkey wallet (Swig, secp256r1) | wallet made with the makers paying; a WebAuthn-format passkey signature moves USDC; another passkey or no signature fails; a passkey wallet pays a link and another claims it | `tests/wallet.test.ts` (real Swig program in LiteSVM), CI |
| 3 | Fee payer (Kora) and allow list | a user with 0 SOL gets a wallet through the live Kora and the makers pay fee and rent; a program off the allow list is refused; a transfer signed only by the fee payer fails | `server/test/relay.test.ts`, `tests/devnet/kora.test.ts` (live), CI |
| 4 | Web page: pay and claim | the part after `#` is sent to no server; "Confirm with your face or fingerprint" while the passkey prompt is open, then Claiming, Received; one plain sentence and Try again when no passkey was made; Open in your browser; the warning sentence; the day-7 return call; the two logged times | `web/test/*.test.ts*`, CI; live run `tests/e2e/live.ts` |
| 5 | Pass phrase (4 words, Argon2id) | encrypts and decrypts; a wrong phrase fails; the link alone does not hold the key; live: wrong words refused, right words claimed | `packages/core/test`, CI; live run |
| 6 | Send back and Cancel | send back pays the sender recorded in the claim; cancel before a claim returns the USDC; cancel after a claim fails | CI; live run |
| 7 | Move to my wallet | moves USDC to a typed address; a malformed address is refused before signing | CI; live run |
| 8 | Chat storage and real time (Supabase) | a message from A reaches B in real time; a non-member cannot read or write; nobody sends as someone else | `tests/supabase/chat.test.ts` (local Supabase in CI, and the hosted project) |
| 9 | Payment in the chat | the bubble's payment reaches the contact and shows its signature | live chat run `tests/e2e/chat.ts` |
| 10 | Request in the chat | paying from the bubble sends exactly that amount; shown as Paid; the database refuses a second payment | CI and live chat run |
| 11 | Split in the chat | one request per member; the parts add up exactly to the total | CI and live chat run |
| 12 | Voice messages (ElevenLabs speech to text) | stored and played for the other member; the text appears under it; an ElevenLabs error keeps the message without text | CI; live: the full spoken clip came back as "Thanks for lunch. I am sending you $5 now"; in the demo video the window records only 4 s of it, which came back as "For lunch. I am sending you $5 now. Thank" |
| 13 | Link previews (Firecrawl) | an ordinary page gets a preview; a pay link is never sent; nothing after `#` is ever sent | CI; live |
| 14 | Solana Actions as buttons in the chat | buttons only when every program the Action's transaction calls is on the allow list, plain link otherwise; signed by the user's wallet after a tap | CI; live chat run |
| 15 | Tok as a Solana Action | the endpoint returns a valid deposit, and a deposit made through it is claimable | `tests/pay.test.ts`, CI |
| 16 | Solana Pay and merchant refunds | paid with a reference; found by the reference; refund goes to the owner of the debited account, not the fee payer; a second refund is refused | `tests/pay.test.ts`, CI; live run |
| 17 | Android app for Seeker (Mobile Wallet Adapter) | the APK builds in CI; inside the app the phone's wallet signs pay, claim and chat in place of the passkey | `android/`, `web/test/mwa.test.ts`, CI. On a phone: not run yet |
| 18 | Core Web Vitals | measured on the live page | `tests/e2e/cwv.ts`, outside CI: p75 of 5 runs: LCP 1.37 s, INP 72 ms, CLS 0 (targets 2.5 s, 200 ms, 0.1: all pass). An earlier batch of 7 while this PC was also compiling had p75 LCP 4.46 s, INP 184 ms, CLS 0 |
| + | Email wallet (Pollar) | a receiver without passkeys signs in by email, gets a Pollar Solana wallet, receives the link, and sends with fees paid by Pollar | `web/test/pollar.test.ts`, CI. Live, 28 Nov: a person signed in by email, received a 0.30 USDC link into the Pollar wallet ([5yzejpmH…](https://explorer.solana.com/tx/5yzejpmHVkKZZgiWDr6Mz9xrZb5vmR5cZybk7X7AjqaqyeqvEFRxWSaGgEmo4gAp1qBxYDxGEMG8bK12WwgDJWYY?cluster=devnet)) and sent 0.10 on with the fee paid by Pollar ([4R8tuqkY…](https://explorer.solana.com/tx/4R8tuqkYwqbg7rVEUfQPSXaAxuErU3mQyL7Z4JUjFyH7MRiCK4PzYYBBE71qZkuL9tvbdY7cF4U8XWZy2REdJ8Vp?cluster=devnet)) |

Checks outside CI, with their results:

| Check | Device and date | Result |
|---|---|---|
| Argon2id time per try (64 MiB, 3 passes) | Emulated low-end Android (Chromium, CPU 4x and 6x slower), 28 Nov 2026 | 1.7 s and 1.9 s. On a real slowest phone: not run yet (the Wallet screen has "Measure one pass phrase try") |
| Mobile Wallet Adapter pay and claim on a phone | Android phone with a Solana wallet app | Not run yet: needs a real phone with a wallet app |
| Core Web Vitals on the live page | Chromium, phone size, CPU 4x slower, slow 4G, 28 Nov 2026 | p75 of 5 runs: LCP 1.37 s, INP 72 ms, CLS 0 (one run of the 5 had INP 320 ms) (targets 2.5 s, 200 ms, 0.1: all pass). An earlier batch of 7 while this PC was also compiling had p75 LCP 4.46 s, INP 184 ms, CLS 0 |
| Chat apps' own browsers and passkeys | Emulated user agents of WhatsApp and Telegram on Android and iPhone, 28 Nov 2026 | All four show "Open in your browser" and the email option; Chrome on Android shows the passkey button ([screenshots](docs/images/phone-checks)). Inside the real apps: on a real Android phone, 28 Nov 2026, a link tapped in WhatsApp opened in Chrome, the phone created a passkey and the claim went through ([devnet](https://explorer.solana.com/tx/irgXXWwCJiKXxvj8SFWtZCMVT3M9e3HXpvMkxma8uhf87oLgJCbVQCBr7Hx4jRvqWVnTLQ3FaCqCAgPDjbzQUUq?cluster=devnet); in the demo video). Telegram and iPhone: not run yet. From the docs read on day 1: Telegram on Android and Instagram use their own WebView, where passkeys fail; Android Custom Tabs work |

## Against the best (measured)

For each key signal of the judging (eligibility compliance, product clarity, real-world impact, demo quality, deployment, repo quality, Solana/SDK depth): the best result in the world we could find at that job, in any industry, with its measured number and source, and Tok's own measured number. Every source was read on 29 Nov 2026 (UTC); the last column says plainly whether Tok is better.

| Signal | Measure | Best in the world we found (source) | Its number | Tok, measured | Tok better? |
|---|---|---|---|---|---|
| Eligibility compliance | Share of the deployed code a stranger can check is exactly this public repo (line 46 does not define the signal; this is the part of it a stranger can measure) | Debian "forky" amd64, [reproduce.debian.net](https://reproduce.debian.net/amd64/api/v1/dashboard?distribution=debian&release=forky&architecture=amd64) (19,067 good, 292 bad) | 98.49% of packages (29 Nov 00:18 UTC; the share moves as Debian rebuilds) | The program and the web page in full: the claim program (its `solana-verify` hash equals devnet's, checked on every release by [verify.yml](.github/workflows/verify.yml)) and all 8 files the live page loads (index.html and its JS and CSS, lazy chunks included): rebuilt from this repo and compared byte for byte, 8 of 8 identical on 29 Nov. Anyone can repeat it: `node scripts/verify-web.mjs` ([script](scripts/verify-web.mjs)) reads the three public build values from the live page itself. Not compared: the server image Render builds from this repo's Dockerfile, through which every transaction passes on its way to Kora | Not shown on this measure: 2 of the 3 deployed parts were compared (the program and the web page, both byte for byte); the server image was not |
| Product clarity | Actions to send money inside a chat, not counting the face, fingerprint or PIN confirmation | WeChat red packet, [WeChat Help Center](https://cs.help.wechat.com/hc/en-us/articles/11494854491407-Using-Red-Packet-and-Transfer-Features): "Tap the「+」button in the chat box. Choose「Red Packet」, enter an amount, and tap「Send」." | 4 | 3 in Tok's chat (**Pay**, the amount, **Pay**; [code](web/src/screens/chat.tsx)). By link from any chat app: 5 (the amount, **Pay**, **Share link**, choose the chat, **Send**), as recorded; 4 only where the browser opens the share sheet by itself. The demo video's counter also counts the passkey confirmation, which this row leaves out for both. A first-time receiver needs no app or account: tap the link, **Receive with face or fingerprint** | Yes in Tok's chat (3 against 4); no by link (5 against 4) |
| Real-world impact | Total cost of sending 200 across borders, % of the amount | Wise, balance to balance, GBP to EUR, [Wise price for 200](https://wise.com/gateway/v1/price?sourceAmount=200&sourceCurrency=GBP&targetCurrency=EUR) (£0.66) | 0.33% | 0% to the sender and the receiver. The makers pay 3,377,880 lamports per link (fees and rent, read from devnet transactions), which is $0.237 at $70.27 per SOL ([CoinGecko](https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd), 29 Nov 00:26 UTC): 0.119% of $200. The same transactions cost the same lamports on mainnet. Not like for like: Wise converts pounds to euros between two countries' banks; Tok's link moves USDC with no conversion, and cash-out happens afterwards in a wallet such as Solflare (on mainnet only) | Not like for like: cheaper for what Tok moves, but Wise also converts currency |
| Demo quality | Payment speed in the live demo: share of payments settled within 3 s | ECB TIPS (SEPA Instant), April 2026, [ECB TIPS traffic indicators](https://www.ecb.europa.eu/paym/target/target-professional-use-documents-links/tips/shared/pdf/tipsmeetdoc/ecb.tipsmeetdoc260610_TIPS-CG_4.2B.en.pdf): "~97.8% of euro-denominated instant payments were settled within 3 seconds" (the table on the same page works out to about 98.4%) | 97.8% to 98.4% | 22 of 30 payments (73%) settled within 3 s on the live page, 29 Nov: median 2.10 s (2103 ms, the middle of runs at 2102 and 2104 ms), slowest 4.80 s, measured from the tap on **Pay** in a browser, including the passkey signature and the trip through Tok's server to devnet. Link opened to confirmed claim: median 3.73 s. TIPS measures inside the payment system, from bank to bank ([runs](docs/LIVE-RUNS.md)) | No |
| Deployment | Measured availability of the live service | Brazil's Pix (SPI) availability index, Banco Central do Brasil, December 2025, [BCB SPI annual report 2025](https://www.bcb.gov.br/content/estabilidadefinanceira/relatorios_SPI/relatorio_anual_spi_2025.pdf): "fechou dezembro de 2025 em 99,98%" (Visa states a higher figure, "Operates at or above 99.9999% availability", in its [VisaNet factsheet](https://visa.co.za/content/dam/VCOM/regional/cemea/generic-cemea/about-visa/documents/visanet-factsheet.pdf); that is Visa's own statement, not an outside measurement) | 99.98% measured (Visa: 99.9999% stated) | Every outside check so far answered 200: 54 of 54 from 28 Nov 18:30 to 29 Nov 03:20 UTC (about 9 hours), every 10 minutes from Supabase's scheduler; live count at [/uptime](https://tok-server.onrender.com/uptime) ([SQL](supabase/hosted/uptime.sql)). Nine hours is too short to compare with a month | Not shown: too few hours |
| Repo quality | OpenSSF Scorecard | sigstore/timestamp-authority, [Scorecard API](https://api.securityscorecards.dev/projects/github.com/sigstore/timestamp-authority) (best of 18 well-known repos checked, [docs/BENCHMARKS.md](docs/BENCHMARKS.md)) | 9.5 / 10 | 7.5 / 10 (29 Nov 03:15 UTC; 7.2 the evening before) ([live](https://scorecard.dev/viewer/?uri=github.com/drexthealpha/tok)), up from 7.2: the server image is now published to GitHub's container registry (ghcr.io) on each release (Packaging 10), and releases from v1.0.8 carry SLSA provenance (Signed-Releases counts the last 5 releases, so it rises as new ones come). Checks still below 10: Code-Review 0 (no second person reviews changes), Maintained 0 (the repo is under 90 days old), CII-Best-Practices 0 (no Best Practices badge yet), Contributors 0, Vulnerabilities 6 (advisories in Rust crates inside the program, which can no longer be changed), Pinned-Dependencies 9 (Signed-Releases reached 10) | No |
| Solana/SDK depth | Distinct Solana programs an app's transactions call | Jupiter, [program-id-to-label](https://lite-api.jup.ag/swap/v1/program-id-to-label) (it routes swaps across exchanges) | 112 | 8 called by Tok's own transactions: Tok's claim program, Swig, SPL Token, Associated Token Account and System in pays and claims; Compute Budget and the secp256r1 verifier in every transaction the passkey signs (pay, cancel, send back, move; a claim is signed by the link's claim key instead); Memo in Solana Pay refunds ([code](web/src/screens/shop.tsx)); a ninth, Token-2022, is on the [allow list](https://tok-server.onrender.com/config) but devnet USDC does not use it; plus Solana Actions, Solana Pay, Kora and LiteSVM as SDKs, and Mobile Wallet Adapter in the Android app (built and tested in CI, not yet run on a phone). A router calls more programs by design; Tok calls what a payment needs | No |

The research behind each row, with the exact quotes: [docs/BENCHMARKS.md](docs/BENCHMARKS.md).

## Limits, stated plainly

- Anyone who can read the message that carries a link can claim it before your contact does, unless the pass phrase is on. The pass phrase makes each guess slow (Argon2id); it does not make guessing impossible. Send the 4 words another way, for example a phone call.
- If every device that holds a receiver's passkey is lost, that wallet and its USDC cannot be recovered. Phones often sync passkeys to the owner's other devices. Tok offers no recovery; move larger amounts to a wallet you control.
- Some chat apps open links in their own browser, where passkeys do not work (Telegram and Instagram on Android use their own WebView; on iOS, apps' WebViews allow passkeys only for the app's own domains). The page offers **Open in your browser**, or receiving by email with Pollar.
- Chat messages are stored by Supabase. Voice messages are sent to ElevenLabs for their text (the page says so before the first recording). Ordinary web links are sent to Firecrawl for previews; Tok pay links never are.
- Cash-out is done by licensed services outside Tok (Solflare and MoneyGram), with their own identity checks, on mainnet only: devnet USDC has no value and cannot be cashed out.
- The USDC issuer's terms, app store rules (Android app) and sanctions law also apply. No country count is claimed.
- Tok has no users of its own yet.

## Fees, rent and what the makers' signer can do

- The makers' devnet fee payer `ByWbpvCjdgiUdamJ7t47toUMreqapqgPcBfjyTkEcNX2` pays every network fee and rent deposit through Kora. Claim, cancel and return close the claim account and send its rent back to that account only.
- Tok's server passes to Kora only transactions that name that fee payer and call only these programs: Tok's claim program, Swig, Token, Token-2022, Associated Token, System, Compute Budget, Memo and the secp256r1 precompile. Kora checks the same list and caps the fee payer's outflow at 8,000,000 lamports per transaction.
- The fee payer can pay fees and rent, refuse to sign, and read each transaction. It has no authority over any user wallet, claim account or token account, so it cannot move user funds (tested).
- Cost per pay link to a new receiver, read from devnet: 3,377,880 lamports.
- Nothing is claimed about who pays on mainnet.

## Program upgrade key and verified build

- **Upgrade key removed** on 28 Nov 2026: the claim program can never be changed again, by the makers or anyone. Transaction: [oeRHvxtC…LbhZ](https://explorer.solana.com/tx/oeRHvxtCogxRzVctWjgeTze5oRBLDyEo3LvXpFWuo7rBYFwa3DCThFB8KMTZvEw5LRvLAwTTgvRfswvxYfrLbhZ?cluster=devnet). `solana program show 2pZCUFv63kde6rkaAaZ3GGhUu4u4jzM8kBcyshZ9qauH -u devnet` prints `Authority: none`.
- **Reproducible build:** the program on devnet has executable hash `42734636c2bf9e49971b2edb6e7069ee3374c2eb38b4bacff6113eddb7a39465`. Rebuild it and compare:

  ```
  cargo install solana-verify --version 0.5.2 --locked
  solana-verify build --library-name tok_claim --base-image solanafoundation/solana-verifiable-build:4.3.0
  solana-verify get-executable-hash target/deploy/tok_claim.so
  solana-verify get-program-hash -u devnet 2pZCUFv63kde6rkaAaZ3GGhUu4u4jzM8kBcyshZ9qauH
  ```

  The [verifiable build workflow](.github/workflows/verify.yml) does exactly this in CI and printed "MATCH: devnet program equals this build".
- OtterSec's remote verifier accepts mainnet programs only (solana-verify 0.5.2, 28 Nov 2026), so the devnet program carries the hash check above instead of an explorer badge ([docs/CHECKS.md](docs/CHECKS.md), check 17).

## Partner tracks

| Partner | Its job in Tok | Live test |
|---|---|---|
| Supabase | Stores chat messages and voice files, sends them in real time, row level security per chat | Passed on the hosted project: real time, members-only reads, no spoofing, one payment per request |
| ElevenLabs | Speech to text under each voice message (recording itself needs no ElevenLabs) | Passed: spoken clip to text in 2.3 s through the live server |
| Firecrawl | Title and image for ordinary links in the chat; never sees a pay link or anything after `#` | Passed: preview of solana.com; a pay link refused |
| Solana Mobile | The Android app for Seeker signs with Mobile Wallet Adapter | APK built in CI; phone check not run yet, so this track is not entered yet |
| Pollar | Email sign-in wallet for receivers whose browser cannot make a passkey; sends with fees paid by Pollar (test mode, devnet) | Passed: email sign-in, a link received into the Pollar wallet, and a send with the fee paid by Pollar. Again on camera, 28 Nov, with the same email, so Pollar reused the wallet it had made that morning (it already held 0.20 USDC): [Pollar demo video](https://drexthealpha.github.io/tok/pollar.mp4) (1:29; Pollar's qualification requirements on the Dev3pack dashboard ask for 2 minutes at most. Its first three parts play at 3.4x, 1.7x and 5.3x, labelled on screen; the 5.3x part is the email and code typed by hand, and the typed email is hidden), received [`3h3gweHg…`](https://explorer.solana.com/tx/3h3gweHgdJefpyx62aTV47YASpt5oCM7KSG62VPdk2R9p5LzUoRhQuq4JWdvDZp7qFgLGwCeHUMtqSJ4u8ByDqTA?cluster=devnet), sent with Pollar paying the fee [`5T8MHHUJ…`](https://explorer.solana.com/tx/5T8MHHUJ8djYQ8JSYakiVivipCh7rHfY83mdYjCDThu4M3hV8uXtdtrb3wEpL6TjKxwnTm4UddKQLKi8t4pNWoK7?cluster=devnet) |

### How Pollar is integrated

1. A receiver opens a Tok link in a browser that cannot make a passkey (for example a chat app's own browser), or chooses "Receive with email instead".
2. Tok's page uses `@pollar/core` (test mode, Solana devnet): `beginEmailLogin`, `sendEmailCode`, `verifyEmailCode`. Pollar makes a managed Solana wallet for that email.
3. Tok claims the link into that wallet: the claim key signs, Tok's fee payer creates the USDC account. Pollar signs nothing for receiving.
4. In the Wallet tab, the person sends USDC from the Pollar wallet with `sendPayment({ chain: 'SOLANA', mint })` after confirming on Tok's screen; Pollar's own account pays the network fee.
5. Code: [web/src/pollar.ts](web/src/pollar.ts), [web/src/screens/pollar-wallet.tsx](web/src/screens/pollar-wallet.tsx), the email form in [web/src/screens/claim.tsx](web/src/screens/claim.tsx), tests in [web/test/pollar.test.ts](web/test/pollar.test.ts).

Pollar's cash ramps reach Solana through a Circle bridge that its docs list for live (mainnet) apps only, so Tok does not claim cash-out through Pollar on devnet.

## Run it yourself

```
pnpm install
pnpm lint && pnpm typecheck
pnpm vitest run packages server web          # unit tests (any OS)
node scripts/fetch-program.mjs swigypWHEksbC64pWKwah1WTeh9JXwx8H1rJHLdbQMB tests/fixtures/swig.so
cargo build-sbf --manifest-path programs/tok-claim/Cargo.toml --sbf-out-dir target/deploy
pnpm vitest run tests                        # chain tests (Linux: LiteSVM)
pnpm dev:web                                 # the page on http://localhost:5173/tok/
```

The server needs `KORA_URL`; `deploy/` holds the Kora config and the Docker image Render runs. Chat needs a Supabase project with `supabase/migrations` applied.

## Built before vs. during

- Before kick-off (27 Nov 2026, 16:00 WAT): the design text and research notes. They hold no code.
- During (from 27 Nov 2026, 16:00 WAT): every line of code in this repo. The first commit ([8c433f5](https://github.com/drexthealpha/tok/commit/8c433f5), 27 Nov 18:05 WAT, two hours after kick-off) adds 8,970 lines: 7,005 of them are lockfiles the package tools generate (`pnpm-lock.yaml` 3,984, `Cargo.lock` 3,021), and the other 1,965 are the claim program, the core library, their tests and CI, written in those two hours with AI coding tools, which the rules allow. Everything after it is in the [commit history](https://github.com/drexthealpha/tok/commits/main).
- No code from the founder's earlier projects is used.
- Open-source libraries and programs used, with versions: [docs/LIBRARIES.md](docs/LIBRARIES.md).

## Why I built this

I build where money still moves slowly and costs the most. Sending $200 home to Sub-Saharan Africa costs 8.46% on average (World Bank, via African Exponent, 5 Nov 2026). Crypto should have fixed that, but the person receiving still needs an app, a recovery phrase and SOL for fees before a single dollar arrives. Tok removes all three: a link in the chat they already use, their face or fingerprint, and the USDC is in their own wallet.

## Licence

MIT
