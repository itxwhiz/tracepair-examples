# Tracepair examples

Check for a repeat USDC transfer on Base after a timeout. The included example shows two equal payments of **0.001656 USDC** between the same wallets, 18 seconds apart. Order records are needed to establish whether both payments were intended.

[Open Tracepair](https://tracepair.naeem07n.workers.dev/) · [API guide](https://tracepair.naeem07n.workers.dev/api) · [OpenAPI](https://tracepair.naeem07n.workers.dev/openapi.json)

## Run the free check

With Node.js 22 or newer, run this from the repository directory.

```sh
node quote.mjs
```

The script reads [sample.json](sample.json) and makes two unsigned HTTP requests. It checks the x402 v2 price, Base network, native USDC contract, merchant address and resource URL. HTTP 402 is the expected response. The script ends at the quote. It uses no wallet, dependencies or environment variables.

## Inspect the evidence

Check the [first transaction](https://basescan.org/tx/0x370c722ecb7d9937f87589ef3c46c6a166cd496bd1fcf095d6416c00c8025001) at log 244 and the [second transaction](https://basescan.org/tx/0x842e5dbca0bec39a0d1a8d0da99901b9c805e18c7a56a8ae4b8b24e687f11604) at log 460. You can also [recheck the historical example for free](https://tracepair.naeem07n.workers.dev/v1/example). The service compares finalized records from at least two providers in the 30 seconds before and after the reference payment.

## Use your own data

A completed report costs 0.01 USDC, including a zero-match result. Send a transaction hash with an optional log index, or supply a payer, recipient, amount and UTC time.

```json
{
  "payer": "0xc533bf5268a2f64adde58dce380651f70aa92d7a",
  "recipient": "0xdc59fa7b64988b846e76ec9849bb68f889071506",
  "amount": "0.001656",
  "at": "2026-08-09T00:13:29Z"
}
```

Use the checkout or a compatible x402 client. For an uncertain outcome, keep the original signed header private. Retry the same URL, input and authorization within 24 hours. A fresh signature can create a second charge.

For repeated checks, [Tracepair Batch](https://tracepair.naeem07n.workers.dev/api#batch) costs 1 USDC to download. It runs locally on Node.js 22.19+ and exports CSV or JSON Lines using public Base RPCs or your own providers. Check the file against the [SHA-256 manifest](https://tracepair.naeem07n.workers.dev/v1/cli/manifest) before running it.
