Tok: pay anyone with a link in the chat they already use. Solana devnet, test money only.

- Live page: https://drexthealpha.github.io/tok/
- Demo video, recorded on the live devnet build (its real-phone part on an earlier build, 28 Nov; see the README): https://drexthealpha.github.io/tok/demo.mp4 (also below as `tok-demo.mp4`)
- Pollar track video: https://drexthealpha.github.io/tok/pollar.mp4 (also below as `tok-pollar.mp4`)
- Source and README: https://github.com/drexthealpha/tok
- Claim program on devnet: `2pZCUFv63kde6rkaAaZ3GGhUu4u4jzM8kBcyshZ9qauH` (upgrade key removed; executable hash `42734636c2bf9e49971b2edb6e7069ee3374c2eb38b4bacff6113eddb7a39465`, the same as `solana-verify build`)

| File | What it is |
|---|---|
| `tok_claim-devnet.so` | the exact program bytes deployed on devnet, read from the chain by this release's workflow |
| `tok-android.apk` | optional Android app for Seeker phones (signs with the phone's wallet app). Builds and passes its tests in CI; not yet run on a real phone. Receiving a Tok link needs no app |
| `tok-demo.mp4`, `tok-pollar.mp4` | the two demo videos, byte for byte the files the live page serves (the Pollar video was recorded on an earlier build, before the top bar gained its Video and Program links) |
| `SHA256SUMS` | hashes of all the files above |
| `*.sigstore.json` | a Sigstore signature for each file, keyless, made by this repo's release workflow |
| `*.intoto.jsonl` | SLSA build provenance for every file in SHA256SUMS, from the SLSA GitHub generator |

Check a file, for example the program:

```
cosign verify-blob --bundle tok_claim-devnet.so.sigstore.json \
  --certificate-identity-regexp 'https://github.com/drexthealpha/tok/' \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com tok_claim-devnet.so
```

Each release is tagged on a commit whose CI run passed.
