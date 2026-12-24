# Tracepair examples

Try a saved API response, discover a tool by task and price, or check the cost of investigating a repeat payment on Base. These examples run without a wallet or payment. The Node.js scripts use built-in modules in Node.js 22 or newer.

[Tracepair tools](https://tracepair.naeem07n.workers.dev/tools) · [API guide](https://tracepair.naeem07n.workers.dev/api) · [OpenAPI](https://tracepair.naeem07n.workers.dev/openapi.json)

## Tell an outage from a failed API request

Open [First Call with a saved GitHub Status response](https://tracepair.naeem07n.workers.dev/firstcall#status-example). The example from 24 December 2026 passes the checks. Change `status.indicator` from `none` to `major` and compare again. A reported outage is still a valid response. Try `offline` to see the field that violates the schema.

- [status.json](status.json) contains the observed response. [status.yaml](status.yaml) is a small consumer-written OpenAPI contract for this example.
- [The review](status-review.md) gives three edits to the integration guide and a reproducible request.
- [The Postman collection](github-status.postman_collection.json) checks the live status, unresolved incidents and active maintenance with three public GET requests. Read the indicator in the Postman console to determine service health.

With Newman installed, run the 18 assertions from this directory.

```sh
newman run github-status.postman_collection.json --timeout-request 20000 --ignore-redirects
```

[Request an API documentation review from whiz on vAPI](https://api.vapinetwork.ai/tasks/services/b52f9ccd-dd48-4c23-bc4f-0a77a73392f3). The 1 USDC package includes three fixes and a reproducible request.

## Find a tool and run a public example

```sh
node find.mjs geocode --max-usdc 0.005 --sample
node find.mjs inspect --max-usdc 0.002 --sample
node find.mjs "OpenAPI" --access vapi --max-usdc 5
node find.mjs "json to csv" --max-usdc 0
```

[find.mjs](find.mjs) sends your search words and filters to the [public catalog](https://tracepair.naeem07n.workers.dev/v1/tools). Use public keywords. The JSON result includes up to three matches, their unit prices and links. The price filter applies to the full product or service.

`--sample` defaults to API results and runs the first match's free example. Look in `example.data` for the response. The geocoder returns sample location data. The file inspector checks a small table with a misleading file extension. Both requests use sample inputs from the catalog.

## Check for repeat payments on Base

Check for a repeat USDC transfer on Base after a timeout. The included example shows two equal payments of **0.001656 USDC** between the same wallets, 18 seconds apart. Order records are needed to establish whether both payments were intended.

### Run the free check

With Node.js 22 or newer, run this from the repository directory.

```sh
node quote.mjs
```

The script reads [sample.json](sample.json) and makes two unsigned HTTP requests. It checks the x402 v2 price, Base network, native USDC contract, merchant address and resource URL. HTTP 402 is the expected response. The script ends at the quote. It uses no wallet, dependencies or environment variables.

### Inspect the evidence

Check the [first transaction](https://basescan.org/tx/0x370c722ecb7d9937f87589ef3c46c6a166cd496bd1fcf095d6416c00c8025001) at log 244 and the [second transaction](https://basescan.org/tx/0x842e5dbca0bec39a0d1a8d0da99901b9c805e18c7a56a8ae4b8b24e687f11604) at log 460. You can also [recheck the historical example for free](https://tracepair.naeem07n.workers.dev/v1/example). The service compares finalized records from at least two providers in the 30 seconds before and after the reference payment.

### Use your own data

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
