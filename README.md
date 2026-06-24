# XRPL Issuer Blackhole Tool

Public source release of the XRPL.systems client-side issuer blackhole tool.

- Official website: https://xrpl.systems
- Live tool: https://xrpl.systems/blackhole/
- GitHub organization: https://github.com/XRPL-Systems

## Safety Warning

Blackholing an XRPL account is permanent. A correctly blackholed account cannot
sign transactions, change settings, recover funds, or be restored by an
administrator.

Test the complete process on XRPL Testnet before using a valuable account.
Review the source and every transaction before signing.

## Public Release Boundaries

This repository intentionally excludes:

- Xaman API credentials and server endpoints.
- Private configuration loaders.
- Internal server paths.
- Administration code.
- Referral and analytics code.
- Production logs and backups.

The public release supports local family-seed signing in the browser. The seed
is not sent to an XRPL.systems server. The live XRPL.systems deployment may
provide additional integrations that are not part of this repository.

## Security Improvements

Compared with the internal product snapshot, this public release:

- Never uses a predefined destination for surplus XRP.
- Transfers surplus XRP only when the user explicitly enters a destination.
- Requires an irreversible-action confirmation.
- Blocks final locking when an authorized NFT minter or signer list exists.
- Clears the seed field after successful final verification.
- Verifies the regular key, No Freeze, signer list, NFT minter, and disabled
  master key after completion.

## Run Locally

Serve the repository through a local HTTP server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

The page loads the pinned `xrpl` browser bundle from jsDelivr. For a higher
assurance deployment, vendor and independently verify that dependency before
entering a family seed.

## Security

Never post a family seed, private key, API credential, or wallet recovery data
in a public issue. See [SECURITY.md](SECURITY.md).

## License

Released under the [MIT License](LICENSE).
