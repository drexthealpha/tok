# Tok vs the best in the world, by judging signal

Research date: 29 Nov 2026 (all fetches between 00:00 and 00:20 UTC).
Rule followed: every number below was read from a page or API response fetched in this session. Where a figure is
arithmetic on fetched numbers, it says "computed" and shows the inputs. Where a source could not be reached, it says so.

---

## 1. Real-world impact: total cost to send $200 across borders (% of amount)

**SOL/USD (needed to price Tok's own cost)**
- CoinGecko API, `https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd&include_last_updated_at=true`
- Response: `{"solana":{"usd":70.41,"last_updated_at":1795910553}}` = **$70.41 at 2026-11-29 00:02:33 UTC**.
- Cross-check failed: Kraken and Coinbase APIs did not resolve from this machine. Single source only.
- Computed: 3,377,880 lamports = 0.00337788 SOL x $70.41 = **$0.2378 per link**, which is **0.119% of $200**.

**Best measured provider cost for $200 (provider-published)**
- **Wise, GBP to EUR, bank to bank: £1.18 total = 0.59%.** Wise also prices Wise balance to Wise balance at £0.66 = 0.33%.
- Source: Wise's public price endpoint (the one behind its pricing page), `https://wise.com/gateway/v1/price?sourceAmount=200&sourceCurrency=GBP&targetCurrency=EUR`, fetched 2026-11-29 00:07 UTC.
- Exact cells: `"payInMethod":"BANK_TRANSFER","payOutMethod":"BANK_TRANSFER","total":1.18` and
  `"payInMethod":"RECEIVE_BANK_TRANSFER","payOutMethod":"BALANCE","total":0.66,"variableFeePercent":0.33`.
- Other Wise $200 quotes from the same endpoint (lowest option of any kind, balance payout): USD to INR $0.84 (0.42%), USD to PHP $0.98 (0.49%), USD to MXN $1.02 (0.51%), USD to EUR $0.58 (0.29%). Lowest bank to bank from a US bank account: USD to INR $7.92 (3.96%), USD to MXN $8.09 (4.04%).
- Caveat: this endpoint is undocumented. The figures include Wise's fee, and Wise converts at its quoted mid rate (`midRate`).

**World Bank Remittance Prices Worldwide (latest issue)**
- Source: RPW Issue 54, "September 2025" (Q3 2025 data, PDF filed 2026-04), `https://remittanceprices.worldbank.org/sites/default/files/2026-04/RPW_main_report_and_annex_Q325.pdf`. The homepage says "Last update: August 18, 2025" and "NEW! Q3 2025 report and annex now available". Data catalog: complete dataset `rpw_dataset_2011_2025_q3.xlsx`, "Last Updated: Sep 23, 2026".
- Global average: "In Q3 2025, the Global Average cost for sending remittances was 6.36 percent, a decrease from 6.49 in Q1 2025."
- Cheapest benchmark: "The Global SmaRT Average remained the same at 3.29 percent in Q3 2025." SmaRT is the average of the three cheapest qualifying services per corridor.
- Cheapest provider index: "In Q3 2025, the digital-only MTO Index recorded at 3.54 percent" (Wise, Remitly, WorldRemit, InstaReM, Xoom).
- By provider type: "MTOs' costs are recorded at 4.72 percent, while mobile operators are the cheapest RSP type with costs recorded at 5.58 percent." Banks are at 14.99%.
  - Caveat: the report contradicts itself here. 4.72% (MTOs) is lower than 5.58%, and post offices are also listed at 5.58%. By the numbers, **MTOs are the cheapest provider type (4.72%)**.
- By disbursement: "When funds are sent to a mobile wallet (481 services) the average cost in Q3 2025 was 3.92 percent", and "disbursing using debit card (48 services) incurred a cost of 3.61 percent."
- Cheapest named sender and receiver: "Germany is the least expensive G20 sending country, recorded at 4.49 percent". "Mexico was the cheapest receiving market in the G20 group, recorded at 4.53 percent."
- **Cheapest single corridor: NOT obtained.** The report does not name it. The corridor-level figures are only in the 48.4 MB xlsx, which I did not download without approval. The site blocks scripted fetches (HTTP 403), so I read it through the browser.

**Verdict:** the best published $200 price is Wise's 0.33–0.59% (GBP to EUR). The official benchmark floor is the World Bank SmaRT average of 3.29%. Tok's own on-chain cost is 0.119% at $70.41/SOL.

---

## 2. Product clarity: user actions to send, and for a first-time receiver to get it

| Product | Send steps quoted from the official page | Count | First-time receiver |
|---|---|---|---|
| **WeChat red packet** (best) | "Tap the「+」button in the chat box. Choose「Red Packet」, enter an amount, and tap 「Send」." | **4 actions** in-chat (+, Red Packet, amount, Send) | Money "will be deposited into your WeChat Pay Balance". Requires a WeChat Pay wallet. "international cards ... do not support certain features, such as red packets and money transfers." |
| WeChat transfer | "Tap the「+」button in the chat box. Choose「Transfer」, enter an amount, and tap「Transfer」." | 4 | same |
| Apple Cash (Messages) | "Open the Messages app, then start a new conversation or tap an existing one." / "Tap the plus icon, then tap Apple Cash. Enter the amount you want to send, and tap Send." / "Tap the Send button to review the payment." / "Double-click the side button to pay, then confirm your payment with Face ID, Touch ID, or your passcode." | ~7 (open chat, +, Apple Cash, amount, Send, Send, double-click+Face ID) | "If someone sends you money in Messages and you don't have Apple Cash set up, you'll see Accept in the message." Tapping Accept starts Apple Cash setup. "You have 7 days to accept." US residents and iMessage only. |
| Venmo | "Tap Pay/Request at the bottom of the screen" / "Use the Search bar to add the person..." / "Enter an amount and add a note" / "Tap Request or Pay" | 4 named steps (5+ actions: search, select, amount, Pay) | The page does not say what a non-user must do |
| Google Pay (Singapore PayNow) | Open app, "Under "People," tap the contact you want to pay", "Tap Next", "Tap the bank account you want to pay from", "Tap Proceed to pay." | 5 (known contact) | "Before you can send or receive money in Google Pay, you must add a bank account." |

Sources and dates:
- WeChat: https://cs.help.wechat.com/hc/en-us/articles/11494854491407-Using-Red-Packet-and-Transfer-Features (page dated 2024-12-13; WebFetch blocked, read in the built-in browser)
- Apple: https://support.apple.com/en-us/105013 ("Published Date: September 14, 2026"; WebFetch summary, quotes as returned)
- Venmo: https://help.venmo.com/cs/articles/sending-requesting-money-vhel171 (no date shown)
- Google Pay: https://support.google.com/pay/india/answer/7296045?hl=en. From this location it redirected to the Singapore page https://support.google.com/googlepay/answer/10197215. **The India/UPI steps were not readable.**
- **Unreachable:** PayPal non-user claim page (help323, HTTP 403 in both WebFetch and the browser), Cash App help (403 in WebFetch, browser navigation denied), Pix (no official BCB step-by-step page found; bank and blog pages only). No counts are given for these.

Caveat: no source publishes a "taps to pay" metric. The counts above are my count of each official page's own steps.
Best in-chat send: **WeChat at 4 actions**. Best documented first-time receive: **Apple Cash at 1 tap (Accept) plus Apple Cash setup**. The setup steps are not counted on that page.

---

## 3. Demo quality: time from "send" to money usable

**Best measured: ECB TIPS (SEPA Instant settlement), April 2026**
- Source: ECB, "TIPS traffic indicators", TIPS Contact Group, 10 June 2026 (PDF dated 23 Jun 2026), https://www.ecb.europa.eu/paym/target/target-professional-use-documents-links/tips/shared/pdf/tipsmeetdoc/ecb.tipsmeetdoc260610_TIPS-CG_4.2B.en.pdf
- Quotes: "~97.8% of euro-denominated instant payments were settled within 3 seconds"; "No instant payment was settled after 9 seconds"; "This computation also includes the time required by the Beneficiary PSP to confirm the instant payment."
- Table cells: "< 1 second 52,396,894"; "1-2 seconds 64,804,938"; "2-3 seconds 15,973,852". The April total was "138,398,493".
- Computed: about 38% settled in under 1 s, so **the median is in the 1–2 s bucket**. The column alignment of the rows after 3 s is unclear in the extracted text.
- The ECB TIPS facts page adds: "% of payments processed in TIPS in less than five seconds: 99.99%" (no period stated). https://www.ecb.europa.eu/paym/target/tips/facts/html/index.en.html

**Runner-up: Brazil Pix (SPI), Banco Central do Brasil, Relatório Anual do SPI 2025**
- https://www.bcb.gov.br/content/estabilidadefinanceira/relatorios_SPI/relatorio_anual_spi_2025.pdf
- Service level: "50% de todos os Pix liquidados mensalmente no SPI devem levar menos do que 2,8 segundos sendo processados dentro do sistema e que 99% dos Pix devem levar menos do que 4,6 segundos no SPI."
- Caveats:
  - The measured monthly P50/P99 are only plotted (Gráfico 17), with no printed values. I report the SLA, not a measured value.
  - The report says the times exclude the payer's and receiver's banks: "esses resultados não incluem os tempos gastos pelos Pix nos sistemas das instituições dos usuários pagador e recebedor".

**Other systems (no measured percentile found)**
- **India UPI:** an NPCI circular (26 Apr 2025, effective 16 Jun 2025) cut the Request Pay/Response Pay timeout "from 30 seconds to 15 seconds". This is a timeout, not a measurement. Seen via press search results only; the NPCI circular was not fetched.
- **US FedNow:** the Fed publishes volume and value only. No latency figure was found.
- **UK Faster Payments:** Pay.UK says payments can be "received normally within seconds" (Annual Statistics 2025). No measured latency was found.

---

## 4. Deployment: Core Web Vitals or production uptime

**Core Web Vitals (HTTP Archive Web Almanac 2025, Performance, "Date published: 2026/01/15")**
- https://almanac.httparchive.org/en/2025/performance
- Quotes:
  - Pass rate: "further improved in 2025 to 48% for mobile websites and 56% for desktop websites."
  - Top 1,000 sites: "Among the top 1,000 websites, 59% of desktop sites have good CWV, compared to 51% on mobile".
  - LCP: "74% of desktop pages achieve a "good" LCP score compared to 62% on mobile".
  - INP: on mobile, "77% of websites achieving good scores"; on desktop, "Desktop performance remained exemplary at 97%".
  - CLS: "72% of desktop pages and 81% of mobile pages achieve a "good" Cumulative Layout Shift (CLS) score."
- **Per-site p75 LCP/INP/CLS for a major site: NOT obtained.** The PageSpeed Insights API returned "Quota exceeded ... Queries per day", and the CrUX API needs a key.
- Google's "good" thresholds (p75: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1) are standard but were not re-fetched this session.

**Uptime (cleaner "best")**
- **Visa:** "Visa's 'six nines' standard means the Visa network is available for payments 99.9999% of the time, or less than one second of downtime per day." Source: VisaNet factsheet (PDF modified 2022-09-29, cites FY21 Annual Report), https://visa.co.za/content/dam/VCOM/regional/cemea/generic-cemea/about-visa/documents/visanet-factsheet.pdf. Caveat: Visa states this as a standard, not as a measured annual figure.
- **Runner-up, measured:** Pix SPI "fechou dezembro de 2025 em 99,98%" (trailing 3-month availability index), against a "mínimo normativo ... de 99,90%". Source: BCB SPI annual report 2025 (above). The live BCB index page did not render.

---

## 5. Repo quality: OpenSSF Scorecard (api.securityscorecards.dev, fetched 2026-11-29 ~00:00 UTC)

| Repo | Score | Scan date | Scorecard ver |
|---|---|---|---|
| **sigstore/timestamp-authority** | **9.5** | 2026-11-28T01:30:55Z | v5.7.0 |
| sigstore/sigstore-go | 9.4 | 2026-11-28T01:39:13Z | v5.7.0 |
| sigstore/rekor | 9.3 | 2026-11-28T01:37:31Z | v5.7.0 |
| sigstore/sigstore | 9.1 | 2026-11-22T18:19:16Z | v5.6.0 |
| ossf/allstar | 8.9 | 2026-11-16 | v5.6.0 |
| ossf/scorecard | 8.7 | 2026-11-28T01:39:13Z | v5.7.0 |
| sigstore/cosign | 8.7 | 2026-11-28T01:30:50Z | v5.7.0 |
| curl/curl | 8.7 | 2026-11-28T22:41:50Z | v5.7.0 |
| google/osv-scanner | 8.6 | 2026-11-28T22:35:53Z | v5.5.0 |
| sigstore/fulcio | 8.5 | 2026-11-28T01:35:09Z | v5.6.0 |
| kubernetes/kubernetes | 7.6 | 2026-11-16 | v5.6.0 |
| google/oss-fuzz | 6.9 | 2026-11-09 | v5.6.0 |
| golang/go | 6.2 | 2026-11-23 | v5.7.0 |
| nodejs/node | 6.0 | 2026-11-28T20:54:14Z | v5.6.0 |
| solana-labs/solana | 2.4 | 2026-11-16 | v5.6.0 |

Not in the API (404): anza-xyz/agave, solana-foundation/anchor, sigstore/gitsign.

**Tok: drexthealpha/tok = 7.2** (2026-11-28T23:48:19Z, v5.7.0, commit 1d3d5d0f974fe5af0476efe0dd5f2b9c0121258c)

| Check | Score | Reason (verbatim) |
|---|---|---|
| Code-Review | 0 | Found 0/30 approved changesets -- score normalized to 0 |
| Maintained | 0 | project was created within the last 90 days. Please review its contents carefully |
| CII-Best-Practices | 0 | no effort to earn an OpenSSF best practices badge detected |
| Contributors | 0 | project has 0 contributing companies or organizations -- score normalized to 0 |
| Vulnerabilities | 6 | 4 existing vulnerabilities detected |
| Signed-Releases | 8 | 5 out of the last 5 releases have a total of 5 signed artifacts. |
| Pinned-Dependencies | 9 | dependency not pinned by hash detected -- score normalized to 9 |
| Dependency-Update-Tool | 10 | update tool detected |
| Dangerous-Workflow | 10 | no dangerous workflow patterns detected |
| Security-Policy | 10 | security policy file detected |
| Token-Permissions | 10 | GitHub workflow tokens follow principle of least privilege |
| SAST | 10 | SAST tool detected: CodeQL |
| Binary-Artifacts | 10 | no binaries found in the repo |
| License | 10 | license file detected |
| Fuzzing | 10 | project is fuzzed |
| Packaging | -1 | packaging workflow not detected |
| CI-Tests | -1 | no pull request found |
| Branch-Protection | -1 | internal error: ... some github tokens can't read classic branch protection rules |

Caveat: the repos listed above were sampled (18), not the whole index, so 9.5 is the best found, not a proven global maximum.

---

## 6. Solana/SDK depth

**No credible published "best" exists for "how deeply an app uses Solana".**
- The winners post for Colosseum's latest hackathon (Solana Frontier, "26 Jun 2026") gives no integration count.
- Quote: "More than 10,000 participants teamed up to submit 2,857 final projects". The Grand Champion was CrowdBrain, "a vertically-integrated robotics DePIN".
- Its stated judging basis: "execution speed, insight, founder-market fit, prioritization, and overall talent". https://blog.colosseum.com/announcing-the-winners-of-the-solana-frontier-hackathon/

**Proposed countable metric: distinct on-chain Solana programs an app composes with.**
- Best known example: **Jupiter routes through 112 program IDs (107 distinct labels)**. Computed from the count of entries in Jupiter's own public endpoint `https://lite-api.jup.ag/swap/v1/program-id-to-label` (same result from `api.jup.ag`), fetched 2026-11-29 00:15 UTC.
- Jupiter's docs say routing "integrates with most AMMs and decentralized exchanges on Solana" and point to this endpoint as the list.
- Caveat: these are mostly DEX programs (breadth of one kind), not breadth across standards (Token-2022 extensions, transfer hooks, passkey/secp256r1, compression, Actions/Blinks).

---

## 7. Eligibility compliance: share of shipped code a stranger can rebuild byte for byte

**Best: Debian forky (testing), reproduce.debian.net: 98.49% (amd64), 98.47% (arm64)**
- Source: `https://reproduce.debian.net/amd64/api/v1/dashboard?distribution=debian&release=forky&architecture=amd64` (the API behind https://reproduce.debian.net/), fetched 2026-11-29 ~00:18 UTC.
- amd64 cell: `{"good":19067,"bad":292,"fail":0}`.
- The percentage is computed with the page's own formula, good / (good + bad + fail).
- These are independent rebuilds of the packages actually shipped in the archive. The site says it "aims for 100% bit-for-bit identical rebuilds of Debian".
- Trixie (stable): amd64 17,134 good / 794 bad / 5 fail = 95.54%.

**Runners-up**
- **Debian CI (tests.reproducible-builds.org, "Last update: 2026-11-29 00:09 UTC"):** "forky/amd64 40032 | 38493 / 96.2%" reproducible. This is source packages built twice with deliberate variations, which is stricter than reproducing the archive. https://tests.reproducible-builds.org/debian/reproducible.html
- **Arch Linux rebuilder:** `https://reproducible.archlinux.org/api/v0/pkgs/list` returned 15,945 packages, `{GOOD: 12508, BAD: 2827, UNKWN: 610}`. Computed: 78.4% of all packages, or 81.6% of those with a verdict.

**Solana-specific:** OtterSec verify registry, `https://verify.osec.io/verified-programs`, returned `"total":712` verified programs. No published denominator (total mainnet programs) was found, so a share cannot be stated.

---

## Method notes
- I read the World Bank RPW site through the built-in browser, because scripted fetches get HTTP 403. The Q3 2025 PDF (3.2 MB) was fetched to scratch for text extraction. I did not download the 48.4 MB dataset.
- Pages that were unreachable or redirected are named in each section. No number in this file was estimated.


## Rechecked for the README (29 Nov 2026)

- SOL/USD: CoinGecko gave $70.27 at about 00:26 UTC (the figure above, $70.41, was read at 00:02 UTC). The README uses $70.27: 3,377,880 lamports = $0.2374 = 0.119% of $200.
- Tok's OpenSSF Scorecard after the packaging and provenance changes: 7.4 (29 Nov 01:05 UTC), with Packaging 10 (it was -1 above).
- Re-read live on 29 Nov: Debian forky amd64 19,067 good / 292 bad (98.49%); sigstore/timestamp-authority Scorecard 9.5; Jupiter program-id-to-label 112 entries; Wise balance to balance £0.66 on £200 (0.33%).
- The README names Pix as the best measured availability (the BCB SPI availability index, 99.98%) and gives Visa's 99.9999% as Visa's own stated figure, not an outside measurement.
- Repo quality: 18 repositories are named above; 9.5 is the best of those. Tok stayed at 7.4 from 01:05 to 02:55 UTC on 29 Nov.
- Tok's Scorecard reached 7.5 at 03:15 UTC on 29 Nov (Signed-Releases 10).
